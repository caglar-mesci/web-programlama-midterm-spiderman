import { useLayoutEffect, useRef } from 'react';
import { WikiLink, useWikiMotion } from '../app/navigation.jsx';
import { sections } from '../components/Layout.jsx';
import { ApiProblem, Card, Heading, Loading, Media, Partial, YouTubeEmbed } from '../components/Shared.jsx';
import { characters, heroes, profileVideos } from '../data/characters.js';
import { useApi } from '../services/useApi.js';
import { FilmCard } from './Films.jsx';

export function SelectHero({ hero, opening }) {
  const { move } = useWikiMotion();
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    if (!opening) return undefined;
    const title = titleRef.current;
    function positionTitle() {
      const targetCenter = title.parentElement.getBoundingClientRect().top + window.scrollY + title.offsetHeight / 2;
      title.style.setProperty('--opening-title-offset', `${Math.max(0, window.innerHeight / 2 - targetCenter)}px`);
    }
    positionTitle();
    window.addEventListener('resize', positionTitle);
    return () => {
      window.removeEventListener('resize', positionTitle);
      title.style.removeProperty('--opening-title-offset');
    };
  }, [opening]);

  return <section className="selection frame">
    <Heading headingRef={titleRef} subtitle="Hangi Spider-Man’in dünyasını keşfetmek istersin?">SPIDER-MAN</Heading>
    <div className="selection-grid">
      {heroes.map((item, index) => <button key={item.id} type="button" className="hero-card" style={{ '--hero-accent': item.color, '--hero-shadow': item.shadow, '--card-order': index }}
        aria-pressed={hero?.id === item.id} data-hero={item.id} onClick={(event) => move('/', event, item)}>
        <Media src={item.image} kind="hero" eager color={item.color} />
        <span className="hero-card-copy"><strong>{item.displayName}</strong><span>{item.universe}</span></span>
      </button>)}
    </div>
    <WikiLink className="button button-quiet selection-browse" to="/filmler">Filmlere göz at</WikiLink>
  </section>;
}

export function Home({ hero }) {
  const { data, loading, error, retry } = useApi('/api/films');
  const films = hero.movies.flatMap((id) => data?.movies.find((movie) => movie.id === id) ?? []);
  const crossover = hero.crossover.flatMap((id) => data?.movies.find((movie) => movie.id === id) ?? []);
  const related = hero.related.flatMap((slug) => characters.find((person) => person.slug === slug) ?? []);

  return <div className="frame home-page">
    <section className="home-hero" style={{ '--hero-accent': hero.color, '--hero-shadow': hero.shadow }} data-hero={hero.id}>
      <div className="home-hero-copy">
        <Heading meta={hero.universe} subtitle={hero.intro}>{hero.name === hero.displayName ? hero.name : `${hero.name} · ${hero.displayName}`}</Heading>
        <div className="flex flex-wrap gap-3">
          <WikiLink to={`/filmler?seri=${hero.series}`} className="button button-primary">Filmlerini Keşfet</WikiLink>
          <WikiLink to={`/karakterler/${hero.slug}`} className="button button-quiet">Karakter Profili</WikiLink>
        </div>
      </div>
      <Media src={hero.image} kind="hero" alt={`${hero.displayName} portresi`} eager color={hero.color} />
    </section>
    <div className="bio-grid">
      <section className="detail-section"><h2>Hayatı</h2><p>{hero.life}</p></section>
      <section className="detail-section"><h2>Yaşadıkları</h2><p>{hero.journey}</p><details><summary>Hikâyenin devamını göster</summary><p>{hero.spoiler}</p></details></section>
    </div>
    <section className="detail-section">
      <h2>Filmleri</h2>
      {loading && <Loading label="Filmler yükleniyor" />}
      {error && <ApiProblem error={error} retry={retry} />}
      {data && <>
        <Partial count={data.missing.filter((id) => [...hero.movies, ...hero.crossover].includes(id)).length} retry={retry} />
        <div className="catalog-grid">{films.map((film) => <FilmCard key={film.id} film={film} />)}</div>
        {crossover.length > 0 && <div className="detail-section"><h3>Ortak Film</h3><div className="catalog-grid">{crossover.map((film) => <FilmCard key={film.id} film={film} />)}</div></div>}
      </>}
    </section>
    {Object.hasOwn(profileVideos, hero.slug) && <YouTubeEmbed video={profileVideos[hero.slug]} title={`${hero.displayName} tanıtım videosu`} />}
    <section className="detail-section">
      <h2>İlgili Karakterler</h2>
      <div className="catalog-grid">{related.map((person) => <Card key={person.slug} title={person.name} meta={person.universe}
        image={person.portrait} imagePosition={person.imagePosition} to={`/karakterler/${person.slug}`} />)}</div>
    </section>
    <nav className="detail-section" aria-label="Wiki bölümleri"><h2>Wiki’yi Keşfet</h2><ul className="link-list">
      {sections.slice(1).map(([to, label]) => <li key={to}><WikiLink to={to}>{label}</WikiLink></li>)}
    </ul></nav>
  </div>;
}

export function About() {
  return <article className="frame page page-small">
    <Heading>Hakkında ve Kaynaklar</Heading>
    <p>Spider-Man Wiki, SE 3355 Web Programming vize projesi için hazırlanmış bir film, karakter ve oyun rehberidir.</p>
    <section className="detail-section">
      <h2>Film Verileri</h2>
      <p>Film, afiş ve kadro bilgileri The Movie Database (TMDB) tarafından sağlanır.</p>
      <p lang="en">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
      <ul className="link-list">
        <li><a href="https://www.themoviedb.org/">The Movie Database</a></li>
        <li><a href="https://www.sonypicturesanimation.com/projects/films/spider-man-beyond-spider-verse">Sony Pictures Animation</a></li>
      </ul>
    </section>
    <section className="detail-section">
      <h2>Karakterler ve Oyunlar</h2>
      <p>Özetler wiki için yazıldı. Karakter uyarlamaları ve oyun sürümleriyle ilgili kaynaklar profil ve oyun sayfalarında yer alır.</p>
      <ul className="link-list">
        <li><a href="https://www.sonypictures.com/">Sony Pictures</a></li>
        <li><a href="https://www.marvel.com/characters">Marvel Karakterleri</a></li>
        <li><a href="https://www.playstation.com/en-us/explore-marvels-spider-man/">PlayStation Spider-Man oyunları</a></li>
      </ul>
    </section>
  </article>;
}
