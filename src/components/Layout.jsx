import { useEffect, useRef, useState } from 'react';
import { useLocation, useMatch } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';

export const sections = [
  ['/', 'Ana Sayfa'],
  ['/filmler', 'Filmler'],
  ['/diger-spider-manler', 'Diğer Spider-Man’leri Keşfet'],
  ['/iyi-anlastiklarim', 'İyi Anlaştıklarım'],
  ['/iyi-anlasamadiklarim', 'İyi Anlaşamadıklarım'],
  ['/oyunlarim', 'Oyunlarım'],
];

function NavItem({ to, name, onClick }) {
  const active = useMatch({ path: to, end: to === '/' });
  return <WikiLink to={to} aria-current={active ? 'page' : undefined} onClick={onClick}>{name}</WikiLink>;
}

export function Header({ hero }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current !== pathname) setOpen(false);
    previous.current = pathname;
  }, [pathname]);

  function closeWithEscape(event) {
    if (event.key !== 'Escape' || !open) return;
    setOpen(false);
    trigger.current?.focus();
  }

  return <header className="site-header" onKeyDown={closeWithEscape}>
    <a href="#icerik" className="skip-link">İçeriğe geç</a>
    <div className="header-inner">
      <WikiLink to="/" className="brand">
        <img className="brand-logo" src="/assets/brand/spider-man-logo.png" alt="" width={38} height={38} />
        <span className="brand-wordmark">Spider-Man <span>Wiki</span></span>
      </WikiLink>
      <button ref={trigger} type="button" className="menu-button" aria-expanded={open} aria-controls="ana-menu" onClick={() => setOpen(!open)}>
        <span className="menu-symbol" aria-hidden="true" />
        {open ? 'Menüyü kapat' : 'Menüyü aç'}
      </button>
      <nav className={`navigation ${open ? 'is-open' : ''}`} id="ana-menu" aria-label="Ana menü">
        <div className="nav-links">
          {sections.map(([to, name]) => <NavItem key={to} to={to} name={name} onClick={() => setOpen(false)} />)}
        </div>
        <WikiLink to="/spider-man-sec" onClick={() => setOpen(false)} className="change-hero" aria-label="Spider-Man Değiştir"
          aria-current={pathname === '/spider-man-sec' ? 'page' : undefined} aria-describedby={hero ? 'navbar-current-hero' : undefined}>
          {hero?.image && <img className="current-hero-image" src={hero.image} alt="" width={26} height={26} data-hero={hero.id} />}
          <span className="hero-action-label">
            {hero && <span className="current-hero" id="navbar-current-hero">{hero.displayName}</span>}
            <span>Spider-Man Değiştir</span>
          </span>
        </WikiLink>
      </nav>
    </div>
  </header>;
}

export function Footer({ replay }) {
  return <footer className="site-footer">
    <div className="frame flex flex-wrap items-start justify-between gap-5">
      <div><strong>Spider-Man Wiki</strong><p>Film verileri The Movie Database (TMDB) tarafından sağlanır.</p></div>
      <nav aria-label="Alt menü" className="flex flex-wrap gap-x-5 gap-y-2">
        <WikiLink to="/oyuncular">Oyuncular ve Seslendirenler</WikiLink>
        <WikiLink to="/hakkinda">Hakkında ve Kaynaklar</WikiLink>
        <button type="button" className="text-button" onClick={replay}>Açılışı Tekrar Oynat</button>
      </nav>
    </div>
    <p className="frame footer-note">Spider-Man Wiki, SE 3355 Web Programming dersi için eğitim amacıyla hazırlanmış bir vize ödevidir. Karakterler ve görseller ilgili hak sahiplerine aittir.</p>
  </footer>;
}
