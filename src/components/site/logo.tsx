import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "light" | "dark" | "mono";
  showText?: boolean;
};

export function Logo({ className, variant = "dark", showText = true }: LogoProps) {
  const textColor =
    variant === "light" ? "text-white" : variant === "mono" ? "text-foreground" : "text-foreground";
  const subColor =
    variant === "light" ? "text-white/60" : variant === "mono" ? "text-muted-foreground" : "text-muted-foreground";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-9 shrink-0" />
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={cn("text-[1.05rem] font-extrabold tracking-tight", textColor)}>
            Astra<span className="text-primary">Tech</span>
          </span>
          <span className={cn("text-[0.62rem] font-medium uppercase tracking-[0.18em]", subColor)}>
            Security &amp; IT Solutions
          </span>
        </div>
      )}
    </div>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="astra-shield" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="astra-bolt" x1="32" y1="18" x2="32" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fcd34d" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0a0f0d" />
      <path
        d="M32 8L52 16V30C52 42 43 50 32 56C21 50 12 42 12 30V16L32 8Z"
        fill="url(#astra-shield)"
        fillOpacity="0.18"
        stroke="url(#astra-shield)"
        strokeWidth="1.6"
      />
      <path d="M32 18L42 31H36V44H28V31H22L32 18Z" fill="url(#astra-bolt)" />
      <circle cx="32" cy="32" r="20" stroke="#34d399" strokeWidth="0.5" strokeOpacity="0.25" />
    </svg>
  );
}
