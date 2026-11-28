import { useEffect, useState } from 'react';
import { WikiLink } from '../app/navigation.jsx';
import { useLanguage } from '../app/language.jsx';
import { filmsById } from '../data/films.js';

export function Heading({ children, subtitle, meta, className = '', headingRef }) {
  const title = typeof children === 'string' ? children : undefined;
  useEffect(() => {
    document.title = title ? `${title} | Spider-Man Wiki` : 'Spider-Man Wiki';
  }, [title]);
  return <header className={`page-heading ${className}`}>
    {meta && <p className="eyebrow">{meta}</p>}
    <h1 ref={headingRef} tabIndex={-1} className="heading-title">{children}{title && <span className="glitch-copy" aria-hidden="true">{title}</span>}</h1>
    {subtitle && <p className="page-subtitle">{subtitle}</p>}
  </header>;
}

export function Media({ src, alt = '', kind = 'portrait', eager = false, color, imagePosition, className = '' }) {
  const [failed, setFailed] = useState(null);
  return <div className={`media media-${kind} ${className}`} style={{ '--media-accent': color, '--image-position': imagePosition }}>
    <span className="media-art" aria-hidden="true"><i /><b /></span>
    {src && failed !== src && <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(src)} />}
  </div>;
}

export function Card({ title, meta, description, image, imagePosition, kind, to, color }) {
  return <WikiLink to={to} className="card">
    {(image || kind !== 'game') && <Media src={image} kind={kind} color={color} imagePosition={imagePosition} />}
    <div className="card-copy">
      {meta && <p className="card-meta">{meta}</p>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  </WikiLink>;
}

export function Loading({ label, detail = false }) {
  const { t } = useLanguage();
  return <div className="loading" role="status" aria-live="polite">
    <p>{label ?? t('Yükleniyor', 'Loading')}…</p>
    <div className={detail ? 'loading-detail' : 'catalog-grid'} aria-hidden="true">
      {Array.from({ length: detail ? 2 : 4 }, (_, index) => <div className="skeleton" key={index} />)}
    </div>
  </div>;
}

const messages = {
  TMDB_CONFIG: ['Film veri servisi henüz yapılandırılmadı.', 'The film data service has not been configured yet.'],
  RATE_LIMIT: ['Film veri servisi şu anda yoğun. Biraz sonra tekrar dene.', 'The film data service is busy. Please try again shortly.'],
  UPSTREAM_UNAVAILABLE: ['Film veri servisine ulaşılamadı.', 'The film data service is unavailable.'],
  NETWORK: ['Bağlantı kurulamadı. İnternet bağlantını kontrol edip tekrar dene.', 'Could not connect. Check your internet connection and try again.'],
};

export function ApiProblem({ error, retry }) {
  const { t } = useLanguage();
  return <div className="notice" role="alert">
    <p>{messages[error] ? t(...messages[error]) : t('Veriler yüklenemedi.', 'Could not load the data.')}</p>
    <button className="button button-quiet" type="button" onClick={retry}>{t('Tekrar dene', 'Try again')}</button>
  </div>;
}

export function Missing({ back = '/filmler', title }) {
  const { t } = useLanguage();
  return <section className="frame page page-small">
    <Heading subtitle={t('Bağlantıyı kontrol edebilir veya wiki’de gezinmeye devam edebilirsin.', 'Check the link or keep exploring the wiki.')}>{title ?? t('Sayfa bulunamadı', 'Page not found')}</Heading>
    <div className="flex flex-wrap gap-3">
      <WikiLink instant to="/" className="button button-primary">{t('Ana Sayfa', 'Home')}</WikiLink>
      {back !== '/' && <WikiLink instant to={back} className="button button-quiet">{back === '/filmler' ? t('Filmler', 'Films') : t('Kataloğa dön', 'Back to the catalog')}</WikiLink>}
    </div>
  </section>;
}

export function Empty({ children, reset }) {
  const { t } = useLanguage();
  return <div className="notice" role="status"><p>{children}</p>
    {reset && <button className="button button-quiet" onClick={reset} type="button">{t('Filtreleri temizle', 'Clear filters')}</button>}
  </div>;
}

export function Partial({ count, retry }) {
  const { t } = useLanguage();
  return count > 0 && <div className="notice notice-inline" role="status">
    <p>{t(`${count} filmden veri alınamadı.`, `Could not load data for ${count} ${count === 1 ? 'film' : 'films'}.`)}</p>
    <button type="button" className="text-button" onClick={retry}>{t('Tekrar dene', 'Try again')}</button>
  </div>;
}

export function FilmLinks({ ids }) {
  return <ul className="link-list">{ids.filter((id) => filmsById[id]).map((id) => <li key={id}>
    <WikiLink to={`/filmler/${id}`}>{filmsById[id].label}</WikiLink>
  </li>)}</ul>;
}

export function dateLabel(date, language) {
  if (!date) return language === 'en' ? 'To be announced' : 'Bilgi henüz açıklanmadı';
  if (/^\d{4}$/.test(date)) return date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  const value = new Date(`${date}T12:00:00Z`);
  return Number.isNaN(value.getTime()) ? date : new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'tr-TR', { dateStyle: 'long', timeZone: 'UTC' }).format(value);
}

export function searchable(text) {
  return (text ?? '').toLocaleLowerCase('tr').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replaceAll('ı', 'i').trim();
}

export function youtubeId(input) {
  if (/^[\w-]{11}$/.test(input ?? '')) return input;
  try {
    const url = new URL(input);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    const parts = url.pathname.split('/').filter(Boolean);
    const fullHost = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(url.hostname);
    let id;
    if (url.hostname === 'youtu.be' && parts.length === 1) id = parts[0];
    if (fullHost && parts.length === 1 && parts[0] === 'watch') id = url.searchParams.get('v');
    if (fullHost && parts.length === 2 && ['shorts', 'embed'].includes(parts[0])) id = parts[1];
    return /^[\w-]{11}$/.test(id ?? '') ? id : null;
  } catch {
    return null;
  }
}

export function YouTubeEmbed({ video, title, label }) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(video);
  return <section className="detail-section video-section">
    <h2>{label ?? t('Tanıtım Videosu', 'Featured Video')}</h2>
    {id ? <>
      <div className="video-frame">
        {playing ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /> :
          <button className="button button-primary" type="button" onClick={() => setPlaying(true)}>{t('Videoyu oynat', 'Play video')}</button>}
      </div>
      <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">{t('YouTube’da izle', 'Watch on YouTube')}</a>
    </> : <p className="muted">{t('Video yakında.', 'Video coming soon.')}</p>}
  </section>;
}
