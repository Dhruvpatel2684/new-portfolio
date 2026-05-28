import { createContext, useContext, useEffect, useRef, useState } from 'react';

/**
 * MotionContext shares real-time pointer + scroll state via refs so that
 * 60fps parallax / spotlight reads never trigger React re-renders. Discrete
 * UI state (nav compaction) is exposed through `scrollState`.
 */
const MotionContext = createContext(null);

export function MotionProvider({ children }) {
  const mouseRef = useRef({
    tx: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    ty: typeof window !== 'undefined' ? window.innerHeight * 0.55 : 0,
    cx: 0,
    cy: 0,
    has: false,
  });
  if (mouseRef.current.cx === 0) {
    mouseRef.current.cx = mouseRef.current.tx;
    mouseRef.current.cy = mouseRef.current.ty;
  }

  const scrollRef = useRef(0);
  const [scrollState, setScrollState] = useState({ y: 0, compact: false });

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.tx = e.clientX;
      mouseRef.current.ty = e.clientY;
      mouseRef.current.has = true;
    };
    const onLeave = () => {
      mouseRef.current.has = false;
    };
    const onScroll = () => {
      scrollRef.current = window.scrollY;
      const compact = window.scrollY > 80;
      setScrollState((s) => (s.compact !== compact ? { y: window.scrollY, compact } : s));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <MotionContext.Provider value={{ mouseRef, scrollRef, scrollState }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotion must be used within MotionProvider');
  return ctx;
}

/** Tracks which section is active, for nav highlight. Scroll-driven
 *  (rAF-throttled): the active section is the last one whose top has crossed a
 *  reference line 40% down the viewport. Robust for tall sections / short screens. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.scrollY + window.innerHeight * 0.4;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}

/** Attaches a pointer-tracked glow to .card children of the returned ref. */
export function useCardGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      el.querySelectorAll('.card').forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', `${e.clientX - r.left}px`);
        c.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, []);
  return ref;
}
