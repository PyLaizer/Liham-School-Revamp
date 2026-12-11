export const INQUIRY_TOPICS = [
  { value: "General Inquiry", label: "General Inquiry" },
  { value: "Admissions & Enrollment", label: "Admissions & Enrollment" },
  { value: "Schedule a Campus Tour", label: "Schedule a Campus Tour" },
  { value: "Academics & Curriculum", label: "Academics & Curriculum" },
  { value: "Feedback / Other", label: "Feedback / Other" },
] as const;

export const CAMPUS_MAP = {
  embedUrl:
    "https://www.google.com/maps?q=2+Yovi+Street+Iwaya+Yaba+Lagos+Nigeria&output=embed",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=2+Yovi+Street+Iwaya+Yaba+Lagos+Nigeria",
  visitingHours:
    "Parents are welcome to tour our Nursery, Primary, and High School facilities Monday through Friday between 8:00 AM and 3:00 PM.",
} as const;
