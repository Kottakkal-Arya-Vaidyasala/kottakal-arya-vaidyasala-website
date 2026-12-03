import React from "react";

/**
 * SeoH1 — the page's single keyword-led H1 (agreed with the SEO team).
 * Shown as a small gold eyebrow line above the decorative hero title,
 * so the visual design stays the same while each page has a descriptive H1.
 */
export default function SeoH1({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h1
      style={{ textShadow: "0px 2px 8px rgba(0, 0, 0, 0.9)" }}
      className={`text-brand-gold mb-3 text-center text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-xs md:text-sm ${className}`}
    >
      {children}
    </h1>
  );
}
