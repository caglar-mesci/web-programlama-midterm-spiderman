import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { heroes } from '../data/characters.js';
import { Intro } from '../components/Intro.jsx';
import { Header, Footer } from '../components/Layout.jsx';
import { About, Home, SelectHero } from '../pages/Home.jsx';
import { FilmDetail, Films } from '../pages/Films.jsx';
import { CharacterCatalog, CharacterProfile, GameCatalog, GameDetail } from '../pages/Catalogs.jsx';
import { People, Person } from '../pages/People.jsx';
import { Missing } from '../components/Shared.jsx';
import { MotionProvider } from './navigation.jsx';

const heroKey = 'spider-wiki:selected-hero:v1';
const introKey = 'spider-wiki:intro-seen:v1';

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
  const homeEntry = location.pathname === '/';
  const selectionEntry = location.pathname === '/spider-man-sec';
  const [entryIntro, setEntryIntro] = useState(() => homeEntry || selectionEntry);
  const [hero, setHero] = useState(() => heroes.find((item) => item.id === persisted('localStorage', heroKey)) ?? null);
  const [seen, setSeen] = useState(() => Boolean(persisted('sessionStorage', introKey)));
  const [replay, setReplay] = useState(false);
  const introRequested = homeEntry && new URLSearchParams(location.search).get('intro') === '1';
  const intro = entryIntro || replay || introRequested || (!seen && homeEntry);
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const previous = useRef(null);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = hero?.id ?? 'neutral';
  }, [hero]);

  useLayoutEffect(() => {
    const last = previous.current;
    if (!last || last.pathname !== location.pathname || last.intro !== intro) {
      const restored = navigationType === 'POP' ? positions.current.get(location.key) : null;
      window.scrollTo(0, restored ?? 0);
      if (last && !intro && restored == null) document.querySelector('main h1')?.focus({ preventScroll: true });
    }
    previous.current = { pathname: location.pathname, intro };
    function remember() { positions.current.set(location.key, window.scrollY); }
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [location.key, location.pathname, intro, navigationType]);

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
    setEntryIntro(false);
    if (!selectionEntry && (introRequested || replay || !hero)) navigate('/spider-man-sec', { replace: !replay });
    setReplay(false);
  }

  return <MotionProvider activeHero={hero} selectHero={choose}>
    {intro ? <Intro key={replay ? 'replay' : 'initial'} onFinish={endIntro} /> : <Routes>
      <Route element={<><Header hero={hero} /><main id="icerik" tabIndex={-1} key={location.pathname}><Outlet /></main><Footer replay={() => setReplay(true)} /></>}>
        <Route index element={hero ? <Home hero={hero} /> : <SelectHero hero={hero} />} />
        <Route path="spider-man-sec" element={<SelectHero hero={hero} />} />
        <Route path="filmler" element={<Films />} />
        <Route path="filmler/:id" element={<FilmDetail />} />
        <Route path="diger-spider-manler" element={<CharacterCatalog category="diger-spider-manler" />} />
        <Route path="iyi-anlastiklarim" element={<CharacterCatalog category="iyi-anlastiklarim" />} />
        <Route path="manitalar" element={<Navigate to="/iyi-anlastiklarim" replace />} />
        <Route path="iyi-anlasamadiklarim" element={<CharacterCatalog category="iyi-anlasamadiklarim" />} />
        <Route path="karakterler/:slug" element={<CharacterProfile />} />
        <Route path="oyunlarim" element={<GameCatalog />} />
        <Route path="oyunlarim/:slug" element={<GameDetail />} />
        <Route path="oyuncular" element={<People />} />
        <Route path="oyuncular/:id" element={<Person />} />
        <Route path="hakkinda" element={<About />} />
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>}
  </MotionProvider>;
}
