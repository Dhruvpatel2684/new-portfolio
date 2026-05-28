import { Reveal } from './Reveal.jsx';
import { SectionLabel } from './SectionLabel.jsx';
import { useCardGlow } from '../hooks/useMotionContext.jsx';
import { EXPERTISE } from '../data/expertise.js';

function ExpertiseCard({ cat, i }) {
  return (
    <Reveal delay={(i % 2) * 0.06} className="card rounded-2xl border border-white/10 bg-white/[0.015] p-6 md:p-7 relative overflow-hidden">
      <div className="card-glow absolute -inset-px rounded-2xl pointer-events-none" style={{ background: 'radial-gradient(420px circle at var(--mx,50%) var(--my,0%), rgba(255,170,110,0.08), transparent 50%)' }} />
      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center h-7 w-7 rounded-md border border-white/10 bg-white/[0.03] text-[10.5px] font-mono text-ember-400/90">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="text-cream text-[16.5px] md:text-[18px] font-medium tracking-[-0.01em]">{cat.title}</h3>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {cat.skills.map((s) => (
            <span key={s} className="tag"><span className="tag-dot" />{s}</span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Expertise() {
  const glowRef = useCardGlow();

  return (
    <section id="expertise" className="relative z-10 px-6 md:px-10 py-32 md:py-40">
      <div className="mx-auto max-w-[1180px]">
        <Reveal><SectionLabel index="04" label="Technical Expertise" /></Reveal>

        <Reveal as="h2" delay={0.1} className="mt-8 md:mt-10 text-cream tracking-[-0.025em] leading-[1.05] [text-wrap:balance]" style={{ fontSize: 'clamp(34px, 5.4vw, 68px)' }}>
          The <span className="font-serif italic font-normal text-gradient-warm">toolkit</span> behind the work.
        </Reveal>

        <div ref={glowRef} className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {EXPERTISE.map((cat, i) => (
            <ExpertiseCard key={cat.title} cat={cat} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
