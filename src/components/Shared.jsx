import { useEffect, useState } from 'react';
import { WikiLink } from '../app/navigation.jsx';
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

export function Loading({ label = 'Yükleniyor', detail = false }) {
  return <div className="loading" role="status" aria-live="polite">
    <p>{label}…</p>
    <div className={detail ? 'loading-detail' : 'catalog-grid'} aria-hidden="true">
      {Array.from({ length: detail ? 2 : 4 }, (_, index) => <div className="skeleton" key={index} />)}
    </div>
  </div>;
}

const messages = {
  TMDB_CONFIG: 'Film veri servisi henüz yapılandırılmadı.',
  RATE_LIMIT: 'Film veri servisi şu anda yoğun. Biraz sonra tekrar dene.',
  UPSTREAM_UNAVAILABLE: 'Film veri servisine ulaşılamadı.',
  NETWORK: 'Bağlantı kurulamadı. İnternet bağlantını kontrol edip tekrar dene.',
};

export function ApiProblem({ error, retry }) {
  return <div className="notice" role="alert">
    <p>{messages[error] ?? 'Veriler yüklenemedi.'}</p>
    <button className="button button-quiet" type="button" onClick={retry}>Tekrar dene</button>
  </div>;
}

export function Missing({ back = '/filmler', title = 'Sayfa bulunamadı' }) {
  return <section className="frame page page-small">
    <Heading subtitle="Bağlantıyı kontrol edebilir veya wiki’de gezinmeye devam edebilirsin.">{title}</Heading>
    <div className="flex flex-wrap gap-3">
      <WikiLink instant to="/" className="button button-primary">Ana Sayfa</WikiLink>
      {back !== '/' && <WikiLink instant to={back} className="button button-quiet">{back === '/filmler' ? 'Filmler' : 'Kataloğa dön'}</WikiLink>}
    </div>
  </section>;
}

export function Empty({ children, reset }) {
  return <div className="notice" role="status"><p>{children}</p>
    {reset && <button className="button button-quiet" onClick={reset} type="button">Filtreleri temizle</button>}
  </div>;
}

export function Partial({ count, retry }) {
  return count > 0 && <div className="notice notice-inline" role="status">
    <p>{count} filmden veri alınamadı.</p>
    <button type="button" className="text-button" onClick={retry}>Tekrar dene</button>
  </div>;
}

export function FilmLinks({ ids }) {
  return <ul className="link-list">{ids.filter((id) => filmsById[id]).map((id) => <li key={id}>
    <WikiLink to={`/filmler/${id}`}>{filmsById[id].label}</WikiLink>
  </li>)}</ul>;
}

export function dateLabel(date) {
  if (!date) return 'Bilgi henüz açıklanmadı';
  if (/^\d{4}$/.test(date)) return date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  const value = new Date(`${date}T12:00:00Z`);
  return Number.isNaN(value.getTime()) ? date : new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'UTC' }).format(value);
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

export function YouTubeEmbed({ video, title, label = 'Tanıtım Videosu' }) {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(video);
  return <section className="detail-section video-section">
    <h2>{label}</h2>
    {id ? <>
      <div className="video-frame">
        {playing ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /> :
          <button className="button button-primary" type="button" onClick={() => setPlaying(true)}>Videoyu oynat</button>}
      </div>
      <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">YouTube’da izle</a>
    </> : <p className="muted">Video yakında.</p>}
  </section>;
}
