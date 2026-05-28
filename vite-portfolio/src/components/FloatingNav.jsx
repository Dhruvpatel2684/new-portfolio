import { useMotion, useActiveSection } from '../hooks/useMotionContext.jsx';
import { ArrowUR } from './icons.jsx';

const LINKS = [
  ['About', '#about', 'about'],
  ['Experience', '#timeline', 'timeline'],
  ['Work', '#work', 'work'],
  ['Expertise', '#expertise', 'expertise'],
  ['Contact', '#contact', 'contact'],
];

export default function FloatingNav() {
  const { scrollState } = useMotion();
  const compact = scrollState.compact;
  const active = useActiveSection(['about', 'timeline', 'work', 'expertise', 'contact']);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4">
      <div
        className="mt-5 md:mt-6 px-2.5 py-2 flex items-center gap-1.5 rounded-full border border-white/10 backdrop-blur-xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] transition-all duration-500"
        style={{
          transform: compact ? 'scale(0.96)' : 'scale(1)',
          background: compact ? 'rgba(8, 8, 10, 0.55)' : 'rgba(255, 255, 255, 0.025)',
        }}
      >
        <a href="#top" aria-label="Dhruv Patel — home" className="group flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full hover:bg-white/[0.04] transition-colors">
          <span className="grid place-items-center h-6 w-6 rounded-md border border-white/15 bg-white/[0.04] text-cream font-medium tracking-tight text-[11.5px]">
            DP
          </span>
          <span className="hidden sm:inline text-[12.5px] text-white/70 font-mono tracking-tight">dhruvpatel.dev</span>
        </a>

        <span className="hidden md:block h-5 w-px bg-white/10" />

        <ul className="hidden md:flex items-center text-[12.5px] text-white/65 font-medium">
          {LINKS.map(([label, href, id]) => {
            const isActive = active === id;
            return (
              <li key={label}>
                <a
                  href={href}
                  className={`px-3 py-1.5 rounded-full transition-colors duration-300 ${isActive ? 'text-cream bg-white/[0.06]' : 'text-white/65 hover:text-white hover:bg-white/[0.04]'}`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <span className="hidden md:block h-5 w-px bg-white/10" />

        <div className="hidden lg:flex items-center gap-1.5 pl-2 pr-1">
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 live-dot" />
          <span className="text-[11px] text-white/55 font-mono uppercase tracking-[0.14em]">Available</span>
        </div>

        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream text-ink-900 text-[12.5px] font-medium hover:bg-white transition-colors"
        >
          Hire me
          <ArrowUR />
        </a>
      </div>
    </header>
  );
}
