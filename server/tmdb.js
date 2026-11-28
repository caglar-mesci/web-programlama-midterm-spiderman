import { filmCatalog, filmsById } from '../src/data/films.js';

const API = 'https://api.themoviedb.org/3';
const ttl = 5 * 60 * 1000;
const cache = new Map();

export class ApiError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function request(path, token) {
  const cached = cache.get(path);
  if (cached?.token === token && cached.expires > Date.now()) return cached.promise;

  const entry = { token, expires: Infinity };
  entry.promise = (async () => {
    let response;
    try {
      response = await fetch(`${API}${path}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
        signal: AbortSignal.timeout(6500),
      });
    } catch {
      throw new ApiError(502, 'UPSTREAM_UNAVAILABLE');
    }
    if (response.status === 401 || response.status === 403) throw new ApiError(503, 'TMDB_CONFIG');
    if (response.status === 404) throw new ApiError(404, 'NOT_FOUND');
    if (response.status === 429) throw new ApiError(429, 'RATE_LIMIT');
    if (!response.ok) throw new ApiError(502, 'UPSTREAM_UNAVAILABLE');
    const payload = await response.json();
    entry.expires = Date.now() + ttl;
    return payload;
  })().catch((error) => {
    if (cache.get(path) === entry) cache.delete(path);
    throw error;
  });
  cache.set(path, entry);
  return entry.promise;
}

async function images(token) {
  try {
    return (await request('/configuration', token)).images;
  } catch {
    return null;
  }
}

function imageUrl(config, path, kind, preferred) {
  if (!/^\/[a-z0-9_.-]+$/i.test(path ?? '') || !config?.secure_base_url?.startsWith('https://image.tmdb.org/')) return null;
  const sizes = config[`${kind}_sizes`] ?? [];
  const size = preferred.find((item) => sizes.includes(item));
  return size ? `${config.secure_base_url}${size}${path}` : null;
}

function summary(movie, config, catalog) {
  return {
    id: movie.id,
    title: movie.title || movie.original_title,
    originalTitle: movie.original_title,
    releaseDate: movie.release_date || null,
    status: movie.status || null,
    upcoming: Boolean(movie.release_date && movie.release_date > new Date().toISOString().slice(0, 10)) || ['Planned', 'In Production', 'Post Production'].includes(movie.status),
    posterUrl: imageUrl(config, movie.poster_path, 'poster', ['w500', 'w342', 'original']),
    series: catalog.series,
    animated: catalog.series === 'spider-verse',
  };
}

function moviePayload(id, token, details = false, language = 'tr-TR') {
  const params = new URLSearchParams({ language });
  if (details) params.set('append_to_response', 'credits,videos');
  return request(`/movie/${id}?${params}`, token);
}

async function collect(load) {
  const settled = await Promise.allSettled(filmCatalog.map(load));
  const successful = settled.flatMap((item) => item.status === 'fulfilled' ? [item.value] : []);
  if (!successful.length) {
    const errors = settled.map((item) => item.reason);
    throw errors.find((error) => error?.status !== 404) ?? new ApiError(502, 'UPSTREAM_UNAVAILABLE');
  }
  const missing = filmCatalog.filter((_, index) => settled[index].status === 'rejected').map((film) => film.id);
  return { successful, missing };
}

export async function listFilms(token, locale = 'tr-TR') {
  const [config, { successful, missing }] = await Promise.all([
    images(token),
    collect(async (film) => ({ film, movie: await moviePayload(film.id, token, false, locale) })),
  ]);
  const movies = successful.map(({ film, movie }) => summary(movie, config, film))
    .sort((a, b) => (a.releaseDate ?? '9999').localeCompare(b.releaseDate ?? '9999') || a.id - b.id);
  return { movies, missing };
}

function trailer(videos = []) {
  const choices = videos.filter((video) => video.site === 'YouTube' && video.type === 'Trailer' && /^[\w-]{11}$/.test(video.key ?? ''));
  return (choices.find((video) => video.official) ?? choices[0])?.key ?? null;
}

function castFor(credits, config) {
  return (credits?.cast ?? []).slice(0, 12).filter((person) => Number.isSafeInteger(person.id) && person.name).map((person) => ({
    id: person.id,
    name: person.name,
    character: person.character,
    portrait: imageUrl(config, person.profile_path, 'profile', ['w185', 'w342', 'original']),
  }));
}

export async function getFilm(id, token, locale = 'tr-TR') {
  const [movie, config] = await Promise.all([moviePayload(id, token, true, locale), images(token)]);
  const localTrailer = trailer(movie.videos?.results);
  const fallback = locale !== 'en-US' && (!movie.overview || !localTrailer)
    ? await moviePayload(id, token, true, 'en-US').catch(() => null)
    : null;
  return {
    ...summary(movie, config, filmsById[id]),
    backdrop: imageUrl(config, movie.backdrop_path, 'backdrop', ['w1280', 'w780', 'original']),
    overview: movie.overview || fallback?.overview || '',
    overviewLanguage: movie.overview ? locale.slice(0, 2) : fallback?.overview ? 'en' : null,
    runtime: movie.runtime > 0 ? movie.runtime : null,
    genres: (movie.genres ?? []).map((genre) => genre.name),
    rating: movie.vote_count > 0 ? movie.vote_average : null,
    directors: [...new Set((movie.credits?.crew ?? []).filter((person) => person.job === 'Director').map((person) => person.name))],
    cast: castFor(movie.credits, config),
    trailer: localTrailer || trailer(fallback?.videos?.results),
  };
}

export async function listPeople(token, locale = 'tr-TR') {
  const [config, { successful, missing }] = await Promise.all([
    images(token),
    collect(async (film) => ({ film, movie: await moviePayload(film.id, token, true, locale) })),
  ]);
  const byId = new Map();
  for (const { film, movie } of successful) {
    for (const { character, ...person } of castFor(movie.credits, config)) {
      if (!byId.has(person.id)) byId.set(person.id, { ...person, roles: [] });
      const roles = byId.get(person.id).roles;
      if (!roles.some((role) => role.filmId === film.id && role.character === character)) {
        roles.push({ filmId: film.id, character, animated: film.series === 'spider-verse' });
      }
    }
  }
  return { people: [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, locale)), missing };
}

export async function getPerson(id, token, locale = 'tr-TR') {
  const { people, missing } = await listPeople(token, locale);
  const person = people.find((item) => item.id === id);
  if (!person) {
    if (missing.length) throw new ApiError(502, 'UPSTREAM_UNAVAILABLE');
    throw new ApiError(404, 'NOT_FOUND');
  }
  const detail = await request(`/person/${id}?language=${locale}`, token).catch(() => null);
  const english = locale !== 'en-US' && detail && !detail.biography
    ? await request(`/person/${id}?language=en-US`, token).catch(() => null)
    : null;
  return { ...person, biography: detail?.biography || english?.biography || '', biographyLanguage: detail?.biography ? locale.slice(0, 2) : 'en' };
}
