import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  bg?: "white" | "slate" | "none";
  py?: "sm" | "md" | "lg";
}

export function Section({
  children,
  className = "",
  bg = "white",
  py = "lg",
}: SectionProps) {
  const bgStyles = {
    white: "bg-white",
    slate: "bg-slate-50",
    none: "",
  };

  const pyStyles = {
    sm: "py-8 sm:py-12",
    md: "py-12 sm:py-16",
    lg: "py-16 sm:py-24",
  };

  return (
    <section className={`${bgStyles[bg]} ${pyStyles[py]} ${className}`}>
      {children}
    </section>
  );
}
