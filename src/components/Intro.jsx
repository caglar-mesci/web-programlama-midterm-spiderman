import { useEffect, useRef } from 'react';
import { useLanguage } from '../app/language.jsx';

const sceneDuration = 6000;
const revealDuration = 1220;
const clamp = (value) => Math.max(0, Math.min(1, value));
const ease = (value) => { const t = clamp(value); return t * t * (3 - 2 * t); };
const handOutline = 'M 241 219 C 201 205 175 186 146 178 L 91 170 C 75 167 77 151 94 149 L 147 150 L 178 154 C 154 141 125 130 98 122 L 44 110 C 28 105 34 86 50 88 L 112 98 L 176 119 L 109 82 L 60 65 C 43 60 50 39 66 44 L 127 60 L 198 100 L 146 63 L 103 43 C 88 36 98 18 113 24 L 164 43 L 226 83 L 197 53 L 166 34 C 153 24 163 9 177 16 L 220 39 L 269 84 C 285 98 299 112 306 134 L 326 146 L 398 161 L 381 239 L 325 220 C 302 217 272 230 241 219 Z';

function drawHand(ctx, x, y, scale, time) {
  if (time >= 4.5) return;
  const exit = ease((time - 3.75) / 0.75);
  ctx.save();
  ctx.translate(x + exit * 440 * scale, y - exit * 265 * scale);
  ctx.rotate(-0.17 + exit * 0.28 + Math.sin((time - 3.5) * 42) * Math.max(0, 0.14 - Math.abs(time - 3.63)));
  ctx.scale(scale, scale);
  ctx.translate(-247, -136);
  ctx.globalAlpha = 1 - exit;
  const hand = new Path2D(handOutline);
  const gradient = ctx.createLinearGradient(120, 15, 265, 250);
  gradient.addColorStop(0, '#f2ccb1');
  gradient.addColorStop(0.68, '#cf8c73');
  gradient.addColorStop(1, '#9a5b53');
  ctx.fillStyle = gradient;
  ctx.shadowColor = '#32201757';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 22;
  ctx.fill(hand);
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#74463f';
  ctx.lineWidth = 1.5;
  ctx.stroke(hand);
  ctx.save();
  ctx.clip(hand);
  ctx.fillStyle = '#232736';
  ctx.fill(new Path2D('M 333 141 L 410 148 L 399 253 L 328 228 Q 322 178 333 141 Z'));
  ctx.strokeStyle = '#754a4366';
  ctx.lineWidth = 2;
  ctx.stroke(new Path2D('M 201 122 Q 221 141 229 176 M 227 95 Q 252 117 264 142 M 188 153 Q 219 157 237 188 M 272 176 Q 291 188 305 190 M 80 57 L 91 60 M 112 105 L 123 109 M 124 44 L 135 49 M 114 158 L 126 158'));
  ctx.strokeStyle = '#ffe0c479';
  ctx.stroke(new Path2D('M 110 67 Q 150 86 172 99 M 162 62 Q 188 80 204 94 M 205 52 L 225 71 M 260 127 Q 286 149 292 162'));
  ctx.restore();
  ctx.restore();
}

