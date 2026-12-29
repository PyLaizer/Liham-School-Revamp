export interface HighlightStat {
  id: string;
  sublabel: string;
  icon: "award" | "graduation-cap" | "users" | "shield-check";
  accent: "red" | "gold" | "sky";
  numericTarget?: number;
  suffix?: string;
  staticValue?: string;
}

export interface SchoolDivision {
  id: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  placeholderLabel: string;
  icon: "book-open" | "graduation-cap";
  surfaceVariant: "gold" | "sky";
}

export interface AdvantagePillar {
  id: string;
  title: string;
  description: string;
  icon: "book-open-check" | "compass" | "flask-conical" | "handshake";
  accent: "red" | "gold" | "sky";
}

export interface GalleryPreviewItem {
  id: string;
  title: string;
  icon: "microscope" | "flag" | "trophy" | "monitor" | "utensils" | "bus";
  tone: "sky" | "red-solid" | "gold-card" | "white-sky" | "gold-soft" | "red-gradient";
}

export const HERO_CONTENT = {
  eyebrow: "Est. January 11, 1988 • Yaba, Lagos",
  titlePrefix: "Academic Excellence & Moral Foundation ",
  titleHighlight: "Since 1988",
  subtitle:
    "Raising confident, well-rounded learners from Nursery and Primary through High School with sound character, integrity, and purposeful leadership.",
  placeholderEyebrow: "Campus Hero Photo Placeholder • 16:10",
  placeholderCaption: "Liham Schools Campus & Students, Yaba, Lagos",
} as const;

export const HIGHLIGHT_STATS: HighlightStat[] = [
  {
    id: "heritage",
    numericTarget: 38,
    suffix: "+ Years",
    sublabel: "Heritage of Excellence (Since 1988)",
    icon: "award",
    accent: "red",
  },
  {
    id: "journey",
    staticValue: "Crèche – SSS 3",
    sublabel: "Complete Academic Journey",
    icon: "graduation-cap",
    accent: "gold",
  },
  {
    id: "coed",
    staticValue: "Co-Educational",
    sublabel: "Inclusive Learning Community",
    icon: "users",
    accent: "sky",
  },
  {
    id: "educators",
    numericTarget: 100,
    suffix: "% Dedicated",
    sublabel: "Qualified & Caring Educators",
    icon: "shield-check",
    accent: "red",
  },
];

export const SCHOOL_DIVISIONS: SchoolDivision[] = [
  {
    id: "nursery-primary",
    badge: "Montessori & Primary",
    title: "Nursery & Primary School",
    description:
      "Nurturing foundational literacy, numeracy, hands-on Montessori discovery, and early computer skills in a warm, attentive classroom setting.",
    href: "/academics/nursery-primary",
    ctaLabel: "Explore Nursery & Primary",
    placeholderLabel: "Nursery & Primary Campus Photo",
    icon: "book-open",
    surfaceVariant: "gold",
  },
  {
    id: "high-school",
    badge: "JSS 1 – SSS 3",
    title: "Liham High School",
    description:
      "Ministry of Education broad-based curriculum across Science, Arts, and Commercial tracks, building strong BECE, WAEC, and NECO readiness.",
    href: "/academics/high-school",
    ctaLabel: "Explore High School",
    placeholderLabel: "High School Science & Classroom Photo",
    icon: "graduation-cap",
    surfaceVariant: "sky",
  },
];

export const PROPRIETRESS_CONTENT = {
  eyebrow: "From the Proprietress",
  title: "A Legacy Built on Purpose, Discipline & Care",
  quote:
    "When we opened our doors on January 11, 1988 with sixteen eager pupils, our promise was simple: every child deserves rigorous instruction anchored in love and integrity.",
  body: "Trained in the United Kingdom and dedicated to education since 1973, Mrs. Tokunbo Johnson founded Liham Schools to give families in Yaba and across Lagos a trustworthy academic home. Nearly four decades on, generations of alumni continue to reflect that founding commitment.",
  name: "Mrs. Tokunbo Johnson",
  role: "Founder & Proprietress, Liham Schools",
  portraitPlaceholder: "Mrs. Tokunbo Johnson — Portrait Placeholder",
} as const;

export const ADVANTAGE_PILLARS: AdvantagePillar[] = [
  {
    id: "independence",
    title: "Academic Independence",
    description:
      "Students learn to think critically, organize their study habits, and tackle assessments independently.",
    icon: "book-open-check",
    accent: "red",
  },
  {
    id: "character",
    title: "Sound Moral Character",
    description:
      "Respect, honesty, and civic responsibility are woven into daily assemblies, mentorship, and campus life.",
    icon: "compass",
    accent: "gold",
  },
  {
    id: "practical-theory",
    title: "Practical & Theory Balance",
    description:
      "Dedicated science laboratories, ICT rooms, and vocational studios turn classroom theory into real capability.",
    icon: "flask-conical",
    accent: "sky",
  },
  {
    id: "partnership",
    title: "Strong Parent Partnership",
    description:
      "Open communication, termly reviews, and accessible school leadership keep parents closely involved.",
    icon: "handshake",
    accent: "red",
  },
];

export const GALLERY_PREVIEW_ITEMS: GalleryPreviewItem[] = [
  {
    id: "science-lab",
    title: "Science Lab Practicals",
    icon: "microscope",
    tone: "sky",
  },
  {
    id: "cultural-day",
    title: "Cultural & Independence Day",
    icon: "flag",
    tone: "red-solid",
  },
  {
    id: "inter-house-sports",
    title: "Inter-House Sports",
    icon: "trophy",
    tone: "gold-card",
  },
  {
    id: "computer-room",
    title: "Computer Room",
    icon: "monitor",
    tone: "white-sky",
  },
  {
    id: "catering-practicals",
    title: "Catering Practicals",
    icon: "utensils",
    tone: "gold-soft",
  },
  {
    id: "school-excursions",
    title: "School Excursions",
    icon: "bus",
    tone: "red-gradient",
  },
];
