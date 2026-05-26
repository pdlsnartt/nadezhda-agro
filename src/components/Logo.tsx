type LogoProps = {
  compact?: boolean;
  onDark?: boolean;
  name?: string;
  kind?: string;
};

export default function Logo({ compact = false, onDark = false, name = "ЗАО «Надежда»", kind = "агропредприятие" }: LogoProps) {
  return (
    <span className="flex items-center gap-3">
      <svg
        className="h-12 w-12 shrink-0"
        viewBox="0 0 64 64"
        role="img"
        aria-label="ЗАО Надежда"
      >
        <defs>
          <linearGradient id="logo-field" x1="12" x2="52" y1="52" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12351f" />
            <stop offset="0.55" stopColor="#2f6f3d" />
            <stop offset="1" stopColor="#e9c86f" />
          </linearGradient>
        </defs>
        <path
          d="M32 5c11.4 0 21.5 7.5 24.7 18.4 3.1 10.7-1.3 22.4-10.8 28.4L32 60 18.1 51.8C8.6 45.8 4.2 34.1 7.3 23.4 10.5 12.5 20.6 5 32 5Z"
          fill="url(#logo-field)"
        />
        <path d="M15 42c7-8 16-11 34-12" fill="none" stroke="#fff5d6" strokeWidth="3" strokeLinecap="round" />
        <path d="M17 48c8-7 18-10 31-10" fill="none" stroke="#e9c86f" strokeWidth="3" strokeLinecap="round" />
        <path d="M32 18v27" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <path d="M24 23c5 1 8 5 8 10-5-1-8-5-8-10Z" fill="#fff5d6" />
        <path d="M40 23c-5 1-8 5-8 10 5-1 8-5 8-10Z" fill="#fff5d6" />
      </svg>
      {!compact && (
        <span>
          <span className={["block text-lg font-extrabold leading-none", onDark ? "text-white" : "text-primary"].join(" ")}>
            {name}
          </span>
          <span className={["text-xs font-medium uppercase tracking-[0.16em]", onDark ? "text-white/70" : "text-muted"].join(" ")}>
            {kind}
          </span>
        </span>
      )}
    </span>
  );
}
