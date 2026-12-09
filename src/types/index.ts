export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

export interface SchoolPartner {
  name: string;
  shortName: string;
}

export interface ContactInfo {
  address: string;
  estateAddress: string;
  phones: string[];
  primaryPhone: string;
  emails: string[];
  primaryEmail: string;
  facebookUrl: string;
  officeHours: string;
}
