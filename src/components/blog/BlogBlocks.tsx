import React from "react";
import Link from "next/link";
import type { BlogBlock } from "@/data/blog";

/** Internal links use next/link; tel:, https: and other external links use <a>. */
function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/**
 * Renders a structured blog article (headings, paragraphs, lists, FAQ, links).
 * Posts without `blocks` keep using the legacy plain-text renderer.
 */
export default function BlogBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                className="font-heading text-brand-dark pt-6 text-2xl leading-snug font-bold md:text-3xl"
              >
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} className="leading-relaxed">
                {block.text}
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-3 pl-6">
                {block.items.map((item, j) => (
                  <li key={j} className="leading-relaxed">
                    {item.label && (
                      <strong className="text-brand-dark">
                        {item.label}:{" "}
                      </strong>
                    )}
                    {item.text}
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-3 pl-6">
                {block.items.map((item, j) => (
                  <li key={j} className="leading-relaxed">
                    {item.label && (
                      <strong className="text-brand-dark">
                        {item.label}:{" "}
                      </strong>
                    )}
                    {item.text}
                  </li>
                ))}
              </ol>
            );
          case "faq":
            return (
              <div key={i} className="space-y-5">
                {block.items.map((item, j) => (
                  <div key={j}>
                    <h3 className="text-brand-dark mb-1 text-lg font-bold">
                      {item.q}
                    </h3>
                    <p className="leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            );
          case "reviews":
            return (
              <div key={i} className="grid gap-4 sm:grid-cols-2">
                {block.items.map((r, j) => (
                  <figure
                    key={j}
                    className="border-brand-primary/10 rounded-2xl border bg-white p-5 shadow-sm"
                  >
                    <p
                      className="text-brand-gold mb-2 text-sm"
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </p>
                    <blockquote className="mb-3 leading-relaxed italic">
                      “{r.text}”
                    </blockquote>
                    <figcaption className="text-brand-dark text-sm font-bold">
                      {r.name}, Google review
                    </figcaption>
                  </figure>
                ))}
              </div>
            );
          case "links":
            return (
              <div key={i} className="flex flex-wrap gap-3">
                {block.links.map((link, j) => (
                  <SmartLink
                    key={j}
                    href={link.href}
                    className={
                      link.primary
                        ? "bg-brand-primary rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        : "border-brand-primary text-brand-primary hover:bg-brand-primary/10 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors"
                    }
                  >
                    {link.label}
                  </SmartLink>
                ))}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
