/**
 * Privacy Policy and Terms & Conditions — text supplied by the SEO team (Elevate Labs, 5 Dec 2026).
 * Template text, not legal advice: the clinic should have it reviewed by a UAE legal adviser.
 * Pending from the client: DOH facility licence number (Privacy §1) and confirmation of the
 * "independent clinic / not affiliated with Arya Vaidya Sala, Kottakkal" clause (not published yet).
 */
import type { BlogBlock } from "./blog";

export const LEGAL_LAST_UPDATED = "5 December 2026";

const ENTITY =
  "Kottakkal Arya Vaidyasala Ayurvedic Medical Center L.L.C – S.P.C";
const ADDRESS =
  "Ground Floor, Hamed Center, Electra Street, Al Danah, Abu Dhabi, United Arab Emirates";
const EMAIL = "kottakkalaryavaidyasalaauh@gmail.com";
const PHONE = "+971 54 200 9935";

export const privacyPolicy: BlogBlock[] = [
  {
    type: "p",
    text: `${ENTITY} ("we", "us", "our") operates the website www.kottakkalaryavaidyasala.ae. This policy explains what personal information we collect through the website and our contact channels, how we use it and how we protect it. It applies to the website, our contact form, phone and WhatsApp enquiries, and appointment bookings.`,
  },
  { type: "h2", text: "1. Who we are" },
  {
    type: "p",
    text: `${ENTITY}, ${ADDRESS}. Trade licence no. CN-6377037. Phone / WhatsApp: ${PHONE}. Email: ${EMAIL}.`,
  },
  { type: "h2", text: "2. Information we collect" },
  {
    type: "ul",
    items: [
      {
        label: "Information you give us",
        text: "your name, phone number, email address, the treatment you are interested in, preferred appointment time and any message you send through the contact form, phone, email or WhatsApp.",
      },
      {
        label: "Health and insurance information",
        text: "if you book a consultation or treatment, we may collect information about your health, medical history, medicines and insurance details. We collect this only to provide care and to process insurance claims.",
      },
      {
        label: "Information collected automatically",
        text: 'when you visit the website, we and our analytics providers may collect your device and browser type, pages visited, time spent on pages, approximate location (city level), how you arrived at the site, and clicks on buttons such as "Call" or "WhatsApp". This is collected through cookies and similar technologies (see section 6).',
      },
    ],
  },
  {
    type: "p",
    text: "Please do not send detailed medical information through the website contact form. Share it with our doctor during your consultation.",
  },
  { type: "h2", text: "3. How we use your information" },
  {
    type: "ul",
    items: [
      { text: "To reply to your enquiries and arrange appointments" },
      {
        text: "To provide consultations and treatments and keep medical records, as required for licensed healthcare facilities",
      },
      {
        text: "To check insurance eligibility and submit claims to your insurer",
      },
      { text: "To send appointment confirmations and reminders" },
      {
        text: "To improve our website and understand which pages and services interest visitors",
      },
      {
        text: "To meet our legal and regulatory obligations, including those of the Department of Health – Abu Dhabi",
      },
    ],
  },
  {
    type: "p",
    text: 'We will only send you marketing messages if you have agreed to receive them, and you can opt out at any time by replying "STOP" or contacting us.',
  },
  {
    type: "h2",
    text: "4. Legal basis and confidentiality of health information",
  },
  {
    type: "p",
    text: "We handle personal information in line with UAE law, including Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data and, for health information, Federal Law No. 2 of 2019 on the Use of Information and Communications Technology in Health Fields, together with the applicable policies of the Department of Health – Abu Dhabi. Health information is kept confidential and is shared only where the law allows or where you have agreed.",
  },
  { type: "h2", text: "5. Who we share information with" },
  {
    type: "p",
    text: "We do not sell your personal information. We share it only with:",
  },
  {
    type: "ul",
    items: [
      {
        text: "Your insurance company or third-party administrator, to verify cover and process claims",
      },
      { text: "Government and health authorities, where the law requires" },
      {
        text: "Service providers who help us run the website and our communications, such as website hosting, Google Analytics, Google Tag Manager and WhatsApp (Meta). They may process limited information on our behalf, such as website usage data or the messages you send us",
      },
    ],
  },
  {
    type: "p",
    text: "Some of these providers may store data outside the UAE. Health information is stored and processed in line with UAE requirements on health data.",
  },
  { type: "h2", text: "6. Cookies and analytics" },
  {
    type: "p",
    text: "Our website uses cookies and similar technologies, including Google Analytics through Google Tag Manager, to understand how visitors use the site, for example which pages are viewed and how often the booking buttons are used. These tools do not tell us your name. You can block or delete cookies in your browser settings. The website will still work, but we will not be able to measure your visit.",
  },
  { type: "h2", text: "7. How long we keep information" },
  {
    type: "ul",
    items: [
      {
        label: "Enquiries that do not lead to an appointment",
        text: "up to 12 months",
      },
      {
        label: "Medical and treatment records",
        text: "for the period required by UAE and Department of Health – Abu Dhabi regulations",
      },
      {
        label: "Website analytics data",
        text: "up to 14 months, in line with our Google Analytics settings",
      },
    ],
  },
  { type: "h2", text: "8. How we protect information" },
  {
    type: "p",
    text: "We use reasonable technical and organisational measures to protect personal information, including restricted staff access, secure systems and confidentiality obligations for all staff. No method of transmission over the internet is completely secure, so please avoid sending sensitive medical details through the website or social media.",
  },
  { type: "h2", text: "9. Your rights" },
  { type: "p", text: "Subject to UAE law, you may ask us to:" },
  {
    type: "ul",
    items: [
      { text: "give you a copy of the personal information we hold about you" },
      { text: "correct information that is wrong or incomplete" },
      {
        text: "delete information we no longer need, unless we must keep it by law (for example, medical records)",
      },
      { text: "stop using your information for marketing" },
    ],
  },
  {
    type: "p",
    text: "To make a request, contact us using the details in section 1. We may need to confirm your identity first.",
  },
  { type: "h2", text: "10. Children" },
  {
    type: "p",
    text: "The website is not intended for children. Appointments for patients under 18 must be made by a parent or legal guardian.",
  },
  { type: "h2", text: "11. Links to other websites" },
  {
    type: "p",
    text: "Our website links to other sites, such as Google Maps, Instagram, Facebook, YouTube and WhatsApp. Their own privacy policies apply when you use them.",
  },
  { type: "h2", text: "12. Changes to this policy" },
  {
    type: "p",
    text: 'We may update this policy from time to time. The "Last updated" date at the top shows when it was last changed.',
  },
  { type: "h2", text: "13. Contact us" },
  {
    type: "p",
    text: `For any questions about this policy or your personal information, contact us at ${EMAIL} or ${PHONE}, or visit us at Ground Floor, Hamed Center, Electra Street, Al Danah, Abu Dhabi.`,
  },
];

