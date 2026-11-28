import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';
import { useLanguage } from '../app/language.jsx';
import { Card, dateLabel, Empty, FilmLinks, Heading, Media, Missing, searchable, YouTubeEmbed } from '../components/Shared.jsx';
import { categories, characters, heroes, profileVideos } from '../data/characters.js';
import { localizeCharacter } from '../data/characters.en.js';
import { games } from '../data/games.js';
import { localizeGame } from '../data/games.en.js';

const platformNames = [...new Set(games.flatMap((game) => game.releases.map((release) => release.platform)))].sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }));
const years = [...new Set(games.map((game) => Number(game.releases[0].date.slice(0, 4))))].sort((a, b) => b - a);
const gameSearchKey = (text) => searchable(text).replace(/[^\p{L}\p{N}]/gu, '');
const englishCategories = {
  'diger-spider-manler': ['Discover Other Spider-People', 'The heroes who wear the mask across the multiverse.'],
  'iyi-anlastiklarim': ['My Friends', 'The people Spider-Man grows close to across different versions of his story.'],
  'iyi-anlasamadiklarim': ['My Rivals', 'The characters Spider-Man faces across different universes.'],
};

export function CharacterCatalog({ category }) {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [title, subtitle] = t(categories[category], englishCategories[category]);
  const matches = characters.filter((person) => person.category === category)
    .map((person) => localizeCharacter(person, language))
    .filter((person) => searchable(`${person.name} ${person.alias}`).includes(searchable(query)));
  return <section className="frame page">
    <Heading subtitle={subtitle}>{title}</Heading>
    <div className="catalog-toolbar"><div className="filter-field"><label htmlFor="character-query">{t('Karakter ara', 'Search characters')}</label><input id="character-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></div></div>
    {!matches.length ? <Empty reset={() => setQuery('')}>{t('Aramana uygun karakter bulunamadı.', 'No characters match your search.')}</Empty> :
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
  const { language, t } = useLanguage();
  const { slug } = useParams();
  const entry = characters.find((person) => person.slug === slug);
  if (!entry) return <Missing title={t('Karakter bulunamadı', 'Character not found')} back="/diger-spider-manler" />;
  const person = localizeCharacter(entry, language);
  const alternate = localizeCharacter(characters.find((candidate) => candidate.slug === person.alternate), language);
  const relatedGames = games.filter((game) => person.games?.includes(game.slug));
  const home = person.category ? `/${person.category}` : '/spider-man-sec';
  const backLabel = person.category ? t(categories[person.category], englishCategories[person.category])[0] : t('Spider-Man seçimi', 'Choose a Spider-Man');
  const videoName = person.alias === 'Spider-Man' ? person.name : `${person.name} · ${person.alias}`;
  return <article className="frame page">
    <WikiLink className="back-link" to={home}>{backLabel}</WikiLink>
    <div className="detail-grid profile-grid" style={person.color ? { '--hero-accent': person.color, '--hero-shadow': person.shadow } : undefined} data-hero={person.hero}>
      <Media src={person.image || person.portrait} alt={t(`${person.name} portresi`, `Portrait of ${person.name}`)} kind={person.hero ? 'hero' : 'portrait'} color={person.color} imagePosition={person.imagePosition} eager />
      <div className="detail-copy">
        <Heading meta={person.universe} subtitle={person.alias}>{person.name}</Heading>
        <h2>{t('Kısa Tanıtım', 'Overview')}</h2><p>{person.bio}</p>
        <section className="detail-section"><h2>{person.hero ? t('Yaşadıkları', 'His Story') : t('Spider-Man ile Geçmişi', 'History with Spider-Man')}</h2><p>{person.history}</p></section>
      </div>
    </div>
    {person.movies.length > 0 && <section className="detail-section"><h2>{t('Yer Aldığı Filmler', 'Film Appearances')}</h2><FilmLinks ids={person.movies} /></section>}
    {relatedGames.length > 0 && <section className="detail-section"><h2>{t('Yer Aldığı Oyunlar', 'Game Appearances')}</h2><ul className="link-list">
      {relatedGames.map((game) => <li key={game.slug}><WikiLink to={`/oyunlarim/${game.slug}`}>{game.title}</WikiLink></li>)}
    </ul></section>}
    {alternate && <section className="detail-section"><h2>{t('Diğer Uyarlama', 'Other Adaptation')}</h2><WikiLink to={`/karakterler/${alternate.slug}`}>{alternate.name} · {alternate.universe}</WikiLink></section>}
    {Object.hasOwn(profileVideos, slug) && <YouTubeEmbed video={profileVideos[slug]} title={t(`${videoName} tanıtım videosu`, `${videoName} featured video`)} />}
    <section className="detail-section"><h2>{t('Kaynaklar', 'Sources')}</h2><ul className="link-list">
      {characterSources(entry).map((url, index) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{
        url.includes('marvel.com') ? t('Marvel karakter profili', 'Marvel character profile') :
          url.includes('playstation.com') ? t('PlayStation karakter profili', 'PlayStation character profile') :
            t(`Sony Pictures · ${index + 1}. yapım`, `Sony Pictures · Film ${index + 1}`)
      }</a></li>)}
    </ul></section>
  </article>;
}

export function GameCatalog() {
  const { t } = useLanguage();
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

  function clear() {
    const next = new URLSearchParams(params);
    for (const name of ['q', 'platform', 'yil']) next.delete(name);
    setParams(next, { replace: true });
  }

  return <section className="frame page">
    <Heading subtitle={t('Spider-Man oyunları, ilk çıkışları ve doğrulanmış platform sürümleri.', 'Spider-Man games, their original releases, and verified platform editions.')}>{t('Oyunlarım', 'Games')}</Heading>
    <div className="catalog-toolbar">
      <div className="filter-field"><label htmlFor="game-query">{t('Oyun ara', 'Search games')}</label><input id="game-query" type="search" value={q} placeholder={t('Oyun adı veya ilk çıkış yılı', 'Game title or release year')} onChange={(event) => update('q', event.target.value)} /></div>
      <div className="filter-field"><label htmlFor="game-platform">Platform</label><select id="game-platform" value={platform} onChange={(event) => update('platform', event.target.value)}>
        <option value="">{t('Tümü', 'All')}</option>{platformNames.map((item) => <option key={item}>{item}</option>)}
      </select></div>
      <div className="filter-field"><label htmlFor="game-year">{t('İlk çıkış yılı', 'Original release year')}</label><select id="game-year" value={year ?? ''} onChange={(event) => update('yil', event.target.value)}>
        <option value="">{t('Tümü', 'All')}</option>{years.map((item) => <option key={item}>{item}</option>)}
      </select></div>
    </div>
    {!matches.length ? <Empty reset={clear}>{t('Aramana uygun oyun bulunamadı.', 'No games match your search.')}</Empty> : <>
      <p className="result-count" role="status">{t(`${matches.length} oyun`, `${matches.length} ${matches.length === 1 ? 'game' : 'games'}`)}</p>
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
  const { language, t } = useLanguage();
  const { slug } = useParams();
  const game = localizeGame(games.find((entry) => entry.slug === slug), language);
  if (!game) return <Missing title={t('Oyun bulunamadı', 'Game not found')} back="/oyunlarim" />;
  const { date: first, region } = game.releases[0];
  const firstPlatforms = game.releases.filter((release) => release.date === first).map((release) => release.platform);
  return <article className="frame page">
    <WikiLink to="/oyunlarim" className="back-link">{t('Oyunlarım', 'Games')}</WikiLink>
    <Heading meta={`${first.slice(0, 4)} · ${game.universe}`}>{game.title}</Heading>
    <div className={game.cover ? 'detail-grid' : undefined}>
      {game.cover && <figure className="game-cover">
        <Media src={game.cover} kind="game" alt={t(`${game.title} oyun kapağı`, `Cover art for ${game.title}`)} color={game.color} eager />
        <figcaption><a href={game.coverSource} target="_blank" rel="noreferrer">{t('Kapak kaynağı', 'Cover art source')}</a></figcaption>
      </figure>}
      <section className="detail-copy">
        <h2>{t('Spoilersız Konu', 'Spoiler-Free Summary')}</h2><p>{game.summary}</p>
        <dl className="facts">
          <div><dt>{t('Geliştirici', 'Developer')}</dt><dd>{game.developer}</dd></div>
          <div><dt>{t('Yayıncı', 'Publisher')}</dt><dd>{game.publisher}</dd></div>
          <div><dt>{t('Tür', 'Genre')}</dt><dd>{game.genre}</dd></div>
          <div><dt>{t('İlk Çıkış', 'Original release')}</dt><dd>{dateLabel(first, language)}{region && ` (${region})`} · {firstPlatforms.join(', ')}</dd></div>
        </dl>
      </section>
    </div>
    <section className="detail-section">
      <h2>{t('Platformlar ve Sürümler', 'Platforms and Releases')}</h2>
      <ul className="release-list">{game.releases.map((release) => <li key={release.platform}>
        <strong>{release.platform}</strong><span>{release.edition}</span><span>{dateLabel(release.date, language)}{release.region && <small className="block muted">{release.region}</small>}</span>
        <a href={release.url} target="_blank" rel="noreferrer" aria-label={t(`${release.platform} sürümünün kaynağı`, `Source for the ${release.platform} release`)}>{t('Kaynak', 'Source')}</a>
      </li>)}</ul>
    </section>
    <section className="detail-section">
      <h2>{t('İlgili Yapımlar', 'Related Titles')}</h2>
      {game.movies && <FilmLinks ids={game.movies} />}
      {game.related && <ul className="link-list">{game.related.map((id) => <li key={id}><WikiLink to={`/oyunlarim/${id}`}>{games.find((entry) => entry.slug === id).title}</WikiLink></li>)}</ul>}
    </section>
  </article>;
}
