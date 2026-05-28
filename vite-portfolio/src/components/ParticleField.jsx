import { useEffect, useRef } from 'react';
import { useMotion } from '../hooks/useMotionContext.jsx';

/**
 * Cursor-reactive canvas particle field. ~80 particles drift slowly; the
 * cursor repels within a radius, and faint constellation lines link near
 * neighbors (desktop only). Single rAF, dpr-capped, edge-wrapped.
 */
export default function ParticleField() {
  const { mouseRef } = useMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mobile = w < 768;
    const N = mobile
      ? Math.max(28, Math.min(46, Math.floor((w * h) / 30000)))
      : Math.max(48, Math.min(96, Math.floor((w * h) / 22000)));

    const P = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1,
      r: Math.random() * 1.1 + 0.4,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.7,
    }));

    let raf;
    const tick = (t) => {
      if (document.hidden) {
        raf = requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const m = mouseRef.current;

      for (let i = 0; i < N; i++) {
        const p = P[i];
        if (m && m.cx > 0) {
          const dx = p.x - m.cx;
          const dy = p.y - m.cy;
          const d2 = dx * dx + dy * dy;
          const R = 150;
          if (d2 < R * R && d2 > 0.5) {
            const d = Math.sqrt(d2);
            const f = (R - d) / R;
            p.vx += (dx / d) * f * 0.42;
            p.vy += (dy / d) * f * 0.42;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.955;
        p.vy *= 0.955;
        if (p.x < -2) p.x = w + 2;
        else if (p.x > w + 2) p.x = -2;
        if (p.y < -2) p.y = h + 2;
        else if (p.y > h + 2) p.y = -2;

        const a = 0.22 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.0014 + p.phase));
        ctx.beginPath();
        ctx.fillStyle = p.warm ? `rgba(255, 185, 135, ${a * 0.7})` : `rgba(180, 200, 230, ${a * 0.42})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!mobile) {
        ctx.lineWidth = 0.55;
        for (let i = 0; i < N; i++) {
          const pi = P[i];
          for (let j = i + 1; j < N; j++) {
            const pj = P[j];
            const dx = pi.x - pj.x;
            const dy = pi.y - pj.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 110 * 110) {
              const d = Math.sqrt(d2);
              const a = (1 - d / 110) * 0.1;
              ctx.strokeStyle = `rgba(255, 170, 110, ${a})`;
              ctx.beginPath();
              ctx.moveTo(pi.x, pi.y);
              ctx.lineTo(pj.x, pj.y);
              ctx.stroke();
            }
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [mouseRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />;
}
