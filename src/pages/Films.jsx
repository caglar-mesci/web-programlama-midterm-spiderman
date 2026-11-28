import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';
import { ApiProblem, Card, dateLabel, Empty, FilmLinks, Heading, Loading, Media, Missing, Partial, searchable, YouTubeEmbed } from '../components/Shared.jsx';
import { characters } from '../data/characters.js';
import { beyond, filmCatalog, filmsById, series } from '../data/films.js';
import { useApi } from '../services/useApi.js';

const pageSize = 8;

export function FilmCard({ film }) {
  const name = film.originalTitle || film.title;
  const translated = film.title !== film.originalTitle ? film.title : '';
  return <Card title={name} meta={[film.upcoming && 'Yakında', film.releaseDate?.slice(0, 4), series[film.series]].filter(Boolean).join(' · ')}
    description={translated} image={film.posterUrl} kind="poster" to={`/filmler/${film.id}`} />;
}

export function Films() {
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

  function filter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
    setLimit(pageSize);
  }

  function clear() {
    setParams({}, { replace: true });
    setLimit(pageSize);
  }

  return <section className="frame page">
    <Heading subtitle="Raimi üçlemesinden Spider-Verse’e, Spider-Man’in sinemadaki hikâyeleri.">Filmler</Heading>
    <div className="catalog-toolbar">
      <div className="filter-field"><label htmlFor="film-query">Film ara</label><input id="film-query" type="search" value={query} placeholder="Film adı yaz" onChange={(event) => filter('q', event.target.value)} /></div>
      <div className="filter-field"><label htmlFor="film-series">Seri</label><select id="film-series" value={current} onChange={(event) => filter('seri', event.target.value)}>
        <option value="">Tümü</option>
        {Object.entries(series).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select></div>
      <WikiLink to="/oyuncular" className="button button-quiet">Oyuncular ve Seslendirenler</WikiLink>
    </div>
    {loading && <Loading label="Filmler yükleniyor" />}
    {error && <ApiProblem error={error} retry={retry} />}
    {data && <>
      <Partial count={data.missing.length} retry={retry} />
      {!filtered.length && !announcement && <Empty reset={clear}>Aramana uygun film bulunamadı.</Empty>}
      {Boolean(released.length) && <>
        <p className="result-count" role="status">{filtered.length + Number(announcement)} film</p>
        <div className="catalog-grid">{released.slice(0, limit).map((film) => <FilmCard key={film.id} film={film} />)}</div>
      </>}
      {released.length > limit && <button className="button button-quiet load-more" onClick={() => setLimit((size) => size + pageSize)} type="button">Daha fazla göster</button>}
    </>}
    {(upcoming.length > 0 || announcement) && <section className="detail-section">
      <h2>Yakında</h2>
      <div className="catalog-grid">
        {upcoming.map((film) => <FilmCard key={film.id} film={film} />)}
        {announcement && <article className="announcement">
          <p className="eyebrow">Stüdyo duyurusu</p>
          <h3>{beyond.title}</h3>
          <p>2027 için planlanıyor.</p>
          <a href={beyond.url} target="_blank" rel="noreferrer">Sony Pictures Animation</a>
        </article>}
      </div>
    </section>}
  </section>;
}

export function FilmDetail() {
  const { id } = useParams();
  const entry = /^[1-9]\d{0,9}$/.test(id) ? filmsById[id] : null;
  const { data: film, loading, error, retry } = useApi(entry ? `/api/film?id=${id}` : null);
  if (!entry || ['NOT_FOUND', 'INVALID_ID'].includes(error)) return <Missing title="Film bulunamadı" />;

  return <article className="frame page">
    <WikiLink className="back-link" to="/filmler">Filmlere dön</WikiLink>
    <div className={film ? 'film-banner' : undefined} style={film?.backdrop ? { backgroundImage: `linear-gradient(90deg, #0b0b13, transparent), linear-gradient(0deg, #0b0b13, transparent), url(${film.backdrop})` } : undefined}>
      <Heading meta={film && [film.releaseDate?.slice(0, 4), series[film.series], (film.upcoming || film.id === beyond.id) && 'Yakında'].filter(Boolean).join(' · ')}
        subtitle={film && film.title !== film.originalTitle ? film.title : undefined}>{film?.originalTitle || film?.title || entry.label}</Heading>
    </div>
    {loading && <Loading label="Film yükleniyor" detail />}
    {error && <ApiProblem error={error} retry={retry} />}
    {film && <>
      <div className="detail-grid">
        <Media src={film.posterUrl} kind="poster" alt={`${film.title} afişi`} eager />
        <section className="detail-copy">
          <h2>Özet</h2>
          {film.overview ? <p lang={film.overviewLanguage}>{film.overview}</p> : <p className="muted">Özet henüz yayımlanmadı.</p>}
          <dl className="facts">
            <div><dt>Vizyon</dt><dd>{dateLabel(film.releaseDate)}</dd></div>
            {film.directors.length > 0 && <div><dt>Yönetmen</dt><dd>{film.directors.join(', ')}</dd></div>}
            {film.runtime && <div><dt>Süre</dt><dd>{film.runtime} dk</dd></div>}
            {film.genres.length > 0 && <div><dt>Tür</dt><dd>{film.genres.join(', ')}</dd></div>}
            {film.rating != null && <div><dt>TMDB puanı</dt><dd>{film.rating.toLocaleString('tr', { maximumFractionDigits: 1 })} / 10</dd></div>}
          </dl>
          <a href={`https://www.themoviedb.org/movie/${film.id}`} target="_blank" rel="noreferrer">TMDB kaydı</a>
        </section>
      </div>
      {film.trailer && <YouTubeEmbed video={film.trailer} title={`${film.title} fragmanı`} label="Fragman" />}
      {film.cast.length > 0 && <section className="detail-section">
        <h2>{film.animated ? 'Seslendirme Kadrosu' : 'Oyuncu Kadrosu'}</h2>
        <div className="cast-grid">{film.cast.map((person, index) => <Card key={`${person.id}-${index}`} title={person.name} description={person.character} image={person.portrait} to={`/oyuncular/${person.id}`} />)}</div>
      </section>}
      <section className="detail-section">
        <h2>İlgili Filmler</h2>
        <FilmLinks ids={filmCatalog.filter((candidate) => candidate.series === film.series && candidate.id !== film.id).map((candidate) => candidate.id)} />
      </section>
      <section className="detail-section">
        <h2>İlgili Karakterler</h2>
        <ul className="link-list">{characters.filter((profile) => profile.movies.includes(film.id)).map((profile) => <li key={profile.slug}><WikiLink to={`/karakterler/${profile.slug}`}>{profile.name}{profile.hero && profile.alias !== 'Spider-Man' ? ` · ${profile.alias}` : ''}</WikiLink></li>)}</ul>
      </section>
    </>}
  </article>;
}
