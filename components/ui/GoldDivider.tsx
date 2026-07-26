export function GoldDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-4" aria-hidden={!label}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/60 to-gold/20" />
      {label ? <span className="font-sans text-[0.62rem] uppercase tracking-[0.32em] text-gold/85">{label}</span> : null}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/60 to-gold/20" />
    </div>
  );
}
