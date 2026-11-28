import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';
import { Card, dateLabel, Empty, FilmLinks, Heading, Media, Missing, searchable, YouTubeEmbed } from '../components/Shared.jsx';
import { categories, characters, heroes, profileVideos } from '../data/characters.js';
import { games } from '../data/games.js';

const platformNames = [...new Set(games.flatMap((game) => game.releases.map((release) => release.platform)))].sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }));
const years = [...new Set(games.map((game) => Number(game.releases[0].date.slice(0, 4))))].sort((a, b) => b - a);
const gameSearchKey = (text) => searchable(text).replace(/[^\p{L}\p{N}]/gu, '');

export function CharacterCatalog({ category }) {
  const [query, setQuery] = useState('');
  const [title, subtitle] = categories[category];
  const matches = characters.filter((person) => person.category === category && searchable(`${person.name} ${person.alias}`).includes(searchable(query)));
  return <section className="frame page">
    <Heading subtitle={subtitle}>{title}</Heading>
    <div className="catalog-toolbar"><div className="filter-field"><label htmlFor="character-query">Karakter ara</label><input id="character-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></div></div>
    {!matches.length ? <Empty reset={() => setQuery('')}>Aramana uygun karakter bulunamadı.</Empty> :
      <div className="catalog-grid">{matches.map((person) => <Card key={person.slug} title={person.name} meta={`${person.alias} · ${person.universe}`} description={person.bio}
        image={person.portrait} imagePosition={person.imagePosition} to={`/karakterler/${person.slug}`} />)}</div>}
  </section>;
}

function characterSources(person) {
  if (person.sources) return person.sources;
  if (person.universe === heroes[0].universe) return heroes[0].sources;
  if (person.universe === heroes[1].universe) return heroes[1].sources;
  if (person.universe === heroes[2].universe) return heroes[2].sources;
  return heroes[3].sources;
}

export function CharacterProfile() {
  const { slug } = useParams();
  const person = characters.find((entry) => entry.slug === slug);
  if (!person) return <Missing title="Karakter bulunamadı" back="/diger-spider-manler" />;
  const alternate = characters.find((entry) => entry.slug === person.alternate);
  const relatedGames = games.filter((game) => person.games?.includes(game.slug));
  const home = person.category ? `/${person.category}` : '/spider-man-sec';
  return <article className="frame page">
    <WikiLink className="back-link" to={home}>{person.category ? categories[person.category][0] : 'Spider-Man seçimi'}</WikiLink>
    <div className="detail-grid profile-grid" style={person.color ? { '--hero-accent': person.color, '--hero-shadow': person.shadow } : undefined} data-hero={person.hero}>
      <Media src={person.image || person.portrait} alt={`${person.name} portresi`} kind={person.hero ? 'hero' : 'portrait'} color={person.color} imagePosition={person.imagePosition} eager />
      <div className="detail-copy">
        <Heading meta={person.universe} subtitle={person.alias}>{person.name}</Heading>
        <h2>Kısa Tanıtım</h2><p>{person.bio}</p>
        <section className="detail-section"><h2>{person.hero ? 'Yaşadıkları' : 'Spider-Man ile Geçmişi'}</h2><p>{person.history}</p></section>
      </div>
    </div>
    {person.movies.length > 0 && <section className="detail-section"><h2>Yer Aldığı Filmler</h2><FilmLinks ids={person.movies} /></section>}
    {relatedGames.length > 0 && <section className="detail-section"><h2>Yer Aldığı Oyunlar</h2><ul className="link-list">
      {relatedGames.map((game) => <li key={game.slug}><WikiLink to={`/oyunlarim/${game.slug}`}>{game.title}</WikiLink></li>)}
    </ul></section>}
    {alternate && <section className="detail-section"><h2>Diğer Uyarlama</h2><WikiLink to={`/karakterler/${alternate.slug}`}>{alternate.name} · {alternate.universe}</WikiLink></section>}
    {Object.hasOwn(profileVideos, slug) && <YouTubeEmbed video={profileVideos[slug]} title={`${person.alias === 'Spider-Man' ? person.name : person.name + ' · ' + person.alias} tanıtım videosu`} />}
    <section className="detail-section"><h2>Kaynaklar</h2><ul className="link-list">
      {characterSources(person).map((url, index) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{url.includes('marvel.com') ? 'Marvel karakter profili' : url.includes('playstation.com') ? 'PlayStation karakter profili' : `Sony Pictures · ${index + 1}. yapım`}</a></li>)}
    </ul></section>
  </article>;
}

