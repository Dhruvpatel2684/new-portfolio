export function SectionLabel({ index, label }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-white/55">
      <span className="text-ember-400/90">{index}</span>
      <span className="h-px w-8 bg-gradient-to-r from-ember-400/60 to-transparent" />
      <span>{label}</span>
    </div>
  );
}
