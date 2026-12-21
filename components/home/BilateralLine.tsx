/** EMDR motif: a dot travelling left to right on a hairline. Static under reduced motion. */
export function BilateralLine({ className = "", tone = "dark" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <div aria-hidden className={`relative h-[1.25rem] max-w-[28rem] ${className}`}>
      <span className={`absolute inset-x-0 top-1/2 h-px ${tone === "dark" ? "bg-white/45" : "bg-line-strong"}`} />
      <span className={`absolute left-0 top-1/2 size-[0.7rem] -translate-y-1/2 rounded-full ${tone === "dark" ? "bg-accent shadow-[0_0_1rem_rgb(200_230_160/0.7)]" : "bg-accent-ink"} animate-[bilateral_2.4s_var(--ease-breath)_infinite_alternate] motion-reduce:left-1/2 motion-reduce:animate-none`} />
    </div>
  );
}
