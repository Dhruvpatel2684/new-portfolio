import { Reveal } from './Reveal.jsx';
import { SectionLabel } from './SectionLabel.jsx';

const TAGS = [
  'LLM Evaluation', 'SWE-bench Tasks', 'SxS Evaluation', 'Hallucination Detection',
  'Prompt Engineering', 'Dockerized Harnesses', 'RLHF Workflows', 'React / Node',
];

const STATS = [
  { k: '8.35', l: 'CGPA · BE Computer Engg' },
  { k: '5', l: 'Roles in AI eval & SWE' },
  { k: '3+', l: 'Modalities: text, audio, video' },
  { k: 'SWE-bench', l: 'Style benchmark tasks' },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 px-6 md:px-10 py-32 md:py-40">
      <div className="mx-auto max-w-[1180px]">
        <Reveal><SectionLabel index="01" label="About" /></Reveal>

        <Reveal as="h2" delay={0.1} className="mt-8 md:mt-10 text-cream tracking-[-0.025em] leading-[1.05] [text-wrap:balance]" style={{ fontSize: 'clamp(34px, 5.4vw, 68px)' }}>
          I work at the boundary between{' '}
          <span className="font-serif italic font-normal text-gradient-warm">model evaluation</span> and engineering systems.
        </Reveal>

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
          <Reveal delay={0.2} className="md:col-span-7">
            <p className="text-[16.5px] md:text-[18px] leading-[1.7] text-white/70 [text-wrap:pretty]">
              I'm a Computer Engineering graduate working across AI evaluation and full‑stack engineering. Today I evaluate frontier LLM outputs across <span className="text-cream/90">text, audio, and video</span>, and build the SWE‑bench‑style benchmark tasks that measure how well AI coding agents debug real software.
            </p>
            <p className="mt-6 text-[16.5px] md:text-[18px] leading-[1.7] text-white/70 [text-wrap:pretty]">
              My work sits where measurement meets infrastructure — side‑by‑side (SxS) evaluation, hallucination, bias, and safety review, and reproducible Dockerized environments with automated test harnesses for benchmarking AI agents. I care about reproducibility the way good engineers care about tests.
            </p>
            <p className="mt-6 text-[16.5px] md:text-[18px] leading-[1.7] text-white/55 [text-wrap:pretty]">
              Before AI evaluation I shipped production web apps — React, Node, Firebase — which still grounds how I think about systems: legible, tested, and reproducible end to end.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {TAGS.map((t) => (
                <span key={t} className="tag"><span className="tag-dot" />{t}</span>
              ))}
            </div>
          </Reveal>

          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <Reveal key={s.l} delay={0.25 + i * 0.08} className="card rounded-2xl border border-white/10 bg-white/[0.015] p-5 md:p-6">
                  <div
                    className="font-serif italic text-gradient-warm-strong"
                    style={{ fontSize: s.k.length > 5 ? 'clamp(22px, 2.6vw, 30px)' : 'clamp(34px, 4vw, 48px)', lineHeight: 0.95 }}
                  >
                    {s.k}
                  </div>
                  <div className="mt-3 text-[11px] font-mono uppercase tracking-[0.16em] text-white/50">{s.l}</div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.6} className="mt-5 flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-white/40">
              <span className="h-px flex-1 bg-white/10" />
              <span>Computer Engineering · CVM University</span>
              <span className="h-px flex-1 bg-white/10" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
