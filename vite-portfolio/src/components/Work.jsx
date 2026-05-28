import { Reveal } from './Reveal.jsx';
import { SectionLabel } from './SectionLabel.jsx';
import { useCardGlow } from '../hooks/useMotionContext.jsx';
import { ArrowUR } from './icons.jsx';
import { PROJECTS } from '../data/projects.js';

function ProjectCover({ p, big }) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-white/10"
      style={{
        aspectRatio: big ? '16 / 10' : '16 / 9',
        background: `radial-gradient(120% 120% at 20% 0%, ${p.tint[0]}22 0%, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${p.tint[1]}33 0%, transparent 60%), #0B0B0E`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 85%)',
        }}
      />
      <div
        className="absolute inset-0 flex items-center justify-center select-none"
        style={{
          fontFamily: '"Instrument Serif", serif',
          fontStyle: 'italic',
          fontSize: big ? 'clamp(120px, 18vw, 230px)' : 'clamp(80px, 14vw, 130px)',
          lineHeight: 1,
          background: `linear-gradient(180deg, ${p.tint[0]}, ${p.tint[1]})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: 0.92,
        }}
      >
        {p.initial}
      </div>
      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full border border-white/15 bg-black/30 backdrop-blur-sm text-[10px] font-mono uppercase tracking-[0.18em] text-white/70">
        {p.category}
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(420px circle at var(--mx,50%) var(--my,30%), rgba(255,200,160,0.10), transparent 60%)' }} />
    </div>
  );
}

function ProjectCard({ p, i, big }) {
  return (
    <Reveal
      as="article"
      delay={i * 0.06}
      className={`card group rounded-2xl border border-white/10 bg-white/[0.015] p-4 md:p-5 relative overflow-hidden ${big ? 'md:col-span-2' : ''}`}
    >
      <div className="card-glow absolute -inset-px rounded-2xl pointer-events-none" style={{ background: 'radial-gradient(560px circle at var(--mx,50%) var(--my,0%), rgba(255,170,110,0.08), transparent 50%)' }} />

      <div className={`relative ${big ? 'md:flex md:items-stretch md:gap-7' : ''}`}>
        <div className={big ? 'md:w-[52%]' : ''}>
          <ProjectCover p={p} big={big} />
        </div>

        <div className={`${big ? 'md:flex-1 md:py-3 md:pr-3' : 'pt-5'} flex flex-col`}>
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
            <span className="text-ember-400/90">{String(i + 1).padStart(2, '0')}</span>
            <span className="h-px w-6 bg-white/15" />
            <span>{p.category}</span>
          </div>

          <h3 className="mt-3 flex items-center gap-2.5 text-cream font-medium tracking-[-0.02em] leading-[1.1]" style={{ fontSize: big ? 'clamp(28px, 3.4vw, 40px)' : 'clamp(22px, 2.6vw, 28px)' }}>
            {p.name}
            <span className="text-white/40 group-hover:text-ember-400 group-hover:translate-x-1 transition-all duration-500"><ArrowUR size={13} /></span>
          </h3>

          <p className={`mt-3 text-white/65 leading-[1.6] [text-wrap:pretty] ${big ? 'text-[15.5px] md:text-[16.5px] max-w-[460px]' : 'text-[14.5px]'}`}>{p.blurb}</p>

          <div className="mt-auto pt-5 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="tag"><span className="tag-dot" />{s}</span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  const glowRef = useCardGlow();

  return (
    <section id="work" className="relative z-10 px-6 md:px-10 py-32 md:py-40">
      <div className="mx-auto max-w-[1180px]">
        <Reveal><SectionLabel index="03" label="Selected Work" /></Reveal>

        <div className="mt-8 md:mt-10 flex items-end justify-between gap-8 flex-wrap">
          <Reveal as="h2" delay={0.1} className="text-cream tracking-[-0.025em] leading-[1.05] [text-wrap:balance]" style={{ fontSize: 'clamp(34px, 5.4vw, 68px)' }}>
            Things I've <span className="font-serif italic font-normal text-gradient-warm">shipped.</span>
          </Reveal>
          <Reveal delay={0.18} className="max-w-[360px] text-[14.5px] leading-[1.6] text-white/55 [text-wrap:pretty]">
            Full-stack products and systems work — from service platforms to a face-recognition vision pipeline.
          </Reveal>
        </div>

        <div ref={glowRef} className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} big={p.featured} />
          ))}
        </div>
      </div>
    </section>
  );
}
