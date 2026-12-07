import { pageMetadata } from "../metadata";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "../schema";

export const metadata = pageMetadata({
  title: "Homeopathy Clinic in Abu Dhabi | Kottakkal AVS",
  description:
    "Homeopathic consultations for skin, allergy, hair fall and digestive concerns at Kottakkal Arya Vaidyasala, Al Danah, Abu Dhabi. Book a visit.",
  path: "/homeopathy",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Homeopathy", path: "/homeopathy" }])}
      />
      {children}
    </>
  );
}
