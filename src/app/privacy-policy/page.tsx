import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy, LEGAL_LAST_UPDATED } from "@/data/legal";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy | Kottakkal Arya Vaidyasala Abu Dhabi",
  description:
    "How Kottakkal Arya Vaidyasala Ayurvedic Medical Center in Al Danah, Abu Dhabi collects, uses and protects your personal and health information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      lastUpdated={LEGAL_LAST_UPDATED}
      blocks={privacyPolicy}
    />
  );
}
