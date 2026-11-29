import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Ayurvedic Treatments in Abu Dhabi | Kottakkal AVS",
  description:
    "Classical Kerala treatments in Abu Dhabi: Shirodhara, Abhyangam, Pizhichil, Kizhi, Nasyam and more, with durations. Book a consultation today.",
  path: "/our-treatments",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
