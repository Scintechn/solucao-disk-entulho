interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "icon" | "full" | "horizontal";
}

// Tilted dumpster container icon
function DumpsterIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: "rotate(-15deg)" }}
    >
      {/* Container body - tilted trapezoid shape */}
      <g fill="currentColor">
        {/* Main dumpster container */}
        <path
          d="M 12 28 L 8 48 L 56 48 L 52 28 Z"
          fill="currentColor"
          opacity="0.9"
        />

        {/* Top rim */}
        <rect x="12" y="24" width="40" height="4" fill="currentColor" />

        {/* Lid handle detail */}
        <circle cx="32" cy="22" r="3" fill="currentColor" opacity="0.6" />
      </g>

      {/* Highlight/shine for dimension */}
      <g fill="white" opacity="0.15">
        <path d="M 14 30 L 16 46 L 20 46 L 18 30 Z" />
      </g>
    </svg>
  );
}

export function Logo({ size = "md", variant = "full" }: LogoProps) {
  const sizes = {
    sm: { icon: 24, text: "text-sm" },
    md: { icon: 40, text: "text-base" },
    lg: { icon: 56, text: "text-lg" },
  };

  const { icon: iconSize, text: textSize } = sizes[size];

  if (variant === "icon") {
    return (
      <div className="inline-flex items-center justify-center">
        <DumpsterIcon size={iconSize} className="text-orange-600" />
      </div>
    );
  }

  if (variant === "horizontal") {
    return (
      <div className="flex items-center gap-2">
        {/* Icon */}
        <DumpsterIcon size={iconSize} className="text-orange-600" />

        {/* Name - stacked but compact for header */}
        <div className="flex flex-col gap-0 leading-none">
          <span className="font-bold text-slate-900 text-sm">SOLUÇÃO</span>
          <span className="font-bold text-orange-600 text-xs">DISK ENTULHO</span>
        </div>
      </div>
    );
  }

  // Full vertical variant
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Dumpster icon */}
      <DumpsterIcon size={iconSize} className="text-orange-600" />

      {/* Full company name - EQUAL PROMINENCE */}
      <div className="flex flex-col gap-0 text-center leading-tight">
        <span className={`font-bold text-slate-900 ${textSize}`}>SOLUÇÃO</span>
        <span className={`font-bold text-slate-900 ${textSize}`}>DISK ENTULHO</span>
      </div>
    </div>
  );
}
