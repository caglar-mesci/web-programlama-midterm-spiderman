import { filmsById } from '../src/data/films.js';
import { ApiError, getFilm, getPerson, listFilms, listPeople } from './tmdb.js';

const handlers = { films: listFilms, film: getFilm, people: listPeople, person: getPerson };

export function apiHandler(endpoint, token = () => process.env.TMDB_READ_ACCESS_TOKEN) {
  return async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    try {
      if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        throw new ApiError(405, 'METHOD');
      }
      const detail = endpoint === 'film' || endpoint === 'person';
      const params = new URL(req.url, 'http://localhost').searchParams;
      const locale = params.get('lang') === 'en' ? 'en-US' : 'tr-TR';
      const value = params.get('id');
      const id = Number(value);
      if (detail && (!/^[1-9]\d{0,9}$/.test(value ?? '') || params.getAll('id').length !== 1 || id > 2147483647)) throw new ApiError(400, 'INVALID_ID');
      if (endpoint === 'film' && !filmsById[id]) throw new ApiError(404, 'NOT_FOUND');
      const secret = token()?.trim();
      if (!secret) throw new ApiError(503, 'TMDB_CONFIG');
      const payload = detail ? await handlers[endpoint](id, secret, locale) : await handlers[endpoint](secret, locale);
      res.setHeader('Cache-Control', payload.missing?.length ? 'no-store' : 'public, max-age=60, s-maxage=300');
      res.end(JSON.stringify(payload));
    } catch (error) {
      res.statusCode = error instanceof ApiError ? error.status : 502;
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify({ error: error instanceof ApiError ? error.code : 'UPSTREAM_UNAVAILABLE' }));
    }
  };
}
