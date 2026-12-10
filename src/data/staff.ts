export type StaffCategory =
  | "all"
  | "leadership"
  | "nursery-primary"
  | "high-school-stem";

export interface StaffHighlight {
  id: string;
  title: string;
  description: string;
  icon: "award" | "book-open-check" | "users" | "handshake";
}

export interface FacultyProfile {
  id: string;
  name: string;
  role: string;
  department: string;
  category: Exclude<StaffCategory, "all">;
  summary: string;
  focusAreas: string[];
  surfaceVariant: "navy" | "warm";
}

export interface GrowthPillar {
  id: string;
  title: string;
  description: string;
  icon: "graduation-cap" | "heart-handshake" | "message-square";
}

export const STAFF_FILTER_TABS: { id: StaffCategory; label: string }[] = [
  { id: "all", label: "All Faculty" },
  { id: "leadership", label: "Leadership" },
  { id: "nursery-primary", label: "Nursery & Primary" },
  { id: "high-school-stem", label: "High School & STEM" },
];

export const STAFF_PHILOSOPHY = {
  eyebrow: "Our Educators",
  title: "Committed to Excellence in Every Classroom",
  paragraphs: [
    "At Liham Schools, our teaching and non-teaching staff form a cohesive, diverse community of subject specialists, early-years practitioners, and pastoral mentors. Every educator is selected for both mastery of their discipline and genuine care for young learners.",
    "Through continuous professional development and close collaboration with parents, our faculty ensures each student receives attentive guidance from Montessori foundations through senior secondary examinations.",
  ],
} as const;

export const STAFF_HIGHLIGHTS: StaffHighlight[] = [
  {
    id: "specialists",
    title: "Qualified Specialists",
    description: "Certified subject teachers across every stage",
    icon: "award",
  },
  {
    id: "training",
    title: "Ongoing Training",
    description: "Regular curriculum and pedagogy workshops",
    icon: "book-open-check",
  },
  {
    id: "mentorship",
    title: "Student Mentorship",
    description: "Attentive academic and character guidance",
    icon: "users",
  },
  {
    id: "partnership",
    title: "Parent Partnership",
    description: "Open, proactive family communication",
    icon: "handshake",
  },
];

export const FACULTY_PROFILES: FacultyProfile[] = [
  {
    id: "proprietress",
    name: "Mrs. Tokunbo Johnson",
    role: "Founder & Proprietress",
    department: "Executive Leadership",
    category: "leadership",
    summary:
      "UK-trained educator since 1973, guiding Liham Schools' vision, academic standards, and moral foundation since 1988.",
    focusAreas: [
      "Institutional vision & strategic governance",
      "Academic quality assurance across all divisions",
      "Community scholarship & philanthropic outreach",
    ],
    surfaceVariant: "navy",
  },
  {
    id: "nursery-head",
    name: "Head of Nursery & Preparatory",
    role: "Early Years & Montessori Lead",
    department: "Early Years & Montessori",
    category: "nursery-primary",
    summary:
      "Oversees Crèche and Nursery classrooms, ensuring joyful phonetic literacy, numeracy, and tactile Montessori discovery.",
    focusAreas: [
      "Montessori hands-on learning & sensory development",
      "Early phonics, reading readiness & numeracy",
      "Safe, nurturing early childhood pastoral care",
    ],
    surfaceVariant: "warm",
  },
  {
    id: "primary-head",
    name: "Head of Primary School",
    role: "Primary Curriculum & Assessment",
    department: "Primary Division",
    category: "nursery-primary",
    summary:
      "Coordinates Basic 1–6 instruction, continuous assessment, and preparation for national and private secondary entrance exams.",
    focusAreas: [
      "Core Mathematics, English, Science & ICT mastery",
      "Common Entrance & scholarship exam coaching",
      "Independent study habits & termly progress reviews",
    ],
    surfaceVariant: "navy",
  },
  {
    id: "high-school-principal",
    name: "Principal, Liham High School",
    role: "Junior & Senior Secondary Leadership",
    department: "Secondary Division",
    category: "leadership",
    summary:
      "Leads JSS 1–SSS 3 academic tracks, examination readiness for BECE, WAEC, and NECO, and student leadership development.",
    focusAreas: [
      "Ministry of Education JSS & SSS curriculum oversight",
      "BECE, WAEC & NECO examination excellence",
      "Prefectship, discipline & student leadership",
    ],
    surfaceVariant: "warm",
  },
  {
    id: "sciences-ict-head",
    name: "Head of Sciences & ICT",
    role: "STEM & Laboratory Coordination",
    department: "Sciences & ICT",
    category: "high-school-stem",
    summary:
      "Directs Physics, Chemistry, Biology, Mathematics, and ICT instruction with hands-on laboratory and computer room practicals.",
    focusAreas: [
      "Weekly laboratory practicals in Physics, Chemistry & Biology",
      "Computer literacy & ICT project skills",
      "Mathematics Olympiad & STEM competition preparation",
    ],
    surfaceVariant: "navy",
  },
  {
    id: "humanities-welfare-head",
    name: "Head of Humanities & Student Affairs",
    role: "Character, Guidance & Co-Curriculars",
    department: "Humanities & Welfare",
    category: "high-school-stem",
    summary:
      "Guides Arts and Commercial subjects, pastoral counselling, debate clubs, cultural events, and community service initiatives.",
    focusAreas: [
      "Arts & Commercial subject excellence",
      "Student counselling, welfare & moral mentorship",
      "Debate, choreography, cultural days & excursions",
    ],
    surfaceVariant: "warm",
  },
];

export const GROWTH_PILLARS: GrowthPillar[] = [
  {
    id: "professional-training",
    title: "Continuous Professional Training",
    description:
      "Regular workshops, curriculum updates, and contemporary teaching methodologies keep our classrooms vibrant and effective.",
    icon: "graduation-cap",
  },
  {
    id: "student-mentorship",
    title: "Attentive Student Mentorship",
    description:
      "Small-group guidance focused on confidence, discipline, and academic independence helps every learner thrive.",
    icon: "heart-handshake",
  },
  {
    id: "parent-collaboration",
    title: "Open Parent-Teacher Collaboration",
    description:
      "Regular progress reviews and accessible communication with every family ensure shared support at school and home.",
    icon: "message-square",
  },
];
