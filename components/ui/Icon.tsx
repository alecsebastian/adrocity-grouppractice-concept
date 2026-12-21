// Custom line icons on a 24 grid, 1.5 stroke, sized in rem by the caller.
const paths = {
  arrow: "M4 12h15m-5-5 5 5-5 5",
  arrowDown: "M12 4v15m-5-5 5 5 5-5",
  phone: "M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z",
  check: "m5 12.5 4.5 4.5L19 7.5",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  chevron: "m7 10 5 5 5-5",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  video: "M3.5 7.5a1.5 1.5 0 0 1 1.5-1.5h9a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-9Zm12 3.5 5-3v8l-5-3",
  menu: "M4 8h16M4 16h16",
  alert: "M12 8v5m0 3.5v.01M10.3 4.2 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z",
  search: "m20 20-4.5-4.5M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z",
  info: "M12 11v6m0-9.5v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  play: "M8 5.5v13l10-6.5-10-6.5Z",
  pause: "M8 5v14M16 5v14",
  shield: "M12 3.5 5 6v5.5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-2.5Zm-3 8.5 2.2 2.2L15.5 10",
  route: "M6 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12-11a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 17.5h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16",
  sparkle: "M12 4v4m0 8v4M4 12h4m8 0h4M7 7l1.8 1.8m6.4 6.4L17 17m0-10-1.8 1.8m-6.4 6.4L7 17",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0m1-9a3 3 0 1 0-.5-5.96M21 20a5 5 0 0 0-4-4.9",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-[1.25em]", title }: { name: IconName; className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <path d={paths[name]} />
    </svg>
  );
}
