export interface CurriculumTab {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  subjects: string[];
  sidebarTitle: string;
  sidebarItems: string[];
  sidebarCtaLabel: string;
  sidebarCtaHref: string;
}

export interface CampusFacility {
  id: string;
  title: string;
  description: string;
  icon:
    | "blocks"
    | "monitor"
    | "sun"
    | "compass"
    | "flask-conical"
    | "utensils"
    | "trophy";
}

export const NURSERY_PRIMARY_OVERVIEW = {
  eyebrow: "Early & Primary Years",
  title: "A Nurturing Foundation for Lifelong Learning",
  paragraphs: [
    "Our Early Years division applies the Montessori system from cradle and playgroup through Nursery, encouraging sensory exploration, phonics fluency, and purposeful independence in a warm, attentive environment.",
    "As pupils advance through Primary 1–6, broad-based mastery in English, Mathematics, Science, ICT, and civic values prepares every child for admission into Liham High School and top secondary colleges nationwide.",
  ],
  chips: ["Montessori Approach", "Crèche – Basic 6", "Common Entrance Ready"],
  placeholderCaption: "Nursery & Primary Classroom — Photo Placeholder",
} as const;

export const NURSERY_PRIMARY_STAGES: CurriculumTab[] = [
  {
    id: "montessori",
    tabLabel: "Crèche & Nursery (Montessori)",
    badge: "Ages 1 – 5 • Montessori",
    title: "Crèche, Playgroup & Nursery",
    description:
      "Children learn through guided tactile discovery, structured phonics, and warm social routines that build confidence and curiosity. Each classroom balances individual pacing with joyful group activities.",
    subjects: [
      "Phonics & Early Literacy",
      "Hands-On Numeracy",
      "Practical Life Skills",
      "Sensorial Exploration",
      "Creative Arts & Rhymes",
      "Moral & Social Habits",
    ],
    sidebarTitle: "Key Outcomes",
    sidebarItems: [
      "Confident early reading, blending, and number recognition",
      "Fine-motor coordination and neat classroom habits",
      "Polite communication, sharing, and joyful curiosity",
    ],
    sidebarCtaLabel: "Inquire About Placement",
    sidebarCtaHref: "/admissions#apply",
  },
  {
    id: "lower-primary",
    tabLabel: "Lower Primary (Basic 1–3)",
    badge: "Ages 6 – 8 • Basic 1 – 3",
    title: "Lower Primary (Basic 1–3)",
    description:
      "Pupils transition smoothly from Montessori materials to structured reading comprehension, mental arithmetic, and introductory science and computer studies.",
    subjects: [
      "English Grammar & Reading",
      "Core Mathematics",
      "Basic Science & Nature",
      "Computer Studies / ICT",
      "Social & Civic Habits",
      "Creative & Cultural Arts",
    ],
    sidebarTitle: "Key Outcomes",
    sidebarItems: [
      "Fluent reading comprehension and clear handwriting",
      "Strong arithmetic accuracy and problem-solving habits",
      "Growing curiosity in science, technology, and teamwork",
    ],
    sidebarCtaLabel: "Inquire About Placement",
    sidebarCtaHref: "/admissions#apply",
  },
  {
    id: "upper-primary",
    tabLabel: "Upper Primary (Basic 4–6)",
    badge: "Ages 9 – 11 • Basic 4 – 6",
    title: "Upper Primary (Basic 4–6)",
    description:
      "Focused academic consolidation, verbal and quantitative reasoning, and Common Entrance preparation equip pupils for secondary school success.",
    subjects: [
      "Quantitative & Verbal Reasoning",
      "Composition & Literature",
      "Mathematics & Problem Solving",
      "Basic Science & Technology",
      "ICT & Digital Literacy",
      "Civic & Leadership Values",
    ],
    sidebarTitle: "Key Outcomes",
    sidebarItems: [
      "Readiness for National Common Entrance and top colleges",
      "Independent study discipline and analytical writing",
      "Confidence, leadership responsibility, and strong character",
    ],
    sidebarCtaLabel: "Inquire About Placement",
    sidebarCtaHref: "/admissions#apply",
  },
];

export const NURSERY_PRIMARY_FACILITIES: CampusFacility[] = [
  {
    id: "interactive-classrooms",
    title: "Interactive Classrooms",
    description:
      "Bright, structured spaces equipped with Montessori learning materials and visual teaching aids.",
    icon: "blocks",
  },
  {
    id: "computer-room",
    title: "ICT & Computer Room",
    description:
      "Early digital literacy and supervised computer practicals tailored for young learners.",
    icon: "monitor",
  },
  {
    id: "outdoor-playground",
    title: "Safe Outdoor Playground",
    description:
      "Age-appropriate recreation supporting physical coordination, confidence, and teamwork.",
    icon: "sun",
  },
  {
    id: "excursions",
    title: "Co-Curriculars & Excursions",
    description:
      "Cultural days, choreography, inter-house sports, and guided educational field trips.",
    icon: "compass",
  },
];

