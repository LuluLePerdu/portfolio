const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function Arrow({ className, dir = "right" }: { className?: string; dir?: "right" | "left" | "down" | "out" }) {
  const rotate = { right: 0, left: 180, down: 90, out: -45 }[dir];
  return (
    <svg {...base} className={className} width="18" height="18">
      <g transform={rotate ? `rotate(${rotate} 12 12)` : undefined}>
        <path d="M4 12h16M14 6l6 6-6 6" />
      </g>
    </svg>
  );
}

export function Close() {
  return (
    <svg {...base} width="20" height="20">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/** Both are rendered; the stylesheet shows the one for the theme you would switch to. */
export function ThemeIcon() {
  return (
    <>
      <svg {...base} className="icon-sun" width="18" height="18">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" />
      </svg>
      <svg {...base} className="icon-moon" width="18" height="18">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    </>
  );
}
