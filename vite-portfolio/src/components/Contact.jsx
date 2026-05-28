import { Reveal } from './Reveal.jsx';
import { SectionLabel } from './SectionLabel.jsx';
import { Arrow, ArrowUR, ArrowDown } from './icons.jsx';
import { CONTACT } from '../data/expertise.js';

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 px-6 md:px-10 pt-20 pb-32 md:pb-40">
      <div className="mx-auto max-w-[1180px]">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.015] px-7 md:px-16 py-20 md:py-28 text-center">
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-1/2 w-[120%] h-[100%] rounded-[50%] pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(255,138,76,0.18) 0%, transparent 65%)', filter: 'blur(40px)' }} />

          <Reveal className="relative"><SectionLabel index="06" label="Contact" /></Reveal>

          <Reveal as="h2" delay={0.1} className="relative mt-7 mx-auto max-w-[820px] text-cream tracking-[-0.03em] leading-[1.0] [text-wrap:balance]" style={{ fontSize: 'clamp(40px, 8vw, 104px)' }}>
            Let's measure something <span className="font-serif italic font-normal text-gradient-warm">hard.</span>
          </Reveal>

          <Reveal delay={0.2} className="relative mt-7 mx-auto max-w-[520px] text-[16px] md:text-[18px] leading-[1.6] text-white/60 [text-wrap:pretty]">
            Open to AI evaluation, benchmark engineering, and full-stack roles. If you're building something at the frontier, let's talk — based in {CONTACT.location}, and working remotely worldwide.
          </Reveal>

          <Reveal delay={0.3} className="relative mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a href={`mailto:${CONTACT.email}`} className="cta-primary group inline-flex items-center gap-2.5 pl-6 pr-5 py-3.5 rounded-full bg-cream text-ink-900 text-[13.5px] md:text-[14px] font-medium tracking-tight whitespace-nowrap active:scale-[0.98] shadow-[0_14px_50px_-12px_rgba(255,200,160,0.55)] hover:shadow-[0_18px_60px_-12px_rgba(255,200,160,0.75)] transition-all duration-300">
              <span>{CONTACT.email}</span>
              <span className="cta-arrow inline-flex"><Arrow /></span>
            </a>
            <div className="flex items-center gap-2">
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="cta-ghost inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.025] text-cream text-[14px] font-medium hover:bg-white/[0.06] active:scale-[0.97] transition-all duration-300 backdrop-blur-sm">
                GitHub <ArrowUR />
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="cta-ghost inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.025] text-cream text-[14px] font-medium hover:bg-white/[0.06] active:scale-[0.97] transition-all duration-300 backdrop-blur-sm">
                LinkedIn <ArrowUR />
              </a>
              <a href="/Dhruv-Patel-Resume.pdf" download className="cta-ghost inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.025] text-cream text-[14px] font-medium hover:bg-white/[0.06] active:scale-[0.97] transition-all duration-300 backdrop-blur-sm">
                Résumé <ArrowDown size={11} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
