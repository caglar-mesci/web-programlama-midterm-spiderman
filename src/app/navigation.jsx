import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useResolvedPath } from 'react-router-dom';
import { useLanguage, withLanguage } from './language.jsx';

const NavigationContext = createContext(null);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function clickOrigin(event) {
  if (event.detail) return { x: event.clientX, y: event.clientY };
  const bounds = event.currentTarget.getBoundingClientRect();
  return { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
}

export function MotionProvider({ selectHero, activeHero, children }) {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const currentLanguage = useRef(language);
  currentLanguage.current = language;
  const [effect, setEffect] = useState(null);
  const timers = useRef([]);
  const locked = useRef(false);
  const sequence = useRef(0);

  function cancel() {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    locked.current = false;
  }

  useEffect(() => {
    const onPop = () => {
      cancel();
      setEffect(null);
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      cancel();
    };
  }, []);

  function move(to, event, hero) {
    if (locked.current) return;
    const commit = () => {
      if (hero) selectHero(hero);
      navigate(withLanguage(to, currentLanguage.current));
    };
    if (reducedMotion()) return commit();
    cancel();
    locked.current = true;
    setEffect({ ...clickOrigin(event), route: true, miles: (hero?.id ?? activeHero?.id) === 'miles', id: ++sequence.current });
    timers.current = [window.setTimeout(commit, 1500), window.setTimeout(() => {
      locked.current = false;
      setEffect(null);
    }, 2000)];
  }

  function decorate(event) {
    if (reducedMotion() || locked.current || event.detail === 0 || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element) || event.target.closest('a, button, input, select, textarea, summary, label, iframe, [data-no-web]')) return;
    if (window.getSelection()?.type === 'Range') return;
    cancel();
    setEffect({ ...clickOrigin(event), route: false, miles: activeHero?.id === 'miles', id: ++sequence.current });
    timers.current = [window.setTimeout(() => setEffect(null), 1000)];
  }

  return <NavigationContext.Provider value={{ move }}>
    <div onClick={decorate}>{children}</div>
    {effect && <WebEffect key={effect.id} effect={effect} />}
  </NavigationContext.Provider>;
}

export function useWikiMotion() {
  return useContext(NavigationContext);
}

export function WikiLink({ to, children, instant, onClick, ...props }) {
  const { move } = useWikiMotion();
  const { language } = useLanguage();
  const location = useLocation();
  const target = useResolvedPath(to);
  const destination = withLanguage(target, language);
  function follow(event) {
    onClick?.(event);
    if (event.defaultPrevented || instant || props.target || target.hash || target.pathname === location.pathname || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    move(destination, event);
  }
  return <Link {...props} to={destination} onClick={follow}>{children}</Link>;
}

function WebEffect({ effect }) {
  const canvas = useRef(null);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext('2d');
    if (!ctx) return undefined;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    node.width = width * scale;
    node.height = height * scale;
    ctx.scale(scale, scale);
    const color = getComputedStyle(document.documentElement).getPropertyValue('--web-color').trim() || '#f6f1ff';
    const { x, y, miles } = effect;
    const start = performance.now();
    const origin = width * (x > width / 2 ? 0.28 : 0.72);
    let frame;
    function draw(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);
      if (elapsed >= 1000) return;
      const extension = Math.min(1, elapsed / 210);
      const alpha = Math.min(1, (1000 - elapsed) / 450);
      ctx.strokeStyle = miles ? '#65e7f2' : color;
      ctx.shadowColor = miles ? '#ff526c' : color;
      ctx.shadowBlur = 10;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(origin, height + 2);
      ctx.lineTo(origin + (x - origin) * extension, height + (y - height) * extension);
      ctx.stroke();
      if (extension === 1) {
        const spread = Math.min(1, (elapsed - 210) / 250);
        const angles = [0.35, 1.22, 2.1, 3.02, 4.06, 5, 5.7];
        for (const [index, angle] of angles.entries()) {
          const radius = (29 + (index * 19) % 24) * spread;
          ctx.strokeStyle = miles && index % 2 ? '#ff526c' : color;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
          ctx.stroke();
        }
        ctx.strokeStyle = miles ? '#ff526c' : color;
        for (const radius of [13, 23]) {
          ctx.beginPath();
          angles.forEach((angle, index) => {
            const point = [x + Math.cos(angle) * radius * spread, y + Math.sin(angle) * radius * spread];
            if (index === 0) ctx.moveTo(...point);
            else ctx.lineTo(...point);
          });
          ctx.closePath();
          ctx.stroke();
        }
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [effect]);

  return <div className="motion-overlay" aria-hidden="true">
    <canvas ref={canvas} />
    {effect.route && <div className="motion-blackout" />}
  </div>;
}