export const termsAndConditions: BlogBlock[] = [
  {
    type: "p",
    text: `These terms apply to your use of www.kottakkalaryavaidyasala.ae (the "website"), operated by ${ENTITY}, Ground Floor, Hamed Center, Electra Street, Al Danah, Abu Dhabi, UAE (trade licence no. CN-6377037). By using the website, you agree to these terms.`,
  },
  { type: "h2", text: "1. Medical information disclaimer" },
  {
    type: "p",
    text: "The content on this website, including treatment descriptions and blog articles, is for general information only. It is not medical advice and does not replace a consultation with a qualified healthcare professional. Do not stop or change any prescribed treatment without speaking to your doctor. Treatment results vary from person to person, and no particular outcome is guaranteed.",
  },
  {
    type: "p",
    text: "In a medical emergency, call 998 or go to the nearest hospital emergency department.",
  },
  { type: "h2", text: "2. Consultations and treatments" },
  {
    type: "ul",
    items: [
      {
        text: "All treatments are provided after a consultation with our doctor, who decides whether a therapy is suitable for you.",
      },
      {
        text: "Please tell our doctor about any medical conditions, pregnancy, allergies and medicines before treatment.",
      },
      {
        text: "Treatment durations and descriptions on the website are a guide and may change.",
      },
    ],
  },
  { type: "h2", text: "3. Appointments, cancellations and late arrival" },
  {
    type: "ul",
    items: [
      {
        text: "Appointments can be booked by phone, WhatsApp or the contact form and are confirmed only when we reply.",
      },
      {
        text: "Please give at least 24 hours' notice to cancel or reschedule.",
      },
      {
        text: "If you arrive late, your session may be shortened so that the next patient is not delayed.",
      },
    ],
  },
  { type: "h2", text: "4. Prices, packages and payment" },
  {
    type: "ul",
    items: [
      {
        text: "Prices shown on the website or given to you are in UAE dirhams (AED) and may change. The price confirmed at booking applies.",
      },
      {
        text: "Payment is due at the time of treatment unless agreed otherwise.",
      },
    ],
  },
  { type: "h2", text: "5. Insurance" },
  {
    type: "p",
    text: "We work with a number of insurance networks. Cover depends on your insurer and policy and must be confirmed before treatment. Any amount not covered by your insurer, including co-payments and deductibles, is payable by you.",
  },
  { type: "h2", text: "6. Use of the website" },
  {
    type: "p",
    text: "You agree not to misuse the website, including by trying to gain unauthorised access, introducing harmful code or copying content for commercial use. We may suspend access to the website at any time for maintenance or other reasons.",
  },
  { type: "h2", text: "7. Intellectual property" },
  {
    type: "p",
    text: `The text, images, logo and design of the website belong to ${ENTITY} or are used with permission. You may view and share pages for personal, non-commercial use, but you may not copy or reuse content without our written permission.`,
  },
  { type: "h2", text: "8. Reviews and testimonials" },
  {
    type: "p",
    text: "Reviews and testimonials shown on the website reflect the personal experiences of individual patients. They are not medical advice, and other patients' results may differ.",
  },
  { type: "h2", text: "9. Links to other websites" },
  {
    type: "p",
    text: "The website links to third-party services such as Google Maps, WhatsApp, Instagram, Facebook and YouTube. We are not responsible for their content or how they handle your information.",
  },
  // "Independent clinic" clause held until the client confirms it.
  { type: "h2", text: "10. Limitation of liability" },
  {
    type: "p",
    text: "We take care to keep the website accurate and up to date, but we do not guarantee that all information is complete or current. To the extent permitted by UAE law, we are not liable for any loss arising from use of the website or reliance on its content. Nothing in these terms limits any rights you have under UAE consumer protection law.",
  },
  { type: "h2", text: "11. Privacy" },
  {
    type: "p",
    text: "Our Privacy Policy explains how we collect and use personal information.",
  },
  {
    type: "links",
    links: [{ label: "Read our Privacy Policy →", href: "/privacy-policy" }],
  },
  { type: "h2", text: "12. Governing law" },
  {
    type: "p",
    text: "These terms are governed by the laws of the Emirate of Abu Dhabi and the federal laws of the United Arab Emirates. The courts of Abu Dhabi have jurisdiction over any dispute.",
  },
  { type: "h2", text: "13. Changes to these terms" },
  {
    type: "p",
    text: 'We may update these terms from time to time. The "Last updated" date shows when they were last changed.',
  },
  { type: "h2", text: "14. Contact us" },
  {
    type: "p",
    text: `${EMAIL} · ${PHONE} · Ground Floor, Hamed Center, Electra Street, Al Danah, Abu Dhabi`,
  },
];
