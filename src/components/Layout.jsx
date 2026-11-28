import { useEffect, useRef, useState } from 'react';
import { useLocation, useMatch } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';
import { useLanguage } from '../app/language.jsx';

export const sections = [
  ['/', 'Ana Sayfa', 'Home'],
  ['/filmler', 'Filmler', 'Films'],
  ['/diger-spider-manler', 'Diğer Spider-Man’leri Keşfet', 'Spider-People'],
  ['/iyi-anlastiklarim', 'İyi Anlaştıklarım', 'My Friends'],
  ['/iyi-anlasamadiklarim', 'İyi Anlaşamadıklarım', 'My Rivals'],
  ['/oyunlarim', 'Oyunlarım', 'Games'],
];

function NavItem({ to, name, onClick }) {
  const active = useMatch({ path: to, end: to === '/' });
  return <WikiLink to={to} aria-current={active ? 'page' : undefined} onClick={onClick}>{name}</WikiLink>;
}

export function Header({ hero }) {
  const { language, t, changeLanguage } = useLanguage();
  const nextLanguage = t('en', 'tr');
  const languageLabel = t('English', 'Türkçe');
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
    <a href="#icerik" className="skip-link">{t('İçeriğe geç', 'Skip to content')}</a>
    <div className="header-inner">
      <WikiLink to="/" className="brand">
        <img className="brand-logo" src="/assets/brand/spider-man-logo.png" alt="" width={38} height={38} />
        <span className="brand-wordmark">Spider-Man <span>Wiki</span></span>
      </WikiLink>
      <button ref={trigger} type="button" className="menu-button" aria-expanded={open} aria-controls="ana-menu" onClick={() => setOpen(!open)}>
        <span className="menu-symbol" aria-hidden="true" />
        <span className="menu-label">{open ? t('Menüyü kapat', 'Close menu') : t('Menüyü aç', 'Open menu')}</span>
      </button>
      <nav className={`navigation ${open ? 'is-open' : ''}`} id="ana-menu" aria-label={t('Ana menü', 'Main menu')}>
        <div className="nav-links">
          {sections.map(([to, tr, en]) => <NavItem key={to} to={to} name={t(tr, en)} onClick={() => setOpen(false)} />)}
        </div>
        <WikiLink to="/spider-man-sec" onClick={() => setOpen(false)} className="change-hero" aria-label={t('Spider-Man Değiştir', 'Change Spider-Man')}
          aria-current={pathname === '/spider-man-sec' ? 'page' : undefined} aria-describedby={hero ? 'navbar-current-hero' : undefined}>
          {hero?.image && <img className="current-hero-image" src={hero.image} alt="" width={26} height={26} data-hero={hero.id} />}
          <span className="hero-action-label">
            {hero && <span className="current-hero" id="navbar-current-hero">{hero.displayName}</span>}
            <span>{t('Spider-Man Değiştir', 'Change Spider-Man')}</span>
          </span>
        </WikiLink>
      </nav>
      <button type="button" className="language-switch" lang={nextLanguage} title={languageLabel}
        aria-label={t('Switch to English', 'Türkçeye geç')} onClick={() => changeLanguage(nextLanguage)}>{language === 'tr' ? 'EN' : 'TR'}</button>
    </div>
  </header>;
}

export function Footer({ replay }) {
  const { t } = useLanguage();
  return <footer className="site-footer">
    <div className="frame flex flex-wrap items-start justify-between gap-5">
      <div><strong>Spider-Man Wiki</strong><p>{t('Film verileri The Movie Database (TMDB) tarafından sağlanır.', 'Film data is provided by The Movie Database (TMDB).')}</p></div>
      <nav aria-label={t('Alt menü', 'Footer menu')} className="flex flex-wrap gap-x-5 gap-y-2">
        <WikiLink to="/oyuncular">{t('Oyuncular ve Seslendirenler', 'Actors and Voice Cast')}</WikiLink>
        <WikiLink to="/hakkinda">{t('Hakkında ve Kaynaklar', 'About and Sources')}</WikiLink>
        <button type="button" className="text-button" onClick={replay}>{t('Açılışı Tekrar Oynat', 'Replay Intro')}</button>
      </nav>
    </div>
    <p className="frame footer-note">{t(
      'Spider-Man Wiki, SE 3355 Web Programming dersi için eğitim amacıyla hazırlanmış bir vize ödevidir. Karakterler ve görseller ilgili hak sahiplerine aittir.',
      'Spider-Man Wiki is an educational midterm project for the SE 3355 Web Programming course. The characters and artwork belong to their respective rights holders.',
    )}</p>
  </footer>;
}
