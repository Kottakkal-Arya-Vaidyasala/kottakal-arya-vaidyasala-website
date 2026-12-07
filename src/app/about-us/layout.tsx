import { pageMetadata } from "../metadata";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "../schema";

export const metadata = pageMetadata({
  title: "About Us | Kottakkal Arya Vaidyasala Abu Dhabi",
  description:
    "Kerala Ayurveda and homeopathy in Al Danah, Abu Dhabi. Learn about our heritage, our classical approach and what to expect at your first visit.",
  path: "/about-us",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "About Us", path: "/about-us" }])}
      />
      {children}
    </>
  );
}
