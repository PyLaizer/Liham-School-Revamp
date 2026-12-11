export type GalleryCategory =
  | "all"
  | "academics"
  | "cultural"
  | "sports"
  | "campus";

export type GalleryIconName =
  | "flask-conical"
  | "sparkles"
  | "trophy"
  | "monitor"
  | "utensils"
  | "bus"
  | "music"
  | "book-open"
  | "sun"
  | "heart-handshake"
  | "mic"
  | "award";

export interface GalleryItem {
  id: string;
  title: string;
  shortCaption: string;
  fullCaption: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabel: string;
  icon: GalleryIconName;
  tone: "navy" | "light";
}

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All Moments" },
  { id: "academics", label: "Academics & Labs" },
  { id: "cultural", label: "Cultural & Events" },
  { id: "sports", label: "Sports & Excursions" },
  { id: "campus", label: "Campus" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "science-lab",
    title: "Science Lab Practicals",
    shortCaption: "Hands-on Chemistry, Biology & Physics sessions.",
    fullCaption:
      "Senior secondary students conducting titration, microscopy, and practical experiments in our dedicated science laboratory.",
    category: "academics",
    categoryLabel: "Academics & Labs",
    icon: "flask-conical",
    tone: "navy",
  },
  {
    id: "cultural-day",
    title: "Cultural & Independence Day",
    shortCaption: "Traditional attire parade, songs & heritage displays.",
    fullCaption:
      "Students celebrating Nigeria's rich cultural heritage through traditional attire, music, dance, and drama presentations.",
    category: "cultural",
    categoryLabel: "Cultural & Events",
    icon: "sparkles",
    tone: "light",
  },
  {
    id: "inter-house-sports",
    title: "Inter-House Sports Day",
    shortCaption: "Annual athletics, relays & house march-past.",
    fullCaption:
      "Track relays, march-past drills, and friendly team competition building physical fitness, teamwork, and school spirit.",
    category: "sports",
    categoryLabel: "Sports & Excursions",
    icon: "trophy",
    tone: "navy",
  },
  {
    id: "computer-room",
    title: "ICT & Computer Room",
    shortCaption: "Guided digital literacy & computing workshops.",
    fullCaption:
      "Dedicated computer workstations equipping Nursery, Primary, and High School students with practical ICT skills.",
    category: "academics",
    categoryLabel: "Academics & Labs",
    icon: "monitor",
    tone: "light",
  },
  {
    id: "catering-practicals",
    title: "Catering & Vocational Practicals",
    shortCaption: "Culinary craft & practical life-skills training.",
    fullCaption:
      "Home Economics and Catering Craft Practice students preparing dishes and mastering everyday vocational competencies.",
    category: "academics",
    categoryLabel: "Academics & Labs",
    icon: "utensils",
    tone: "navy",
  },
  {
    id: "school-excursions",
    title: "School Bus Educational Excursions",
    shortCaption: "Guided learning trips beyond the classroom.",
    fullCaption:
      "Supervised educational field trips via our school buses to museums, conservation centers, and civic landmarks across Lagos.",
    category: "sports",
    categoryLabel: "Sports & Excursions",
    icon: "bus",
    tone: "light",
  },
  {
    id: "fce-choreography",
    title: "FCE Choreography Showcase",
    shortCaption: "Creative dance & stage performance highlights.",
    fullCaption:
      "Students representing Liham Schools at inter-school choreography and performing arts competitions, building stage confidence.",
    category: "cultural",
    categoryLabel: "Cultural & Events",
    icon: "music",
    tone: "navy",
  },
  {
    id: "montessori-classrooms",
    title: "Montessori & Primary Classrooms",
    shortCaption: "Structured early years & primary learning rooms.",
    fullCaption:
      "Bright, well-ventilated learning spaces equipped with tactile Montessori materials, visual charts, and reading corners.",
    category: "campus",
    categoryLabel: "Campus",
    icon: "book-open",
    tone: "light",
  },
  {
    id: "outdoor-playground",
    title: "Safe Outdoor Playground",
    shortCaption: "Secure outdoor play zone for early learners.",
    fullCaption:
      "Supervised recreation courtyard where Nursery and Primary pupils enjoy active break-time play and social interaction.",
    category: "campus",
    categoryLabel: "Campus",
    icon: "sun",
    tone: "navy",
  },
  {
    id: "founders-day-outreach",
    title: "Founder's Day Philanthropic Outreach",
    shortCaption: "Community giving & service in Yaba.",
    fullCaption:
      "Annual community service and charitable donations honoring Liham Schools' founding commitment to humanity.",
    category: "cultural",
    categoryLabel: "Cultural & Events",
    icon: "heart-handshake",
    tone: "light",
  },
  {
    id: "morning-assembly",
    title: "Morning Assembly & Character Talks",
    shortCaption: "Daily values, discipline & readiness for learning.",
    fullCaption:
      "School-wide morning assemblies reinforcing moral character, leadership virtues, announcements, and collective spirit.",
    category: "campus",
    categoryLabel: "Campus",
    icon: "mic",
    tone: "navy",
  },
  {
    id: "prize-giving",
    title: "Prize-Giving & Valedictory Ceremony",
    shortCaption: "Celebrating academic honours & graduating classes.",
    fullCaption:
      "End-of-session ceremony recognizing academic distinction, leadership awards, scholarships, and graduating students.",
    category: "cultural",
    categoryLabel: "Cultural & Events",
    icon: "award",
    tone: "light",
  },
];
