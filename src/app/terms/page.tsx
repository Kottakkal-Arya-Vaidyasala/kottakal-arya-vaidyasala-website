import LegalPage from "@/components/legal/LegalPage";
import { termsAndConditions, LEGAL_LAST_UPDATED } from "@/data/legal";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Kottakkal Arya Vaidyasala Abu Dhabi",
  description:
    "Terms for using the Kottakkal Arya Vaidyasala website: medical disclaimer, appointments and cancellations, payment, insurance and governing law.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      lastUpdated={LEGAL_LAST_UPDATED}
      blocks={termsAndConditions}
    />
  );
}
