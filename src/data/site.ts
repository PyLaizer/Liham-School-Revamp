import type { ContactInfo, NavItem, SchoolPartner } from "@/types";

export const SITE_INFO = {
  name: "Liham Schools",
  foundedYear: 1988,
  copyrightYear: 2026,
  foundedDate: "Monday, 11th January 1988",
  founder: "Mrs. Tokunbo Johnson",
  motto: "The happiness of those we serve is the foundation of our progress",
  tagline: "Academic Excellence & Moral Foundation Since 1988",
} as const;

export const CONTACT_INFO: ContactInfo = {
  address: "2, Yovi Street, Off Iwaya Road, Iwaya, Yaba, Lagos, Nigeria",
  estateAddress: "2, Yovi Street, Bickerseth Estate, Iwaya, Yaba, Lagos",
  phones: ["+234 816 756 6151", "0809 080 0794", "01 290 7729"],
  primaryPhone: "+234 816 756 6151",
  emails: ["info@lihamschools.com.ng", "liham_schools@yahoo.com"],
  primaryEmail: "info@lihamschools.com.ng",
  facebookUrl: "https://www.facebook.com/people/Liham-Schools/100002320924969",
  officeHours: "Monday – Friday: 7:30 AM – 4:00 PM",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Academics",
    href: "/academics/nursery-primary",
    children: [
      {
        label: "Nursery & Primary",
        href: "/academics/nursery-primary",
        description: "Montessori foundation and broad-based primary education",
      },
      {
        label: "High School",
        href: "/academics/high-school",
        description: "Junior & Senior Secondary (JSS & SSS) academic excellence",
      },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Staff", href: "/staff" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const SCHOOL_PARTNERS: SchoolPartner[] = [
  { name: "Unity Bank", shortName: "Unity Bank" },
  { name: "Nigerian Red Cross Society", shortName: "Nigerian Red Cross" },
  { name: "Nigerian Television Authority", shortName: "NTA" },
  { name: "So-Said Charity Home", shortName: "So-Said Charity Home" },
  { name: "NTN", shortName: "NTN" },
];
