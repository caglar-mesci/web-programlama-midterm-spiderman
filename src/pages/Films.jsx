import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';
import { useLanguage } from '../app/language.jsx';
import { ApiProblem, Card, dateLabel, Empty, FilmLinks, Heading, Loading, Media, Missing, Partial, searchable, YouTubeEmbed } from '../components/Shared.jsx';
import { characters } from '../data/characters.js';
import { beyond, filmCatalog, filmsById, series } from '../data/films.js';
import { useApi } from '../services/useApi.js';

const pageSize = 8;

export function FilmCard({ film }) {
  const { t } = useLanguage();
  const name = film.originalTitle || film.title;
  const translated = film.title !== film.originalTitle ? film.title : '';
  return <Card title={name} meta={[film.upcoming && t('Yakında', 'Coming Soon'), film.releaseDate?.slice(0, 4), series[film.series]].filter(Boolean).join(' · ')}
    description={translated} image={film.posterUrl} kind="poster" to={`/filmler/${film.id}`} />;
}

export function Films() {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [limit, setLimit] = useState(pageSize);
  const { data, loading, error, retry } = useApi('/api/films');
  const query = params.get('q') ?? '';
  const current = Object.hasOwn(series, params.get('seri')) ? params.get('seri') : '';
  const matches = (title) => searchable(title).includes(searchable(query));
  const filtered = (data?.movies ?? []).filter((film) => (!current || film.series === current) && [film.title, film.originalTitle].some(matches));
  const upcoming = filtered.filter((film) => film.upcoming || film.id === beyond.id);
  const released = filtered.filter((film) => !upcoming.includes(film));
  const announcement = !loading && (!current || current === 'spider-verse') && matches(beyond.title) && !data?.movies.some((movie) => movie.id === beyond.id);
  const count = filtered.length + Number(announcement);

  function filter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
    setLimit(pageSize);
  }

  function clear() {
    const next = new URLSearchParams(params);
    next.delete('q');
    next.delete('seri');
    setParams(next, { replace: true });
    setLimit(pageSize);
  }

  return <section className="frame page">
    <Heading subtitle={t('Raimi üçlemesinden Spider-Verse’e, Spider-Man’in sinemadaki hikâyeleri.', 'Spider-Man’s stories on screen, from the Raimi trilogy to the Spider-Verse.')}>{t('Filmler', 'Films')}</Heading>
    <div className="catalog-toolbar">
      <div className="filter-field"><label htmlFor="film-query">{t('Film ara', 'Search films')}</label><input id="film-query" type="search" value={query} placeholder={t('Film adı yaz', 'Enter a film title')} onChange={(event) => filter('q', event.target.value)} /></div>
      <div className="filter-field"><label htmlFor="film-series">{t('Seri', 'Series')}</label><select id="film-series" value={current} onChange={(event) => filter('seri', event.target.value)}>
        <option value="">{t('Tümü', 'All')}</option>
        {Object.entries(series).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select></div>
      <WikiLink to="/oyuncular" className="button button-quiet">{t('Oyuncular ve Seslendirenler', 'Actors and Voice Cast')}</WikiLink>
    </div>
    {loading && <Loading label={t('Filmler yükleniyor', 'Loading films')} />}
    {error && <ApiProblem error={error} retry={retry} />}
    {data && <>
      <Partial count={data.missing.length} retry={retry} />
      {!filtered.length && !announcement && <Empty reset={clear}>{t('Aramana uygun film bulunamadı.', 'No films match your search.')}</Empty>}
      {Boolean(released.length) && <>
        <p className="result-count" role="status">{t(`${count} film`, `${count} ${count === 1 ? 'film' : 'films'}`)}</p>
        <div className="catalog-grid">{released.slice(0, limit).map((film) => <FilmCard key={film.id} film={film} />)}</div>
      </>}
      {released.length > limit && <button className="button button-quiet load-more" onClick={() => setLimit((size) => size + pageSize)} type="button">{t('Daha fazla göster', 'Show more')}</button>}
    </>}
    {(upcoming.length > 0 || announcement) && <section className="detail-section">
      <h2>{t('Yakında', 'Coming Soon')}</h2>
      <div className="catalog-grid">
        {upcoming.map((film) => <FilmCard key={film.id} film={film} />)}
        {announcement && <article className="announcement">
          <p className="eyebrow">{t('Stüdyo duyurusu', 'Studio announcement')}</p>
          <h3>{beyond.title}</h3>
          <p>{t('2027 için planlanıyor.', 'Planned for 2027.')}</p>
          <a href={beyond.url} target="_blank" rel="noreferrer">Sony Pictures Animation</a>
        </article>}
      </div>
    </section>}
  </section>;
}

