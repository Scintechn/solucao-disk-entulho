interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "icon" | "full";
}

export function Logo({ size = "md", variant = "full" }: LogoProps) {
  const sizes = {
    sm: { icon: 24, text: "text-base" },
    md: { icon: 32, text: "text-lg" },
    lg: { icon: 48, text: "text-2xl" },
  };

  const { icon: iconSize, text: textSize } = sizes[size];

  if (variant === "icon") {
    return (
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-orange-600"
      >
        {/* Bracket container shape [ ] */}
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Left bracket */}
          <path d="M 12 10 L 10 10 L 10 38 L 12 38" />
          {/* Right bracket */}
          <path d="M 36 10 L 38 10 L 38 38 L 36 38" />
        </g>

        {/* Forward arrow inside (suggesting motion/solution) */}
        <g fill="currentColor" opacity="0.8">
          {/* Arrow shaft */}
          <rect x="14" y="22" width="16" height="4" rx="2" />
          {/* Arrow head */}
          <path d="M 32 18 L 36 24 L 32 30 Z" />
        </g>
      </svg>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {/* Logo icon */}
      <div className="inline-flex items-center justify-center">
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-orange-600"
        >
          <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 12 10 L 10 10 L 10 38 L 12 38" />
            <path d="M 36 10 L 38 10 L 38 38 L 36 38" />
          </g>
          <g fill="currentColor" opacity="0.8">
            <rect x="14" y="22" width="16" height="4" rx="2" />
            <path d="M 32 18 L 36 24 L 32 30 Z" />
          </g>
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-tight">
        <span className={`font-bold text-slate-900 ${textSize}`}>SOLUÇÃO</span>
        <span className="text-xs font-semibold text-orange-600">DISK ENTULHO</span>
      </div>
    </div>
  );
}
