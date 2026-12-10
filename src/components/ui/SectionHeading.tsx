import React from "react";

interface SectionHeadingProps {
  badge?: string;
  tagline?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  theme?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  badge,
  tagline,
  title,
  subtitle,
  align = "left",
  as: Component = "h2",
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center"
      ? "text-center items-center"
      : align === "right"
      ? "text-right items-end"
      : "text-left items-start";

  const rawEyebrow = badge || tagline || "";
  const cleanEyebrow = rawEyebrow.replace(/^0[1-9]\s*\/\/\s*/i, "");

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {/* Unified Gold Eyebrow */}
      {cleanEyebrow && (
        <div className="flex items-center gap-3 mb-3">
          <div className="h-px w-6 bg-[#C5A253]" />
          <span className="text-[length:var(--text-eyebrow)] font-sans font-semibold uppercase tracking-[0.25em] text-[#A48337]">
            {cleanEyebrow}
          </span>
          {align === "center" && <div className="h-px w-6 bg-[#C5A253]" />}
        </div>
      )}

      {/* Unified Serif Section Heading */}
      <Component
        className={`font-serif text-[length:var(--text-h2)] font-normal tracking-tight leading-[1.15] ${
          "text-[#252525]"
        }`}
      >
        {title}
      </Component>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-[length:var(--text-body)] font-sans font-normal leading-relaxed ${
            "text-[#555555]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
