export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface HeritageMilestone {
  id: string;
  era: string;
  title: string;
  summary: string;
  details: string;
  accent: "crimson" | "gold";
}

export const ABOUT_STORY = {
  eyebrow: "Our History",
  title: "From 16 Pupils to a Trusted Lagos Institution",
  paragraphs: [
    "Liham Schools opened its doors on Monday, January 11, 1988 at 2, Yovi Street, Bickerseth Estate, Iwaya, Yaba, Lagos. Beginning with sixteen pioneer pupils in a modest learning space, the school was established to give families an academic foundation rooted in discipline, warmth, and integrity.",
    "Over nearly four decades, that commitment has grown into a complete co-educational Nursery, Primary, and High School serving generations of families across Yaba and greater Lagos.",
  ],
  placeholderCaption: "Liham Schools Heritage Campus — Photo Placeholder",
} as const;

export const PROPRIETRESS_PROFILE = {
  eyebrow: "Founder & Proprietress",
  title: "Welcome Message from Mrs. Tokunbo Johnson",
  quote:
    "We give the Almighty Father all the glory for how far He has brought Liham Schools, and we remain steadfast in raising children who thrive in scholarship and character.",
  bio: "Trained as a teacher in the United Kingdom and dedicated to education across the UK and Nigeria since 1973, Mrs. Tokunbo Johnson established Liham Schools with a clear conviction: young learners flourish when high academic expectations are paired with attentive pastoral care and strong family partnership.",
  name: "Mrs. Tokunbo Johnson",
  role: "Founder & Proprietress, Liham Schools",
  portraitPlaceholder: "Mrs. Tokunbo Johnson — Portrait Placeholder",
} as const;

export const VISION_MISSION = {
  vision: {
    title: "Our Vision",
    statement:
      "To be a full co-educational school providing academic excellence and sound morals as a springboard for education built on strong character and purposeful living.",
  },
  mission: {
    title: "Our Mission",
    statement:
      "To become a leading school committed to raising well-behaved children who exhibit the virtues of good leadership through strong character, integrity, and discipline.",
  },
} as const;

export const CORE_VALUES: CoreValue[] = [
  {
    number: "01",
    title: "Child & Human Development",
    description:
      "Nurturing each learner's intellectual, emotional, and social potential at every stage.",
  },
  {
    number: "02",
    title: "Contemporary Practical & Theory Education",
    description:
      "Balancing strong theoretical mastery with hands-on laboratory, ICT, and vocational practice.",
  },
  {
    number: "03",
    title: "Philanthropic Service to Humanity",
    description:
      "Instilling generosity and community outreach through ongoing charitable partnerships.",
  },
  {
    number: "04",
    title: "Sound Morals & Societal Values",
    description:
      "Cultivating honesty, respect, self-discipline, and civic responsibility daily.",
  },
  {
    number: "05",
    title: "Empowerment & Capacity Building",
    description:
      "Equipping students with leadership skills, confidence, and lifelong learning habits.",
  },
  {
    number: "06",
    title: "Academic Independence",
    description:
      "Training pupils to think critically, study independently, and excel on merit.",
  },
  {
    number: "07",
    title: "Sound Managerial Excellence",
    description:
      "Maintaining structured administration, safe facilities, and reliable school operations.",
  },
  {
    number: "08",
    title: "Experienced & Qualified Educators",
    description:
      "Supporting dedicated teachers with continuous professional development.",
  },
  {
    number: "09",
    title: "Strong Parent & Guardian Partnership",
    description:
      "Collaborating openly with families to support every child's steady progress.",
  },
];

export const HERITAGE_MILESTONES: HeritageMilestone[] = [
  {
    id: "1988",
    era: "1988",
    title: "Founding in Iwaya, Yaba",
    summary:
      "Founding of Liham Schools in Iwaya, Yaba on January 11, 1988 with 16 pioneer pupils.",
    details:
      "Established by Mrs. Tokunbo Johnson at 2, Yovi Street, Bickerseth Estate, Iwaya, Yaba, laying the groundwork for a co-educational school dedicated to academic excellence and sound moral upbringing.",
    accent: "crimson",
  },
  {
    id: "1997-2003",
    era: "1997 – 2003",
    title: "National Academic Scholarships",
    summary:
      "National scholarships awarded to Liham pupils for admission into Federal Government Academy, Suleja.",
    details:
      "Successive cohorts in the 1997/98 and 2002/03 academic sessions earned competitive national scholarships to the Federal Government Academy (Centre for the Gifted and Talented), Suleja.",
    accent: "gold",
  },
  {
    id: "2006-2007",
    era: "2006 – 2007",
    title: "Loyola Jesuit & National Mathematics Honours",
    summary:
      "Competitive admission to Loyola Jesuit College alongside National Mathematics Association competition honours.",
    details:
      "Students excelled in rigorous national examinations, earning admission into Loyola Jesuit College (2006) and distinction at the National Mathematics Association competition (2006/07).",
    accent: "gold",
  },
  {
    id: "2007-2008",
    era: "2007 – 2008",
    title: "Cultural, Civic & 20th Founder's Day Recognition",
    summary:
      "1st Place at the FCE Choreography Competition, Opral Awards recognition, and 20th Founder's Day philanthropic outreach.",
    details:
      "Showcasing holistic education beyond the classroom, Liham students won 1st Place at the Federal College of Education choreography showcase (Dec 2007), earned Opral Awards recognition (Feb 2008), and celebrated the 20th Founder's Day with community donations.",
    accent: "gold",
  },
  {
    id: "ongoing",
    era: "Ongoing",
    title: "Continuing Service & Excellence",
    summary:
      "Annual scholarships for indigent students, a modern school bus fleet, and continuous Nursery–High School excellence.",
    details:
      "Today, Liham Schools sustains its founding philanthropic ethos through annual scholarships for deserving indigent pupils, reliable school transportation, and dedicated Montessori, Primary, and High School instruction.",
    accent: "crimson",
  },
];
