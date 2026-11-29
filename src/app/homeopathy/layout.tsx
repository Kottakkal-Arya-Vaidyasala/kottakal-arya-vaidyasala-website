import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Homeopathy Clinic in Abu Dhabi | Kottakkal AVS",
  description:
    "Homeopathic consultations for skin, allergy, hair fall and digestive concerns at Kottakkal Arya Vaidyasala, Al Danah, Abu Dhabi. Book a visit.",
  path: "/homeopathy",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
