import { cn } from "@/lib/utils";

export function LogoMark({
  size = 36,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M20 12v40M20 12h26M20 32h20"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="46" cy="12" r="6" fill="#22C55E" />
      <circle cx="40" cy="32" r="6" fill="#3B82F6" />
      <circle cx="20" cy="52" r="6" fill="#FACC15" />
    </svg>
  );
}

export function Logo({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("text-fg inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      <span
        className="font-display font-bold tracking-tight"
        style={{ fontSize: size * 0.55 }}
      >
        faxriddin<span className="text-g">swe</span>
      </span>
    </span>
  );
}
