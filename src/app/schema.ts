/**
 * ═══════════════════════════════════════════════════
 * Structured data (JSON-LD) — from the SEO team's schema snippets (Dec 2026)
 * Test pages at https://search.google.com/test/rich-results after deploying.
 * ═══════════════════════════════════════════════════
 */
import type { BlogPost } from "@/data/blog";

export const SITE_URL = "https://www.kottakkalaryavaidyasala.ae";
const CLINIC_ID = `${SITE_URL}/#clinic`;
const CLINIC_NAME = "Kottakkal Arya Vaidyasala Ayurvedic Medical Center";

/** 1. Homepage only: MedicalClinic */
export const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": CLINIC_ID,
  name: CLINIC_NAME,
  alternateName: "Kottakkal Arya Vaidyasala Abu Dhabi",
  description:
    "Ayurvedic medical centre in Al Danah, Abu Dhabi offering Ayurvedic consultations and classical Kerala therapies including Abhyangam, Shirodhara, Pizhichil, Kizhi, Kati Vasti and Nasyam, plus homeopathic consultations.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og.image.webp`,
  telephone: "+971542009935",
  priceRange: "AED",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Ground Floor, Hamed Center, Electra Street, Al Danah Zone 1",
    addressLocality: "Abu Dhabi",
    addressRegion: "Abu Dhabi",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", latitude: 24.4697, longitude: 54.3698 },
  hasMap: "https://www.google.com/maps?cid=7116378698203169288",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "23:30",
    },
  ],
  knowsAbout: [
    "Ayurveda",
    "Panchakarma",
    "Shirodhara",
    "Abhyangam",
    "Pizhichil",
    "Njavara Kizhi",
    "Kati Vasti",
    "Nasyam",
    "Homeopathy",
  ],
  // TODO: add the clinic's Facebook PAGE URL here once the client sends it
  // (the site's current Facebook link is a share link, not the page address).
  sameAs: [
    "https://www.instagram.com/kottakkalaryavaidyasala.ae/",
    "https://www.youtube.com/@KottakkalAryaVaidyasala-auh",
  ],
};

/** 3. Every page except the homepage: BreadcrumbList */
export function breadcrumbSchema(
  items: { name: string; path: string }[]
): object {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** "June 05, 2026" -> "2026-06-05" */
function isoDate(date: string): string {
  return new Date(`${date} UTC`).toISOString().slice(0, 10);
}

/** 2. Every blog post: BlogPosting */
export function blogPostingSchema(post: BlogPost): object {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: url,
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.imagePath}`,
    datePublished: isoDate(post.date),
    dateModified: isoDate(post.date),
    // Switch to a Person (doctor's name + qualification) once the client approves a named author.
    author: { "@type": "Organization", name: post.author, url: SITE_URL },
    publisher: {
      "@type": "MedicalClinic",
      "@id": CLINIC_ID,
      name: CLINIC_NAME,
      logo: `${SITE_URL}/favicon.png`,
    },
  };
}

/** 4. Pages with visible FAQs: FAQPage (text must match the page exactly) */
export function faqPageSchema(
  items: { question: string; answer: string }[]
): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
