/** Arch mark (the window motif) plus the name in the display face. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-s2 ${className}`}>
      <svg viewBox="0 0 20 24" className="h-[1.35rem] w-auto" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M2 23V10a8 8 0 0 1 16 0v13Z" />
        <path d="M2 17.5c3-1.6 5.2-1.2 8-2.3s5.2-1 8 .3" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[1.4rem] font-[460] leading-none tracking-[-0.01em]">Halden</span>
    </span>
  );
}