export const HIGH_SCHOOL_OVERVIEW = {
  eyebrow: "Junior & Senior Secondary",
  title: "Preparing Confident Scholars & Future Leaders",
  paragraphs: [
    "Liham High School delivers a Ministry of Education broad-based curriculum across Junior Secondary (JSS 1–3) and Senior Secondary (SSS 1–3). Admission is merit-based and inclusive without discrimination, welcoming qualified candidates through entrance examination and interview.",
    "Through dedicated laboratory practicals, continuous assessment, and structured exam coaching, students build strong readiness for BECE, WAEC, and NECO examinations alongside university admission.",
  ],
  chips: ["JSS 1 – SSS 3", "BECE • WAEC • NECO", "Merit & Inclusive Entry"],
  placeholderCaption: "High School Science Lab & Classroom — Photo Placeholder",
} as const;

export const HIGH_SCHOOL_TRACKS: CurriculumTab[] = [
  {
    id: "jss",
    tabLabel: "Junior Secondary (JSS 1–3)",
    badge: "Foundation Secondary • BECE",
    title: "Junior Secondary School (JSS 1–3)",
    description:
      "A balanced three-year foundation introducing core sciences, humanities, business fundamentals, and practical vocational skills before Senior Secondary specialization.",
    subjects: [
      "English Language",
      "Mathematics",
      "Basic Science & Technology",
      "Business Studies",
      "Civic & Social Studies",
      "Computer Studies / ICT",
      "Pre-Vocational Studies",
      "Languages & Cultural Arts",
    ],
    sidebarTitle: "Exam Readiness & Support",
    sidebarItems: [
      "Structured BECE preparation & mock testing",
      "Continuous assessment & termly feedback",
      "Weekly laboratory & ICT practical sessions",
      "Academic counselling for SSS track selection",
    ],
    sidebarCtaLabel: "View Admissions Process",
    sidebarCtaHref: "/admissions",
  },
  {
    id: "science",
    tabLabel: "SSS Science",
    badge: "Senior Secondary • WAEC & NECO",
    title: "SSS Science Track",
    description:
      "Designed for aspiring engineers, physicians, technologists, and researchers, combining rigorous quantitative instruction with hands-on Physics, Chemistry, and Biology lab work.",
    subjects: [
      "Physics, Chemistry & Biology",
      "Mathematics & Further Mathematics",
      "English Language & Civic Education",
      "Computer Science / ICT",
      "Technical Drawing & Geography",
      "Agricultural Science",
    ],
    sidebarTitle: "Exam Readiness & Support",
    sidebarItems: [
      "WAEC, NECO & UTME practical laboratory mastery",
      "Small-group STEM mentorship & Olympiad preparation",
      "Regular timed mock exams & detailed script reviews",
    ],
    sidebarCtaLabel: "View Admissions Process",
    sidebarCtaHref: "/admissions",
  },
  {
    id: "arts",
    tabLabel: "SSS Arts",
    badge: "Senior Secondary • WAEC & NECO",
    title: "SSS Arts & Humanities Track",
    description:
      "Cultivates articulate writers, critical thinkers, and future leaders in law, media, diplomacy, and public service.",
    subjects: [
      "Literature in English",
      "Government & History",
      "Christian / Islamic Studies",
      "English Language & Mathematics",
      "Civic Education & Languages",
      "Visual Arts & Economics",
    ],
    sidebarTitle: "Exam Readiness & Support",
    sidebarItems: [
      "Debate, essay writing, and literary analysis coaching",
      "WAEC & NECO humanities exam preparation",
      "Public speaking, leadership, and civic engagement",
    ],
    sidebarCtaLabel: "View Admissions Process",
    sidebarCtaHref: "/admissions",
  },
  {
    id: "commercial",
    tabLabel: "SSS Commercial",
    badge: "Senior Secondary • WAEC & NECO",
    title: "SSS Commercial Track",
    description:
      "Equips students for careers in accounting, finance, economics, entrepreneurship, and business management.",
    subjects: [
      "Financial Accounting",
      "Economics & Commerce",
      "Marketing & Data Processing",
      "Mathematics & English Language",
      "Civic Education & Government",
      "Computer Studies / ICT",
    ],
    sidebarTitle: "Exam Readiness & Support",
    sidebarItems: [
      "Applied bookkeeping and economic case exercises",
      "WAEC, NECO & university commerce preparation",
      "Entrepreneurial project skills & financial literacy",
    ],
    sidebarCtaLabel: "View Admissions Process",
    sidebarCtaHref: "/admissions",
  },
];

export const HIGH_SCHOOL_FACILITIES: CampusFacility[] = [
  {
    id: "science-labs",
    title: "Science Laboratories",
    description:
      "Dedicated Physics, Chemistry, and Biology practical sessions supporting theory mastery.",
    icon: "flask-conical",
  },
  {
    id: "ict-lab",
    title: "ICT & Computer Lab",
    description:
      "Structured computing skills, data processing, and digital project literacy.",
    icon: "monitor",
  },
  {
    id: "catering-studios",
    title: "Catering & Vocational Studios",
    description:
      "Hands-on home economics, catering practicals, and practical everyday life skills.",
    icon: "utensils",
  },
  {
    id: "sports-clubs",
    title: "Sports, Debate & Clubs",
    description:
      "Inter-house athletics, choreography, Red Cross, debate, and educational excursions.",
    icon: "trophy",
  },
];