function drawSpider(ctx, x, y, scale, time) {
  if (time < 1 || time >= 5.7) return;
  const walk = ease((time - 1) / 2.5);
  const step = time < 3.5 ? time * 28 : 0;
  const cx = x + (1 - walk) * (ctx.canvas.clientWidth * 0.51);
  const cy = y + (1 - walk) * (ctx.canvas.clientHeight * 0.46) - Math.sin(Math.PI * walk) * 33;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.63 * (1 - walk));
  ctx.scale(scale, scale);
  ctx.globalAlpha = 1 - ease((time - 5.25) / 0.45);
  ctx.fillStyle = '#24161e';
  ctx.strokeStyle = '#24161e';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    for (let leg = 0; leg < 4; leg += 1) {
      const wave = Math.sin(step + leg * Math.PI + side) * 5;
      ctx.beginPath();
      ctx.moveTo(0, leg * 4 - 7);
      ctx.lineTo(side * (13 + leg), leg * 6 - 16 + wave);
      ctx.lineTo(side * (18 + leg), leg * 9 - 17 - wave);
      ctx.stroke();
    }
  }
  ctx.beginPath();
  ctx.ellipse(0, 6, 7.8, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(0, -4, 5.8, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#aa3142';
  ctx.fill(new Path2D('M -2 4 L 2 4 L 1 8 L 3 12 L -3 12 L -1 8 Z'));
  ctx.restore();
}

function drawSymbiote(ctx, width, height, x, y, time) {
  if (time < 4.5) return;
  const grow = ease((time - 4.5) / 0.88);
  const close = ease((time - 5.28) / 0.72);
  const length = Math.hypot(width, height) * 0.66;
  ctx.save();
  ctx.fillStyle = '#0a0911';
  ctx.strokeStyle = '#0a0911';
  ctx.lineCap = 'round';
  for (let index = 0; index < 10; index += 1) {
    const angle = index * Math.PI / 5 + 0.3;
    const sweep = grow * (index % 3 === 0 ? 0.85 : 1);
    const dx = Math.cos(angle) * length;
    const dy = Math.sin(angle) * length;
    const tipX = x + dx * (1 - sweep);
    const tipY = y + dy * (1 - sweep);
    ctx.lineWidth = (17 + (index % 4) * 11) * (0.45 + grow);
    ctx.beginPath();
    ctx.moveTo(x + dx, y + dy);
    ctx.quadraticCurveTo(x + dx * 0.54 - dy * 0.22, y + dy * 0.54 + dx * 0.22, tipX, tipY);
    ctx.stroke();
    if (close < 0.8) {
      ctx.lineWidth *= 0.17;
      ctx.strokeStyle = '#3a354b';
      ctx.beginPath();
      ctx.moveTo(x + dx, y + dy);
      ctx.quadraticCurveTo(x + dx * 0.53 - dy * 0.22, y + dy * 0.53 + dx * 0.22, tipX + 5, tipY + 4);
      ctx.stroke();
      ctx.strokeStyle = '#0a0911';
    }
  }
  ctx.beginPath();
  ctx.arc(x, y, Math.hypot(width, height) * close, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function Intro({ revealed, onReveal, onFinish }) {
  const { t } = useLanguage();
  const scene = useRef(null);
  const skip = useRef(null);
  const finish = useRef(onFinish);
  const finished = useRef(false);
  finish.current = onFinish;

  function complete() {
    if (finished.current) return;
    finished.current = true;
    finish.current();
  }

  useEffect(() => {
    skip.current?.focus();
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changePreference = (event) => { if (event.matches) complete(); };
    preference.addEventListener('change', changePreference);
    const reduced = preference.matches;
    const canvas = scene.current;
    const ctx = reduced ? null : canvas.getContext('2d');
    const sceneTime = ctx ? sceneDuration : 0;
    let frame;
    let finishTimer;
    const revealTimer = reduced ? null : window.setTimeout(() => {
      if (finished.current) return;
      cancelAnimationFrame(frame);
      if (ctx) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#0a0911';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      onReveal();
      finishTimer = window.setTimeout(complete, revealDuration);
    }, sceneTime);
    if (reduced) finishTimer = window.setTimeout(complete, 0);

    if (ctx) {
      const start = performance.now();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      function draw(now) {
        const time = (now - start) / 1000;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const pixelWidth = Math.round(width * pixelRatio);
        const pixelHeight = Math.round(height * pixelRatio);
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
        }
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        const x = width * 0.52;
        const y = height * 0.47;
        const light = ctx.createRadialGradient(x, y, 15, x, y, Math.max(width, height) * 0.7);
        light.addColorStop(0, '#faf5eb');
        light.addColorStop(1, '#d9d4d6');
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, width, height);
        drawHand(ctx, x, y, Math.min(1.45, width / 455), time);
        drawSpider(ctx, x, y, width < 600 ? 0.64 : 0.83, time);
        drawSymbiote(ctx, width, height, x, y, time);
        if (time < 6.1) frame = requestAnimationFrame(draw);
      }
      frame = requestAnimationFrame(draw);
    }
    return () => {
      preference.removeEventListener('change', changePreference);
      window.clearTimeout(revealTimer);
      window.clearTimeout(finishTimer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className={`intro${revealed ? ' is-revealing' : ''}`} data-no-web>
    <canvas ref={scene} aria-hidden="true" />
    {!revealed && <button ref={skip} className="intro-skip" type="button" onClick={complete}>{t('Atla', 'Skip')}</button>}
  </div>;
}
