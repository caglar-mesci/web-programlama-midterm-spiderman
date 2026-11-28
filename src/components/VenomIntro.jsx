import { useEffect, useState } from 'react';
import './venom-intro.css';

export function VenomIntro({ onFinish }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Give the artwork one full second on screen. Release the page if it stalls.
    const timer = window.setTimeout(onFinish, ready ? 1000 : 5000);
    return () => window.clearTimeout(timer);
  }, [ready, onFinish]);

  return <div className={`venom-intro${ready ? ' is-ready' : ''}`} data-no-web>
    <figure className="venom-intro-content">
      <img src="/assets/characters/venom-intro.png" alt="" width={1200} height={1200} fetchPriority="high"
        onLoad={() => setReady(true)} onError={onFinish} />
      <figcaption lang="en">WE ARE VENOM</figcaption>
    </figure>
  </div>;
}
