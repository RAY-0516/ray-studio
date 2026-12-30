import { useEffect, useRef, useState } from 'react';
import CardSwap from './components/CardSwap.jsx';
import Sky from './components/Sky.jsx';
import { ZONES } from './data.js';
import './styles.css';

function ZoneCard({ zone }) {
  return (
    <div className={'zone-card' + (zone.status === 'soon' ? ' soon' : '') + (zone.bare || zone.hideMeta ? ' bare' : '')}>
      <div className="zone-media">
        <img src={zone.cover} alt="" draggable={false} />
      </div>
      <div className="zone-body" hidden={zone.bare}>
        {zone.hideMeta ? null : (
          <>
            <div className="zone-date">{zone.date}</div>
            <h2>{zone.title}</h2>
            <p>{zone.subtitle}</p>
          </>
        )}
        {zone.status === 'soon' ? null : <span className="zone-enter">进入专区 →</span>}
      </div>
    </div>
  );
}

export default function App() {
  const computeSize = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const ratio = vw < 480 ? 0.88 : 0.56;
    const w = Math.max(260, Math.min(vw * ratio, vh * 0.9, 1180));
    const k = Math.min(2.2, Math.max(0.9, w / 460));
    return { w: Math.round(w), h: Math.round((w * 9) / 16), k };
  };

  const [front, setFront] = useState(0);
  const [size, setSize] = useState(computeSize);
  const [leaving, setLeaving] = useState(false);
  const [toast, setToast] = useState('');
  const frontRef = useRef(0);
  const toastTimer = useRef(null);
  const zone = ZONES[front];

  useEffect(() => {
    const onResize = () => setSize(computeSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    ZONES.forEach((z) => {
      const img = new Image();
      img.src = z.cover;
    });
  }, []);

  const handleChange = (index) => {
    if (index === frontRef.current) return;
    frontRef.current = index;
    setFront(index);
  };

  const handleClick = (index) => {
    if (index !== frontRef.current) return;
    const z = ZONES[index];
    if (z.status === 'soon') {
      setToast(z.title + ' · 敬请期待');
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(''), 1800);
      return;
    }
    if (leaving) return;

    const started = Date.now();
    setLeaving(true);

    const frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none';
    frame.src = z.href;
    document.body.appendChild(frame);

    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, 980 - (Date.now() - started));
      setTimeout(() => { window.location.href = z.href; }, wait);
    };
    frame.addEventListener('load', () => setTimeout(go, 200));
    setTimeout(go, 3200);
  };

  return (
    <div
      className={'page' + (leaving ? ' leaving' : '')}
      style={{ '--card-w': size.w + 'px', '--k': String(size.k) }}
    >
      <Sky />
      <div className="grain" />

      <header className="top">
        <span className="logo">RAY'S HUT</span>
        <span className="tag">MEMORIES</span>
      </header>

      <div className="swap-wrap">
        <CardSwap
          width={size.w}
          height={size.h}
          cardDistance={Math.round(size.w * 0.11)}
          verticalDistance={Math.round(size.w * 0.12)}
          depth={90}
          skewAmount={6}
          visibleCards={3}
          delay={6000}
          autoplay
          pauseOnHover
          draggable
          cardRadius={22}
          dim={0.35}
          theme="dark"
          onChange={handleChange}
          onCardClick={handleClick}
        >
          {ZONES.map((z) => (
            <ZoneCard key={z.id} zone={z} />
          ))}
        </CardSwap>
      </div>

      <div className="hint">
        <span className="dot" />
        拖动切换 · 点击进入
        <span className="dot" />
      </div>

      <div className={'toast' + (toast ? ' on' : '')}>{toast}</div>

      {/* 转场由 .page.leaving 的模糊负责 */}
    </div>
  );
}
