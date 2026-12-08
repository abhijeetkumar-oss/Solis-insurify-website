type Props = { index?: number; label: string; tone?: "light" | "dark" };

/**
 * Small connected marker used at the top of each section, so the sequence
 * reads as one linked flow rather than separate blocks.
 */
export function JourneyStep({ label, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <div className="reveal group flex items-center gap-4">
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-90 ${
          dark ? "bg-white/10" : "border border-navy/15 bg-card"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
      </span>
      <span
        className={`text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
          dark ? "text-white/60 group-hover:text-white" : "text-navy/55 group-hover:text-navy"
        }`}
      >
        {label}
      </span>
      <span
        className={`h-px flex-1 origin-left scale-x-100 transition-colors ${
          dark ? "bg-white/15 group-hover:bg-white/35" : "bg-line group-hover:bg-accent/40"
        }`}
      />
    </div>
  );
}