export function GameCatalog() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const platform = platformNames.includes(params.get('platform')) ? params.get('platform') : '';
  const year = years.includes(Number(params.get('yil'))) ? Number(params.get('yil')) : null;
  const query = gameSearchKey(q);
  const matches = games.filter((game) => {
    const firstYear = game.releases[0].date.slice(0, 4);
    return gameSearchKey(`${game.title} ${firstYear}`).includes(query) &&
      (!platform || game.releases.some((release) => release.platform === platform)) && (!year || Number(firstYear) === year);
  });

  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  return <section className="frame page">
    <Heading subtitle="Spider-Man oyunları, ilk çıkışları ve doğrulanmış platform sürümleri.">Oyunlarım</Heading>
    <div className="catalog-toolbar">
      <div className="filter-field"><label htmlFor="game-query">Oyun ara</label><input id="game-query" type="search" value={q} placeholder="Oyun adı veya ilk çıkış yılı" onChange={(event) => update('q', event.target.value)} /></div>
      <div className="filter-field"><label htmlFor="game-platform">Platform</label><select id="game-platform" value={platform} onChange={(event) => update('platform', event.target.value)}>
        <option value="">Tümü</option>{platformNames.map((item) => <option key={item}>{item}</option>)}
      </select></div>
      <div className="filter-field"><label htmlFor="game-year">İlk çıkış yılı</label><select id="game-year" value={year ?? ''} onChange={(event) => update('yil', event.target.value)}>
        <option value="">Tümü</option>{years.map((item) => <option key={item}>{item}</option>)}
      </select></div>
    </div>
    {!matches.length ? <Empty reset={() => setParams({}, { replace: true })}>Aramana uygun oyun bulunamadı.</Empty> : <>
      <p className="result-count" role="status">{matches.length} oyun</p>
      <div className="catalog-grid game-grid">{matches.map((game) => {
        const platforms = game.releases.map((release) => release.platform);
        const preview = platforms.length > 3 ? [...platforms.slice(0, 3), `+${platforms.length - 3}`] : platforms;
        return <Card key={game.slug} title={game.title} meta={game.releases[0].date.slice(0, 4)}
          description={preview.join(' · ')} kind="game" color={game.color} image={game.cover} to={`/oyunlarim/${game.slug}`} />;
      })}</div>
    </>}
  </section>;
}

export function GameDetail() {
  const { slug } = useParams();
  const game = games.find((entry) => entry.slug === slug);
  if (!game) return <Missing title="Oyun bulunamadı" back="/oyunlarim" />;
  const { date: first, region } = game.releases[0];
  const firstPlatforms = game.releases.filter((release) => release.date === first).map((release) => release.platform);
  return <article className="frame page">
    <WikiLink to="/oyunlarim" className="back-link">Oyunlarım</WikiLink>
    <Heading meta={`${first.slice(0, 4)} · ${game.universe}`}>{game.title}</Heading>
    <div className={game.cover ? 'detail-grid' : undefined}>
      {game.cover && <figure className="game-cover">
        <Media src={game.cover} kind="game" alt={`${game.title} oyun kapağı`} color={game.color} eager />
        <figcaption><a href={game.coverSource} target="_blank" rel="noreferrer">Kapak kaynağı</a></figcaption>
      </figure>}
      <section className="detail-copy">
        <h2>Spoilersız Konu</h2><p>{game.summary}</p>
        <dl className="facts">
          <div><dt>Geliştirici</dt><dd>{game.developer}</dd></div>
          <div><dt>Yayıncı</dt><dd>{game.publisher}</dd></div>
          <div><dt>Tür</dt><dd>{game.genre}</dd></div>
          <div><dt>İlk Çıkış</dt><dd>{dateLabel(first)}{region && ` (${region})`} · {firstPlatforms.join(', ')}</dd></div>
        </dl>
      </section>
    </div>
    <section className="detail-section">
      <h2>Platformlar ve Sürümler</h2>
      <ul className="release-list">{game.releases.map((release) => <li key={release.platform}>
        <strong>{release.platform}</strong><span>{release.edition}</span><span>{dateLabel(release.date)}{release.region && <small className="block muted">{release.region}</small>}</span>
        <a href={release.url} target="_blank" rel="noreferrer" aria-label={`${release.platform} sürümünün kaynağı`}>Kaynak</a>
      </li>)}</ul>
    </section>
    <section className="detail-section">
      <h2>İlgili Yapımlar</h2>
      {game.movies && <FilmLinks ids={game.movies} />}
      {game.related && <ul className="link-list">{game.related.map((id) => <li key={id}><WikiLink to={`/oyunlarim/${id}`}>{games.find((entry) => entry.slug === id).title}</WikiLink></li>)}</ul>}
    </section>
  </article>;
}
