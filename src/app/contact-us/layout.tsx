import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Contact & Directions | Kottakkal Arya Vaidyasala Abu Dhabi",
  description:
    "Hamed Centre, Electra Street, Al Danah, Abu Dhabi. Call +971 54 200 9935 or WhatsApp us to book your Ayurveda or homeopathy appointment.",
  path: "/contact-us",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
