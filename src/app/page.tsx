import Hero from "@/sections/Hero";
import TreatmentsMarquee from "@/sections/TreatmentsMarquee";
import WhyChooseUs from "@/sections/WhyChooseUs";
import MissionVision from "@/sections/MissionVision";
import InsuranceMarquee from "@/sections/InsuranceMarquee";
import FeaturedTreatments from "@/sections/FeaturedTreatments";
import TestimonialsPreview from "@/sections/TestimonialsPreview";
import ContactCTA from "@/sections/ContactCTA";
import { pageMetadata } from "./metadata";
import JsonLd from "@/components/common/JsonLd";
import { clinicSchema } from "./schema";

export const metadata = pageMetadata({
  title: "Kottakkal Ayurveda Abu Dhabi | Arya Vaidyasala, Al Danah",
  description:
    "Kottakkal Arya Vaidyasala: Kerala Ayurveda & homeopathy on Electra Street, Al Danah, Abu Dhabi. Insurance accepted. Book on WhatsApp.",
  path: "/",
});

/**
 * ═══════════════════════════════════════════════════
 * Kottakkal Arya Vaidyasala — Homepage
 * ═══════════════════════════════════════════════════
 * Premium luxury Ayurvedic Medical Center homepage.
 * 11 sections, each with a unique editorial layout.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={clinicSchema} />
      {/* 1. Cinematic Hero — Full viewport with editorial typography */}
      <Hero />

      {/* 2. Treatments Marquee — Infinite scrolling list with Sparkles */}
      <TreatmentsMarquee />

      {/* 5. Featured Treatments — Magazine editorial alternating rows */}
      <FeaturedTreatments />

      {/* 3. Why Choose Us — Asymmetric editorial layout */}
      <WhyChooseUs />

      {/* 4. Mission and Vision */}
      <MissionVision />

      {/* 5. Insurance Marquee */}
      <InsuranceMarquee />

      {/* 7. Testimonials — Overlapping editorial cards */}
      <TestimonialsPreview />

      {/* 9. Contact Call to Action */}
      <ContactCTA />
    </>
  );
}
