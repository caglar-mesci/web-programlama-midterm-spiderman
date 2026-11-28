import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useMatch, useNavigate, useNavigationType } from 'react-router-dom';
import { heroes } from '../data/characters.js';
import { Intro } from '../components/Intro.jsx';
import { VenomIntro } from '../components/VenomIntro.jsx';
import { Header, Footer } from '../components/Layout.jsx';
import { About, Home, SelectHero } from '../pages/Home.jsx';
import { FilmDetail, Films } from '../pages/Films.jsx';
import { CharacterCatalog, CharacterProfile, GameCatalog, GameDetail } from '../pages/Catalogs.jsx';
import { People, Person } from '../pages/People.jsx';
import { Missing } from '../components/Shared.jsx';
import { MotionProvider } from './navigation.jsx';
import { useLanguage, withLanguage } from './language.jsx';

const heroKey = 'spider-wiki:selected-hero:v1';
const introKey = 'spider-wiki:intro-seen:v1';
const selectionPath = '/spider-man-sec';

function persisted(type, key, value) {
  try {
    if (value === undefined) return window[type].getItem(key);
    window[type].setItem(key, value);
  } catch {
    return null;
  }
}

export function Wiki() {
  const location = useLocation();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const homeEntry = location.pathname === '/';
  const selectionEntry = location.pathname.replace(/\/$/, '') === selectionPath;
  const venomEntry = Boolean(useMatch({ path: '/karakterler/venom', caseSensitive: true }));
  const [opening, setOpening] = useState(() => homeEntry || selectionEntry ? { origin: location.key, replace: true, revealed: false } : null);
  const [hero, setHero] = useState(() => heroes.find((item) => item.id === persisted('localStorage', heroKey)) ?? null);
  const [seen, setSeen] = useState(() => Boolean(persisted('sessionStorage', introKey)));
  const [venomIntroSeen, setVenomIntroSeen] = useState(false);
  const endVenomIntro = useCallback(() => setVenomIntroSeen(true), []);
  const introRequested = homeEntry && new URLSearchParams(location.search).get('intro') === '1';
  const intro = Boolean(opening);
  const venomIntro = venomEntry && !intro && !venomIntroSeen;
  const showSelection = intro || selectionEntry || (homeEntry && !hero);
  const viewPath = showSelection ? selectionPath : location.pathname;
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const previous = useRef(null);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = hero?.id ?? 'neutral';
  }, [hero]);

  useLayoutEffect(() => {
    if (!venomEntry) setVenomIntroSeen(false);
  }, [venomEntry]);

  useLayoutEffect(() => {
    if (opening && opening.origin !== location.key) setOpening(null);
    else if (!opening && homeEntry && (introRequested || !seen)) {
      setOpening({ origin: location.key, replace: true, revealed: false });
    }
  }, [homeEntry, introRequested, location.key, opening, seen]);

  useLayoutEffect(() => {
    const last = previous.current;
    if (!last || last.pathname !== location.pathname || last.intro !== intro) {
      const restored = !intro && !last?.intro && navigationType === 'POP' ? positions.current.get(location.key) : null;
      window.scrollTo(0, restored ?? 0);
      if (last && !intro && !venomIntro && restored == null) document.querySelector('main h1')?.focus({ preventScroll: true });
    } else if (last.venomIntro && !venomIntro) {
      document.querySelector('main h1')?.focus({ preventScroll: true });
    }
    previous.current = { pathname: location.pathname, intro, venomIntro };
    function remember() { positions.current.set(location.key, window.scrollY); }
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [location.key, location.pathname, intro, venomIntro, navigationType]);

  useEffect(() => {
    if (!('scrollRestoration' in history)) return undefined;
    const original = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = original; };
  }, []);

  function choose(item) {
    persisted('localStorage', heroKey, item.id);
    persisted('sessionStorage', introKey, '1');
    setSeen(true);
    setHero(item);
  }

  function endIntro() {
    persisted('sessionStorage', introKey, '1');
    setSeen(true);
    if (selectionEntry) setOpening(null);
    else navigate(withLanguage(selectionPath, language), { replace: opening.replace });
  }

  return <MotionProvider activeHero={hero} selectHero={choose}>
    <div inert={intro || venomIntro} className={intro ? `opening-content${opening.revealed ? ' is-revealing' : ''}` : undefined}>
      <Header hero={hero} />
      <main id="icerik" tabIndex={-1} key={viewPath}>
        {showSelection ? <SelectHero hero={hero} opening={intro} /> : <Routes>
          <Route index element={<Home hero={hero} />} />
          <Route path="filmler" element={<Films />} />
          <Route path="filmler/:id" element={<FilmDetail />} />
          <Route path="diger-spider-manler" element={<CharacterCatalog category="diger-spider-manler" />} />
          <Route path="iyi-anlastiklarim" element={<CharacterCatalog category="iyi-anlastiklarim" />} />
          <Route path="manitalar" element={<Navigate to={withLanguage('/iyi-anlastiklarim', language)} replace />} />
          <Route path="iyi-anlasamadiklarim" element={<CharacterCatalog category="iyi-anlasamadiklarim" />} />
          <Route path="karakterler/:slug" element={<CharacterProfile />} />
          <Route path="oyunlarim" element={<GameCatalog />} />
          <Route path="oyunlarim/:slug" element={<GameDetail />} />
          <Route path="oyuncular" element={<People />} />
          <Route path="oyuncular/:id" element={<Person />} />
          <Route path="hakkinda" element={<About />} />
          <Route path="*" element={<Missing />} />
        </Routes>}
      </main>
      <Footer replay={() => setOpening({ origin: location.key, replace: false, revealed: false })} />
    </div>
    {intro && <Intro revealed={opening.revealed}
      onReveal={() => setOpening((current) => current && { ...current, revealed: true })} onFinish={endIntro} />}
    {venomIntro && <VenomIntro onFinish={endVenomIntro} />}
  </MotionProvider>;
}
