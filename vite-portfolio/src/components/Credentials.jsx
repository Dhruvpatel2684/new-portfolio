import { Reveal } from './Reveal.jsx';
import { SectionLabel } from './SectionLabel.jsx';
import { useCardGlow } from '../hooks/useMotionContext.jsx';
import { ArrowUR } from './icons.jsx';
import { CERTS } from '../data/expertise.js';

function CertRow({ c, i }) {
  return (
    <Reveal delay={i * 0.06} className="card group flex items-center justify-between gap-5 rounded-xl border border-white/10 bg-white/[0.015] px-5 md:px-6 py-4 md:py-5 relative overflow-hidden">
      <div className="card-glow absolute -inset-px rounded-xl pointer-events-none" style={{ background: 'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,170,110,0.08), transparent 50%)' }} />
      <div className="relative flex items-center gap-4 min-w-0">
        <span className="text-ember-400/80 font-mono text-[11px]">{String(i + 1).padStart(2, '0')}</span>
        <div className="min-w-0">
          <div className="text-cream text-[15px] md:text-[16px] font-medium truncate">{c.title}</div>
          <div className="text-white/45 text-[12px] font-mono uppercase tracking-[0.14em] mt-0.5">{c.issuer}</div>
        </div>
      </div>
      <span className="relative text-white/30 group-hover:text-ember-400 transition-colors shrink-0"><ArrowUR size={12} /></span>
    </Reveal>
  );
}

export default function Credentials() {
  const glowRef = useCardGlow();

  return (
    <section id="credentials" className="relative z-10 px-6 md:px-10 py-32 md:py-40">
      <div className="mx-auto max-w-[1180px]">
        <Reveal><SectionLabel index="05" label="Education & Certifications" /></Reveal>

        <Reveal as="h2" delay={0.1} className="mt-8 md:mt-10 text-cream tracking-[-0.025em] leading-[1.05] [text-wrap:balance]" style={{ fontSize: 'clamp(34px, 5.4vw, 68px)' }}>
          Foundations &amp; <span className="font-serif italic font-normal text-gradient-warm">credentials.</span>
        </Reveal>

        <div ref={glowRef} className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          <Reveal className="card relative overflow-hidden md:col-span-5 rounded-2xl border border-white/10 bg-white/[0.015] p-7 md:p-9">
            <div className="card-glow absolute -inset-px rounded-2xl pointer-events-none" style={{ background: 'radial-gradient(500px circle at var(--mx,50%) var(--my,0%), rgba(255,170,110,0.10), transparent 50%)' }} />
            <div className="relative flex flex-col h-full">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">Education</span>
              <h3 className="mt-5 text-cream text-[24px] md:text-[30px] font-medium tracking-[-0.02em] leading-[1.15]">B.E. Computer Engineering</h3>
              <p className="mt-2 text-white/55 text-[15px]">CVM University · Gujarat, India</p>
              <div className="mt-auto pt-8 flex items-end gap-3">
                <span className="font-serif italic leading-none text-gradient-warm-strong" style={{ fontSize: 'clamp(54px, 7vw, 84px)' }}>8.35</span>
                <span className="pb-2 text-[11px] font-mono uppercase tracking-[0.18em] text-white/45">CGPA / 10</span>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-7 flex flex-col gap-3">
            {CERTS.map((c, i) => (
              <CertRow key={c.title} c={c} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
