import { Reveal } from './Reveal.jsx';
import { SectionLabel } from './SectionLabel.jsx';
import { useCardGlow } from '../hooks/useMotionContext.jsx';
import { TIMELINE } from '../data/timeline.js';

function TimelineCard({ entry, i, total }) {
  return (
    <li className="relative pl-10 md:pl-16">
      <span className="absolute left-[-5px] md:left-[3px] top-2 grid place-items-center">
        <span className="absolute h-4 w-4 rounded-full bg-ember-400/20 blur-[6px]" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-ember-400 shadow-[0_0_12px_rgba(255,154,102,0.9)]" />
      </span>

      <Reveal delay={i * 0.06} className="card group rounded-2xl border border-white/10 bg-white/[0.015] p-6 md:p-8 relative overflow-hidden">
        <div className="card-glow absolute -inset-px rounded-2xl pointer-events-none" style={{ background: 'radial-gradient(600px circle at var(--mx,50%) var(--my,0%), rgba(255,170,110,0.10), transparent 50%)' }} />

        <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
              <span className="text-ember-400/90">{String(i + 1).padStart(2, '0')}</span>
              <span className="h-px w-6 bg-white/15" />
              <span>{entry.range}</span>
            </div>

            <h3 className="mt-4 flex items-baseline gap-3 flex-wrap">
              <span className="text-cream text-[26px] md:text-[34px] font-medium tracking-[-0.02em] leading-[1.1]">{entry.company}</span>
              <span className="text-white/35 font-serif italic text-[20px] md:text-[24px] leading-none">{entry.role}</span>
            </h3>

            <div className="mt-2 text-[11px] font-mono uppercase tracking-[0.16em] text-white/40">{entry.location}</div>

            <p className="mt-4 max-w-[640px] text-[15px] md:text-[16px] leading-[1.65] text-white/65 [text-wrap:pretty]">{entry.blurb}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {entry.tags.map((t) => (
                <span key={t} className="tag"><span className="tag-dot" />{t}</span>
              ))}
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end gap-2 shrink-0">
            <span className="font-serif italic" style={{ fontSize: '54px', lineHeight: 1, background: 'linear-gradient(180deg, rgba(255,210,168,0.18), rgba(255,154,102,0.06))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              0{total - i}
            </span>
            <span className="text-[10.5px] font-mono uppercase tracking-[0.22em] text-white/30">node</span>
          </div>
        </div>
      </Reveal>
    </li>
  );
}

export default function Timeline() {
  const glowRef = useCardGlow();

  return (
    <section id="timeline" className="relative z-10 px-6 md:px-10 py-32 md:py-40">
      <div className="mx-auto max-w-[1180px]">
        <Reveal><SectionLabel index="02" label="Experience" /></Reveal>

        <div className="mt-8 md:mt-10 flex items-end justify-between gap-8 flex-wrap">
          <Reveal as="h2" delay={0.1} className="text-cream tracking-[-0.025em] leading-[1.05] [text-wrap:balance]" style={{ fontSize: 'clamp(34px, 5.4vw, 68px)' }}>
            Working at the <span className="font-serif italic font-normal text-gradient-warm">frontier.</span>
          </Reveal>
          <Reveal delay={0.18} className="max-w-[360px] text-[14.5px] leading-[1.6] text-white/55 [text-wrap:pretty]">
            A trajectory through AI evaluation, SWE benchmarking, and the full‑stack engineering that grounds it.
          </Reveal>
        </div>

        <div ref={glowRef} className="relative mt-16 md:mt-20">
          <span className="absolute left-[3px] md:left-[11px] top-2 bottom-2 w-px tl-line" />
          <ol className="space-y-8 md:space-y-10">
            {TIMELINE.map((e, i) => (
              <TimelineCard key={e.company} entry={e} i={i} total={TIMELINE.length} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
