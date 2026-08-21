import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "full" | "icon";
  theme?: "dark" | "light";
  className?: string;
  iconClassName?: string;
};

/**
 * Pictogramme vectoriel sur-mesure : berline premium stylisée avec
 * plafonnier taxi lumineux, sur un badge dégradé violet/ardoise.
 */
function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-10 w-10", className)}
      role="img"
      aria-label="Pictogramme NKAR PRESTIGE — Taxi Sud Lyonnais"
    >
      <defs>
        <linearGradient id="nkar-badge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="nkar-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4c1d95" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="18" fill="url(#nkar-badge)" />
      <circle cx="14" cy="12" r="20" fill="#ffffff" opacity="0.06" />

      {/* Ombre au sol */}
      <ellipse cx="32" cy="47" rx="22" ry="2.4" fill="#000000" opacity="0.2" />

      {/* Berline premium, silhouette centrale */}
      <path
        d="M13 33.5c0-1.1.9-2 2-2h2.1l4-7.2c1-1.8 2.9-2.9 4.9-2.9h11.7c2.3 0 4.4 1.3 5.4 3.4l3 6.7h1.7c1.9 0 3.4 1.5 3.4 3.4v4c0 1.6-1.3 2.9-2.9 2.9H49c-.4 2.6-2.7 4.6-5.4 4.6s-5-2-5.4-4.6H26.8c-.4 2.6-2.7 4.6-5.4 4.6s-5-2-5.4-4.6H15c-1.1 0-2-.9-2-2v-3c0-1.6 1.3-2.9 2.9-2.9H13Z"
        fill="#f8fafc"
      />
      <path
        d="M22 32.2l3.4-6.1c.6-1.1 1.8-1.8 3.1-1.8h5.6c1.4 0 2.6.8 3.2 2.1l2.3 5.2-17.6.6Z"
        fill="url(#nkar-glass)"
      />
      <circle cx="21.5" cy="43.5" r="3.8" fill="#0f172a" />
      <circle cx="43.5" cy="43.5" r="3.8" fill="#0f172a" />
      <circle cx="21.5" cy="43.5" r="1.5" fill="#f8fafc" />
      <circle cx="43.5" cy="43.5" r="1.5" fill="#f8fafc" />

      {/* Plafonnier taxi lumineux */}
      <rect x="27" y="15" width="10" height="5" rx="1.5" fill="#fbbf24" />
      <rect x="27" y="15" width="10" height="2.4" rx="1.2" fill="#fde68a" opacity="0.8" />
    </svg>
  );
}

export default function Logo({
  variant = "full",
  theme = "dark",
  className,
  iconClassName,
}: LogoProps) {
  const isLight = theme === "light";

  if (variant === "icon") {
    return <LogoIcon className={cn(iconClassName, className)} />;
  }

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoIcon className={iconClassName} />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-base font-extrabold uppercase tracking-tight",
            isLight ? "text-slate-900" : "text-white"
          )}
        >
          Nkar<span className="text-brand-500"> Prestige</span>
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.22em]",
            isLight ? "text-slate-500" : "text-brand-200/80"
          )}
        >
          Taxi Sud Lyonnais
        </span>
      </div>
    </div>
  );
}
