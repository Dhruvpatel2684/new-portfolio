import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useMotion } from '../hooks/useMotionContext.jsx';
import { Arrow, ArrowDown } from './icons.jsx';
import { CONTACT } from '../data/expertise.js';

const EASE = [0.16, 1, 0.3, 1];

/** Subtle 3D tilt driven by the shared lerped pointer. */
function useTilt(rx = 0.6, ry = 0.9) {
  const { mouseRef } = useMotion();
  const ref = useRef(null);
  useEffect(() => {
    let raf;
    const tick = () => {
      const m = mouseRef.current;
      const mx = (m.cx - window.innerWidth / 2) / (window.innerWidth / 2);
      const my = (m.cy - window.innerHeight / 2) / (window.innerHeight / 2);
      if (ref.current) ref.current.style.transform = `rotateX(${(-my * rx).toFixed(3)}deg) rotateY(${(mx * ry).toFixed(3)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mouseRef, rx, ry]);
  return ref;
}

const fade = {
  hidden: { opacity: 0, y: 36, filter: 'blur(18px)' },
  show: (d = 0) => ({ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.4, ease: EASE, delay: d } }),
};

export default function Hero() {
  const tiltRef = useTilt();

  return (
    <section id="top" className="relative z-10 min-h-screen flex flex-col scene">
      <div className="h-24 md:h-32 shrink-0" />

      <div className="flex items-center my-auto w-full shrink-0 py-6">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
          <div ref={tiltRef} className="flex flex-col items-center text-center preserve3d" style={{ transition: 'transform 240ms var(--ease-out-expo)' }}>
            <motion.div
              variants={fade}
              initial="hidden"
              animate="show"
              custom={0.25}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-9 md:mb-12"
              style={{ transform: 'translateZ(16px)' }}
            >
              <span className="inline-block h-1 w-1 rounded-full bg-ember-400 shadow-[0_0_10px_rgba(255,154,102,0.9)]" />
              <span className="text-[10.5px] md:text-[11px] font-mono uppercase tracking-[0.28em] text-white/65">
                AI&nbsp;Evaluation<span className="mx-2.5 text-white/25">·</span>SWE&nbsp;Benchmarking<span className="mx-2.5 text-white/25">·</span>RLHF
              </span>
            </motion.div>

            <h1 className="font-medium tracking-[-0.045em] leading-[0.86] text-cream" style={{ fontSize: 'clamp(56px, 13.5vw, 196px)', transform: 'translateZ(24px)' }}>
              <span className="name-unfold inline-block" style={{ animationDelay: '0.45s' }}>Dhruv</span>{' '}
              <span className="name-unfold font-serif font-normal italic inline-block text-gradient-warm" style={{ animationDelay: '0.7s', fontSize: '1.04em', lineHeight: '0.82', letterSpacing: '-0.02em' }}>
                Patel
              </span>
            </h1>

            <motion.p variants={fade} initial="hidden" animate="show" custom={1.05} className="mt-8 md:mt-10 text-[14px] md:text-[16.5px] font-mono uppercase tracking-[0.22em] text-white/55" style={{ transform: 'translateZ(12px)' }}>
              AI&nbsp;Evaluation Specialist<span className="mx-3 text-ember-400/80">/</span>SWE&nbsp;Benchmark&nbsp;Engineer
            </motion.p>

            <motion.p variants={fade} initial="hidden" animate="show" custom={1.25} className="mt-7 md:mt-9 max-w-[660px] text-[17px] md:text-[20px] leading-[1.55] text-white/65 [text-wrap:pretty]" style={{ transform: 'translateZ(8px)' }}>
              Evaluating frontier AI systems and engineering the benchmarks that measure them — <span className="text-cream/95">multimodal model evaluation</span>, SWE‑bench‑style debugging tasks, and reproducible RLHF and full‑stack engineering workflows.
            </motion.p>

            <motion.div variants={fade} initial="hidden" animate="show" custom={1.45} className="mt-11 md:mt-14 flex flex-col sm:flex-row items-center gap-3 sm:gap-4" style={{ transform: 'translateZ(18px)' }}>
              <a href="#work" className="cta-primary group inline-flex items-center gap-2.5 pl-6 pr-5 py-3.5 rounded-full bg-cream text-ink-900 text-[14px] font-medium tracking-tight whitespace-nowrap active:scale-[0.98] shadow-[0_14px_50px_-12px_rgba(255,200,160,0.55)] hover:shadow-[0_18px_60px_-12px_rgba(255,200,160,0.75)] transition-all duration-300">
                <span>Selected work</span>
                <span className="cta-arrow inline-flex"><Arrow /></span>
              </a>
              <a href="#contact" className="cta-ghost group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.025] text-cream text-[14px] font-medium whitespace-nowrap hover:bg-white/[0.06] active:scale-[0.98] transition-all duration-300 backdrop-blur-sm">
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 live-dot" />
                <span>Get in touch</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div variants={fade} initial="hidden" animate="show" custom={1.75} className="relative shrink-0 pb-8 md:pb-10 px-6 md:px-10">
        <div className="mx-auto max-w-[1280px] flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-white/45">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-white/35">Currently —</span>
            <span className="text-white/75">AI Evaluation @ Mercor</span>
            <span className="text-white/20">×</span>
            <span className="text-white/75">AfterQuery</span>
          </div>
          <div className="hidden md:flex items-center gap-3 text-white/40">
            <span>22.5645° N</span><span className="text-white/20">·</span>
            <span>72.9289° E</span><span className="text-white/20">·</span>
            <span>Anand, India / IST</span>
          </div>
          <a href="#about" className="flex items-center gap-2 group">
            <span className="text-white/40 group-hover:text-white/75 transition-colors">Scroll</span>
            <span className="scroll-hint inline-flex"><ArrowDown /></span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
