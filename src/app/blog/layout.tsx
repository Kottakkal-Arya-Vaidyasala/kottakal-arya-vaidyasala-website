import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Ayurveda & Wellness Blog | Kottakkal Arya Vaidyasala",
  description:
    "Articles on Ayurveda and homeopathy from Kottakkal Arya Vaidyasala, Abu Dhabi: classical therapies, daily habits and natural wellness.",
  path: "/blog",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
