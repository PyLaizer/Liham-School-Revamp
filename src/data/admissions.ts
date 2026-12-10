export interface AdmissionStep {
  number: string;
  title: string;
  description: string;
  icon: "file-text" | "clipboard-check" | "mail-check" | "graduation-cap";
}

export interface EntryDivision {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  documents: string[];
}

export interface CalendarMilestone {
  milestone: string;
  window: string;
  notes: string;
}

export interface AcademicTerm {
  id: string;
  label: string;
  milestones: CalendarMilestone[];
}

export const ADMISSIONS_STEPS: AdmissionStep[] = [
  {
    number: "01",
    title: "Submit Online Inquiry",
    description:
      "Complete our online admissions form or pick up a form at our Yaba campus.",
    icon: "file-text",
  },
  {
    number: "02",
    title: "Assessment & Interview",
    description:
      "Prospective students sit a fair, age-appropriate entrance assessment and interview.",
    icon: "clipboard-check",
  },
  {
    number: "03",
    title: "Receive Admission Offer",
    description:
      "Successful candidates receive a formal offer letter and enrollment schedule.",
    icon: "mail-check",
  },
  {
    number: "04",
    title: "Registration & Orientation",
    description:
      "Complete documentation, uniform fitting, and welcome orientation.",
    icon: "graduation-cap",
  },
];

export const ENTRY_DIVISIONS: EntryDivision[] = [
  {
    id: "nursery",
    tabLabel: "Nursery & Preparatory",
    badge: "Crèche – Nursery 2",
    title: "Early Years & Montessori Entry",
    description:
      "Placement is guided by age readiness and a gentle, friendly observational screening with our Early Years educators to ensure a comfortable start.",
    highlights: [
      "Crèche & Playgroup: Ages 1 – 2+ years",
      "Nursery 1 & 2 (Montessori): Ages 3 – 5 years",
      "Informal readiness interaction with parent present",
    ],
    documents: [
      "Copy of Child's Birth Certificate",
      "2 Recent Passport Photographs",
      "Immunization / Health Record",
      "Most Recent School Report (if transferring)",
    ],
  },
  {
    id: "primary",
    tabLabel: "Primary School (Basic 1–6)",
    badge: "Basic 1 – Basic 6",
    title: "Primary School Placement",
    description:
      "Applicants sit a short placement assessment in English Literacy, Numeracy, and General Reasoning to confirm readiness for their target Primary class.",
    highlights: [
      "Basic 1 entry typically from age 6 years",
      "Transfer placements available into Basic 2 – 5",
      "Individual feedback provided after placement screening",
    ],
    documents: [
      "Copy of Child's Birth Certificate",
      "2 Recent Passport Photographs",
      "Last Two Termly Academic Reports",
      "Transfer Certificate (where applicable)",
    ],
  },
  {
    id: "high-school",
    tabLabel: "High School (JSS & SSS)",
    badge: "JSS 1 – SSS 2",
    title: "Liham High School Entry",
    description:
      "Candidates take an entrance examination in English Language, Mathematics, and General Paper, followed by an oral interview with school leadership.",
    highlights: [
      "JSS 1 entry for Primary 6 graduates",
      "SSS 1 placement into Science, Arts, or Commercial tracks",
      "Merit-based, inclusive evaluation without discrimination",
    ],
    documents: [
      "Birth Certificate & 2 Passport Photographs",
      "Primary 6 Testimonial or BECE Result (for SSS)",
      "Transfer Certificate & Last School Transcript",
    ],
  },
];

export const ACADEMIC_CALENDAR_TERMS: AcademicTerm[] = [
  {
    id: "term-1",
    label: "1st Term",
    milestones: [
      {
        milestone: "Resumption (1st Term)",
        window: "September 14, 2026",
        notes: "Orientation & textbook distribution",
      },
      {
        milestone: "Open Day & PTA Meeting",
        window: "October 22, 2026",
        notes: "Mid-term academic progress review",
      },
      {
        milestone: "Mid-Term Break",
        window: "October 29 – 30, 2026",
        notes: "Two-day recess for all classes",
      },
      {
        milestone: "Terminal Examinations",
        window: "November 30 – December 9, 2026",
        notes: "Continuous assessment & term exams",
      },
      {
        milestone: "End-of-Term Vacation",
        window: "December 16, 2026",
        notes: "Report card collection & Christmas break",
      },
    ],
  },
  {
    id: "term-2",
    label: "2nd Term",
    milestones: [
      {
        milestone: "Resumption (2nd Term)",
        window: "January 11, 2027",
        notes: "Founder's Day & term commencement",
      },
      {
        milestone: "Open Day & PTA",
        window: "February 18, 2027",
        notes: "Parent-teacher consultation",
      },
      {
        milestone: "Mid-Term Break",
        window: "February 25 – 26, 2027",
        notes: "Two-day mid-term recess",
      },
      {
        milestone: "Terminal Examinations",
        window: "March 22 – 31, 2027",
        notes: "All divisions & mock exams",
      },
      {
        milestone: "Vacation",
        window: "April 7, 2027",
        notes: "Easter holiday recess",
      },
    ],
  },
  {
    id: "term-3",
    label: "3rd Term",
    milestones: [
      {
        milestone: "Resumption (3rd Term)",
        window: "April 26, 2027",
        notes: "Promotion term begins",
      },
      {
        milestone: "Open Day & PTA",
        window: "June 3, 2027",
        notes: "Progress review & exam briefing",
      },
      {
        milestone: "Mid-Term Break",
        window: "June 10 – 11, 2027",
        notes: "Two-day recess",
      },
      {
        milestone: "Promotion Examinations",
        window: "July 5 – 14, 2027",
        notes: "Annual promotion assessments",
      },
      {
        milestone: "Valedictory & Vacation",
        window: "July 23, 2027",
        notes: "Prize-giving & long vacation",
      },
    ],
  },
];

export const TARGET_CLASS_OPTIONS = [
  { value: "Crèche / Playgroup", label: "Crèche / Playgroup" },
  { value: "Nursery 1 – 2 (Montessori)", label: "Nursery 1 – 2 (Montessori)" },
  { value: "Primary 1 – 6", label: "Primary 1 – 6" },
  { value: "Junior Secondary (JSS 1 – 3)", label: "Junior Secondary (JSS 1 – 3)" },
  { value: "Senior Secondary (SSS 1 – 2)", label: "Senior Secondary (SSS 1 – 2)" },
] as const;

export const RELATIONSHIP_OPTIONS = [
  { value: "Mother", label: "Mother" },
  { value: "Father", label: "Father" },
  { value: "Legal Guardian", label: "Legal Guardian" },
] as const;

export const CURRENT_ACADEMIC_SESSION = "2026 / 2027";
