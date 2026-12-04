/**
 * ═══════════════════════════════════════════════════
 * Blog Data — Insights on Ayurveda & Wellness
 * ═══════════════════════════════════════════════════
 */

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  imagePath: string;
  readTime: string;
  /** Structured article body. When present it is rendered instead of `content`. */
  blocks?: BlogBlock[];
}

export type BlogListItem = { label?: string; text: string };

export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: BlogListItem[] }
  | { type: "ol"; items: BlogListItem[] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "reviews"; items: { name: string; text: string }[] }
  | {
      type: "links";
      links: { label: string; href: string; primary?: boolean }[];
    };

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "ayurvedic-treatment-abu-dhabi",
    title: "Ayurvedic Treatment in Abu Dhabi: What to Expect",
    excerpt:
      "Classical Kerala Ayurveda in Al Danah, Abu Dhabi: our therapies, the concerns we treat, insurance, and what to expect at your first visit.",
    content:
      "Kottakkal Arya Vaidyasala Ayurvedic Medical Center offers classical Kerala Ayurveda in the heart of Abu Dhabi.",
    date: "December 04, 2026",
    author: "Kottakkal Arya Vaidyasala Team",
    category: "Treatments",
    imagePath: "/images/blog/herbal-oil.webp",
    readTime: "6 min read",
    blocks: [
      {
        type: "p",
        text: "Kottakkal Arya Vaidyasala Ayurvedic Medical Center offers classical Kerala Ayurveda in the heart of Abu Dhabi. Every treatment starts with a consultation with our Ayurvedic doctor, who looks at your health history, lifestyle and body type (Prakriti) before recommending a personalised plan of therapies, herbal medicines and diet and lifestyle advice.",
      },
      {
        type: "links",
        links: [
          { label: "Book a Consultation", href: "/contact-us", primary: true },
          { label: "WhatsApp Us", href: "https://wa.me/971542009935" },
          { label: "Call +971 54 200 9935", href: "tel:+971542009935" },
        ],
      },
      { type: "h2", text: "Our Ayurvedic Treatments in Abu Dhabi" },
      {
        type: "p",
        text: "We offer more than 25 classical Kerala therapies, each carried out by trained therapists using traditional methods and herbal oils.",
      },
      {
        type: "ul",
        items: [
          {
            label: "Shirodhara",
            text: "a steady stream of warm herbal oil over the forehead, used to calm the mind and support restful sleep. 45–60 minutes.",
          },
          {
            label: "Abhyangam",
            text: "a full-body Ayurvedic oil massage that relaxes muscles and supports circulation. 60–90 minutes.",
          },
          {
            label: "Kizhi therapies",
            text: "warm herbal pouches (Njavara, Ela and Podi Kizhi) applied to the body, often recommended for stiffness and joint discomfort. 45–90 minutes.",
          },
          {
            label: "Kati, Janu and Greeva Vasti",
            text: "warm medicated oil held over the lower back, knee or neck.",
          },
          {
            label: "Pizhichil",
            text: "warm oil poured over the body with gentle massage. 60–90 minutes.",
          },
          {
            label: "Nasyam",
            text: "herbal nasal therapy traditionally used for the head and sinuses. 30–45 minutes.",
          },
        ],
      },
      {
        type: "links",
        links: [{ label: "View all treatments →", href: "/our-treatments" }],
      },
      { type: "h2", text: "Ayurvedic Care for Common Concerns" },
      {
        type: "p",
        text: "Our doctors design treatment plans around what you need help with:",
      },
      {
        type: "ul",
        items: [
          { text: "Back pain and lower-back stiffness" },
          { text: "Knee and joint pain" },
          { text: "Neck and shoulder tension" },
          { text: "Stress and sleep problems" },
          { text: "Weight management and detox" },
          { text: "Skin and hair concerns" },
        ],
      },
      {
        type: "p",
        text: "Ayurveda can be used alongside your regular medical care. For serious or sudden symptoms, always see your doctor first.",
      },
      { type: "h2", text: "Why Patients Choose Us" },
      {
        type: "ul",
        items: [
          {
            label: "Consultation first",
            text: "every plan starts with a doctor's assessment.",
          },
          {
            label: "Classical Kerala methods",
            text: "traditional therapies and herbal preparations.",
          },
          {
            label: "Trained therapists",
            text: "patients regularly mention our therapists by name in their reviews.",
          },
          {
            label: "Insurance accepted",
            text: "we work with 15 insurance networks.",
          },
          {
            label: "Convenient location",
            text: "Electra Street, Al Danah, Abu Dhabi, open daily 8:00 AM – 11:30 PM.",
          },
          { label: "Rated 4.8 on Google", text: "by our patients." },
        ],
      },
      { type: "h2", text: "What Our Patients Say" },
      {
        type: "reviews",
        items: [
          {
            name: "Vijin",
            text: "I had a very positive experience at Kottakkal Arya Vaidyasala Ayurvedic Medical Center. Dr. Sameera was very professional, friendly, and attentive. She explained everything clearly and made me feel comfortable throughout the consultation.",
          },
          {
            name: "Marta",
            text: "An excellent holistic massage centre! Dr. Sameera was very welcoming, kind, and professional, and my therapist, Akhila, was absolutely wonderful and highly professional. The whole experience was fantastic.",
          },
          {
            name: "Athul",
            text: "I had a great experience with Aravind, who is an excellent therapist. He is professional, friendly, patient, and attentive. His approach is very caring, and he makes sure clients feel comfortable and understood. Highly recommended!",
          },
          {
            name: "Nasrin",
            text: "The staff here are extremely polite, attentive, and professional. They made the entire experience comfortable and truly care about their patients. Wonderful service from start to finish!",
          },
        ],
      },
      {
        type: "links",
        links: [
          {
            label: "Read all reviews on Google →",
            href: "https://www.google.com/maps?cid=7116378698203169288",
          },
        ],
      },
      { type: "h2", text: "Your First Visit" },
      {
        type: "ol",
        items: [
          { label: "Book", text: "by phone, WhatsApp or the online form." },
          {
            label: "Consultation",
            text: "the doctor reviews your health and goals.",
          },
          {
            label: "Your plan",
            text: "recommended therapies, number of sessions, and any herbal medicines or diet advice.",
          },
          {
            label: "Treatment",
            text: "sessions with our therapists, with progress reviewed along the way.",
          },
        ],
      },
      { type: "h2", text: "Frequently Asked Questions" },
      {
        type: "faq",
        items: [
          {
            q: "Do I need a consultation before treatment?",
            a: "Yes. Our doctor assesses you first so the therapies suit your health and body type.",
          },
          {
            q: "Is Ayurvedic treatment covered by insurance in Abu Dhabi?",
            a: "Many plans cover consultations and some treatments. Coverage depends on your insurer and policy, so share your insurance card when booking and we will check it for you.",
          },
          {
            q: "How many sessions will I need?",
            a: "It depends on your concern. Relaxation therapies can be single sessions, while programmes for pain or detox often run 7–14 days. Your doctor will advise.",
          },
          {
            q: "Is Ayurveda safe alongside other medicines?",
            a: "Tell our doctor about any medicines you take. Ayurveda is often used together with conventional care, and we will advise you if anything needs to be adjusted with your regular doctor.",
          },
          {
            q: "Where are you located?",
            a: "Ground Floor, Hamed Center, Electra Street, Al Danah, Abu Dhabi.",
          },
        ],
      },
      { type: "h2", text: "Visit Kottakkal Arya Vaidyasala in Al Danah" },
      {
        type: "p",
        text: "Ground Floor, Hamed Center, Electra Street, Al Danah, Abu Dhabi. Phone / WhatsApp: +971 54 200 9935. Open daily: 8:00 AM – 11:30 PM.",
      },
      {
        type: "links",
        links: [
          {
            label: "Get directions & contact",
            href: "/contact-us",
            primary: true,
          },
          { label: "WhatsApp Us", href: "https://wa.me/971542009935" },
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "shirodhara-stress-relief",
    title: "Why Shirodhara is the Ultimate Stress Relief Therapy",
    excerpt:
      "In our fast-paced modern world, the ancient therapy of Shirodhara offers unparalleled relaxation for the nervous system.",
    content:
      "Shirodhara, from the Sanskrit words 'Shiro' (head) and 'Dhara' (flow), involves the gentle, continuous pouring of warm medicated oil over the forehead (the 'third eye'). This rhythmic process induces a state of profound mental calmness, akin to deep meditation. It works by regulating the nervous system, reducing cortisol levels, and pacifying the Vata dosha, making it highly effective for chronic stress, insomnia, and anxiety disorders.",
    date: "June 05, 2026",
    author: "Kottakkal Arya Vaidyasala Team",
    category: "Treatments",
    imagePath: "/images/blog/shirodhara-stress.webp",
    readTime: "4 min read",
  },
  {
    id: "3",
    slug: "ayurvedic-digestion-habits",
    title: "7 Ayurvedic Habits for a Healthy Digestive System",
    excerpt:
      "Ayurveda considers digestion (Agni) the cornerstone of health. Learn simple, daily habits to optimize your digestion and boost immunity.",
    content:
      "According to Ayurveda, a strong digestive fire (Agni) is essential for health, while a weak Agni leads to the accumulation of toxins (Ama). Simple habits can profoundly impact your digestion: 1. Drink warm water upon waking. 2. Eat your largest meal at noon when the sun (and Pitta) is highest. 3. Avoid ice-cold drinks during meals. 4. Incorporate digestive spices like ginger, cumin, and fennel. 5. Eat only when genuinely hungry. 6. Leave a quarter of your stomach empty after meals. 7. Take a short walk after eating.",
    date: "May 28, 2026",
    author: "Kottakkal Arya Vaidyasala Team",
    category: "Lifestyle",
    imagePath: "/images/blog/ayurvedic-digestion.webp",
    readTime: "6 min read",
  },
  {
    id: "4",
    slug: "homeopathy-healing",
    title: "The Ultimate Guide to Homeopathic Healing",
    excerpt:
      "Restore your natural state of health and balance with profound, holistic Homeopathic therapies.",
    content:
      "Homeopathy is a gentle yet potent healing system. It is designed to safely and effectively clear imbalances from the deep tissues of the body. The process begins with a careful evaluation, tailored to individual constitutional needs. Regular Homeopathic treatment not only prevents disease but actively boosts immunity, restores vitality, and brings unparalleled mental clarity.",
    date: "February 22, 2024",
    author: "Kottakkal Arya Vaidyasala Team",
    category: "Treatments",
    imagePath: "/images/homeopathy/homeopathy.webp",
    readTime: "8 min read",
  },
];
