import { useEffect, useRef } from 'react';
import { useMotion } from '../hooks/useMotionContext.jsx';
import ParticleField from './ParticleField.jsx';

/**
 * Fixed layered cinematic backdrop. A single rAF lerps the cursor and applies
 * mouse + scroll parallax to each layer imperatively (no per-frame re-render).
 */
export default function BackgroundFX() {
  const { mouseRef, scrollRef } = useMotion();
  const sceneRef = useRef(null);
  const discRef = useRef(null);
  const ring1 = useRef(null);
  const ring2 = useRef(null);
  const ring3 = useRef(null);
  const coolRef = useRef(null);
  const horizonRef = useRef(null);
  const seamRef = useRef(null);
  const gridRef = useRef(null);
  const spotRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const tick = () => {
      if (document.hidden) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const m = mouseRef.current;
      m.cx += (m.tx - m.cx) * 0.06;
      m.cy += (m.ty - m.cy) * 0.06;

      const sy = scrollRef.current;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const mx = (m.cx - cx) / cx;
      const my = (m.cy - cy) / cy;

      if (sceneRef.current)
        sceneRef.current.style.transform = `rotateX(${(-my * 0.7).toFixed(3)}deg) rotateY(${(mx * 0.9).toFixed(3)}deg)`;
      if (discRef.current)
        discRef.current.style.transform = `translate(-50%, -50%) translate3d(${(mx * 12).toFixed(2)}px, ${(my * 8 + sy * 0.15).toFixed(2)}px, 0)`;
      if (ring1.current) {
        ring1.current.style.setProperty('--tx', `${mx * 8}px`);
        ring1.current.style.setProperty('--ty', `${my * 5 + sy * 0.12}px`);
      }
      if (ring2.current) {
        ring2.current.style.setProperty('--tx', `${mx * 6}px`);
        ring2.current.style.setProperty('--ty', `${my * 4 + sy * 0.1}px`);
      }
      if (ring3.current) {
        ring3.current.style.setProperty('--tx', `${mx * 4}px`);
        ring3.current.style.setProperty('--ty', `${my * 3 + sy * 0.07}px`);
      }
      if (coolRef.current)
        coolRef.current.style.transform = `translate3d(${(mx * -14).toFixed(2)}px, ${(my * -9 + sy * 0.07).toFixed(2)}px, 0)`;
      if (horizonRef.current) horizonRef.current.style.transform = `translate(-50%, ${(sy * 0.15).toFixed(2)}px)`;
      if (seamRef.current) seamRef.current.style.transform = `translate3d(0, ${(sy * 0.09).toFixed(2)}px, 0)`;
      if (gridRef.current) gridRef.current.style.transform = `translate3d(0, ${(sy * 0.06).toFixed(2)}px, 0)`;
      if (spotRef.current)
        spotRef.current.style.background = `radial-gradient(280px circle at ${m.cx}px ${m.cy}px, rgba(255,205,160,0.11), transparent 60%), radial-gradient(760px circle at ${m.cx}px ${m.cy}px, rgba(255,155,95,0.06), transparent 60%)`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mouseRef, scrollRef]);

  const ringWrap = (ref, depth) => ({
    ref,
    className: 'absolute left-1/2 top-[58%]',
    style: { transform: `translate(-50%, -50%) translate3d(var(--tx,0), var(--ty,0), 0)` },
  });

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div ref={sceneRef} className="absolute inset-0 scene" style={{ transition: 'transform 250ms var(--ease-out-expo)' }}>
        <div className="absolute inset-0 bg-[#08080A]" />

        <div
          ref={coolRef}
          className="absolute -top-[35vh] right-[-10vw] w-[80vw] h-[80vh] rounded-full opacity-[0.55]"
          style={{
            background: 'radial-gradient(circle at center, rgba(120, 170, 230, 0.22) 0%, rgba(70, 110, 200, 0.08) 35%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        <div
          ref={horizonRef}
          className="absolute left-1/2 -translate-x-1/2 bottom-[-45vh] w-[160vw] h-[95vh] rounded-[50%] horizon-shimmer"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255, 138, 76, 0.45) 0%, rgba(255, 90, 50, 0.22) 25%, rgba(180, 50, 30, 0.10) 50%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        <div
          ref={discRef}
          className="absolute left-1/2 top-[58%] w-[700px] h-[700px] rounded-full disc-breathe"
          style={{
            background: 'radial-gradient(circle at center, rgba(255, 200, 150, 0.34) 0%, rgba(255, 130, 70, 0.18) 30%, rgba(255, 90, 40, 0.04) 55%, transparent 70%)',
            filter: 'blur(22px)',
          }}
        />

        <div {...ringWrap(ring1)}>
          <div className="w-[860px] h-[860px] rounded-full border border-ember-400/[0.10] ring-spin-1" />
        </div>
        <div {...ringWrap(ring2)}>
          <div className="w-[1180px] h-[1180px] -ml-[160px] -mt-[160px] rounded-full border border-ember-400/[0.06] ring-spin-2" />
        </div>
        <div {...ringWrap(ring3)}>
          <div className="w-[1520px] h-[1520px] -ml-[330px] -mt-[330px] rounded-full border border-ember-400/[0.035] ring-spin-3" />
        </div>

        <div
          ref={gridRef}
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 70% 60% at center, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at center, black 20%, transparent 80%)',
          }}
        />

        <ParticleField />

        <div ref={seamRef} className="absolute left-0 right-0 bottom-[22vh] h-px">
          <div
            className="h-full w-full horizon-shimmer"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 160, 100, 0.55) 40%, rgba(255, 180, 120, 0.85) 50%, rgba(255, 160, 100, 0.55) 60%, transparent 100%)',
              boxShadow: '0 0 24px rgba(255, 140, 80, 0.35)',
            }}
          />
        </div>

        <div ref={spotRef} className="absolute inset-0" />
        <div className="absolute inset-0 grain opacity-[0.06] mix-blend-overlay" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)' }} />
      </div>
    </div>
  );
}
