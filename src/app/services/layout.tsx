import { pageMetadata } from "../metadata";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "../schema";

export const metadata = pageMetadata({
  title: "Ayurvedic Services in Abu Dhabi | Kottakkal AVS",
  description:
    "Ayurvedic therapies, herbal beauty care and wellness packages at Kottakkal Arya Vaidyasala, Al Danah, Abu Dhabi. See durations and book online.",
  path: "/services",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Services", path: "/services" }])}
      />
      {children}
    </>
  );
}
