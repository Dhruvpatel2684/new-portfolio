import { ArrowUR } from './icons.jsx';
import { CONTACT } from '../data/expertise.js';

const LINKS = [
  ['About', '#about'],
  ['Experience', '#timeline'],
  ['Work', '#work'],
  ['Expertise', '#expertise'],
  ['Contact', '#contact'],
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-6 md:px-10 py-10 md:py-12">
      <div className="mx-auto max-w-[1180px] flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="grid place-items-center h-7 w-7 rounded-md border border-white/15 bg-white/[0.04] text-cream font-medium tracking-tight text-[12px]">DP</span>
          <span className="text-[13px] text-white/55 font-mono group-hover:text-white/80 transition-colors">Dhruv Patel</span>
        </a>

        <ul className="flex items-center gap-5 text-[12.5px] text-white/55 font-medium">
          {LINKS.map(([l, h]) => (
            <li key={l}><a href={h} className="hover:text-white transition-colors">{l}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-4 text-[12.5px] text-white/55 font-medium">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white transition-colors">GitHub <ArrowUR size={10} /></a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white transition-colors">LinkedIn <ArrowUR size={10} /></a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1 hover:text-white transition-colors">Email <ArrowUR size={10} /></a>
        </div>

        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/35">© 2026 · Anand, Gujarat</div>
      </div>
    </footer>
  );
}