export function FilmDetail() {
  const { language, t } = useLanguage();
  const { id } = useParams();
  const entry = /^[1-9]\d{0,9}$/.test(id) ? filmsById[id] : null;
  const { data: film, loading, error, retry } = useApi(entry ? `/api/film?id=${id}` : null);
  if (!entry || ['NOT_FOUND', 'INVALID_ID'].includes(error)) return <Missing title={t('Film bulunamadı', 'Film not found')} />;

  return <article className="frame page">
    <WikiLink className="back-link" to="/filmler">{t('Filmlere dön', 'Back to films')}</WikiLink>
    <div className={film ? 'film-banner' : undefined} style={film?.backdrop ? { backgroundImage: `linear-gradient(90deg, #0b0b13, transparent), linear-gradient(0deg, #0b0b13, transparent), url(${film.backdrop})` } : undefined}>
      <Heading meta={film && [film.releaseDate?.slice(0, 4), series[film.series], (film.upcoming || film.id === beyond.id) && t('Yakında', 'Coming Soon')].filter(Boolean).join(' · ')}
        subtitle={film && film.title !== film.originalTitle ? film.title : undefined}>{film?.originalTitle || film?.title || entry.label}</Heading>
    </div>
    {loading && <Loading label={t('Film yükleniyor', 'Loading film')} detail />}
    {error && <ApiProblem error={error} retry={retry} />}
    {film && <>
      <div className="detail-grid">
        <Media src={film.posterUrl} kind="poster" alt={t(`${film.title} afişi`, `Poster for ${film.title}`)} eager />
        <section className="detail-copy">
          <h2>{t('Özet', 'Overview')}</h2>
          {film.overview ? <p lang={film.overviewLanguage}>{film.overview}</p> : <p className="muted">{t('Özet henüz yayımlanmadı.', 'No overview has been published yet.')}</p>}
          <dl className="facts">
            <div><dt>{t('Vizyon', 'Release date')}</dt><dd>{dateLabel(film.releaseDate, language)}</dd></div>
            {film.directors.length > 0 && <div><dt>{t('Yönetmen', 'Director')}</dt><dd>{film.directors.join(', ')}</dd></div>}
            {film.runtime && <div><dt>{t('Süre', 'Runtime')}</dt><dd>{film.runtime} {t('dk', 'min')}</dd></div>}
            {film.genres.length > 0 && <div><dt>{t('Tür', 'Genre')}</dt><dd>{film.genres.join(', ')}</dd></div>}
            {film.rating != null && <div><dt>{t('TMDB puanı', 'TMDB rating')}</dt><dd>{film.rating.toLocaleString(language, { maximumFractionDigits: 1 })} / 10</dd></div>}
          </dl>
          <a href={`https://www.themoviedb.org/movie/${film.id}`} target="_blank" rel="noreferrer">{t('TMDB kaydı', 'View on TMDB')}</a>
        </section>
      </div>
      {film.trailer && <YouTubeEmbed video={film.trailer} title={t(`${film.title} fragmanı`, `${film.title} trailer`)} label={t('Fragman', 'Trailer')} />}
      {film.cast.length > 0 && <section className="detail-section">
        <h2>{film.animated ? t('Seslendirme Kadrosu', 'Voice Cast') : t('Oyuncu Kadrosu', 'Cast')}</h2>
        <div className="cast-grid">{film.cast.map((person, index) => <Card key={`${person.id}-${index}`} title={person.name} description={person.character} image={person.portrait} to={`/oyuncular/${person.id}`} />)}</div>
      </section>}
      <section className="detail-section">
        <h2>{t('İlgili Filmler', 'Related Films')}</h2>
        <FilmLinks ids={filmCatalog.filter((candidate) => candidate.series === film.series && candidate.id !== film.id).map((candidate) => candidate.id)} />
      </section>
      <section className="detail-section">
        <h2>{t('İlgili Karakterler', 'Related Characters')}</h2>
        <ul className="link-list">{characters.filter((profile) => profile.movies.includes(film.id)).map((profile) => <li key={profile.slug}><WikiLink to={`/karakterler/${profile.slug}`}>{profile.name}{profile.hero && profile.alias !== 'Spider-Man' ? ` · ${profile.alias}` : ''}</WikiLink></li>)}</ul>
      </section>
    </>}
  </article>;
}
