import { pageMetadata } from "../metadata";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "../schema";

export const metadata = pageMetadata({
  title: "Ayurvedic Treatments in Abu Dhabi | Kottakkal AVS",
  description:
    "Classical Kerala treatments in Abu Dhabi: Shirodhara, Abhyangam, Pizhichil, Kizhi, Nasyam and more, with durations. Book a consultation today.",
  path: "/our-treatments",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Our Treatments", path: "/our-treatments" },
        ])}
      />
      {children}
    </>
  );
}
