import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO, SITE_INFO } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SchoolCrest } from "@/components/ui/SchoolCrest";
import { FacebookIcon } from "@/components/ui/SocialIcons";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Admissions", href: "/admissions" },
  { label: "Our Staff", href: "/staff" },
  { label: "Event Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const ACADEMIC_LINKS = [
  { label: "Nursery & Primary School", href: "/academics/nursery-primary" },
  { label: "High School (JSS & SSS)", href: "/academics/high-school" },
  { label: "Admissions Process", href: "/admissions" },
  { label: "Apply Online", href: "/admissions#apply" },
];

export function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-navy text-white">
      <Container className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {/* Column 1: Brand */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <SchoolCrest variant="dark" className="h-10 w-9" />
            <span className="font-serif text-xl font-bold text-white">
              {SITE_INFO.name}
            </span>
          </Link>
          <p className="text-sm italic leading-relaxed text-white/80 text-pretty">
            &ldquo;...{SITE_INFO.motto}&rdquo;
          </p>
          <div>
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Liham Schools on Facebook"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-navy-light bg-navy-dark text-white transition-colors duration-150 hover:border-gold hover:text-gold"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-xs font-semibold tracking-wider text-gold uppercase">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/85 transition-colors duration-150 hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Academics */}
        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-xs font-semibold tracking-wider text-gold uppercase">
            Academics
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {ACADEMIC_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-white/85 transition-colors duration-150 hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Visit & Contact */}
        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-xs font-semibold tracking-wider text-gold uppercase">
            Visit &amp; Contact
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-white/85">
            <li className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                {CONTACT_INFO.phones.slice(0, 2).map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="transition-colors duration-150 hover:text-gold"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail
                className="h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <a
                href={`mailto:${CONTACT_INFO.primaryEmail}`}
                className="transition-colors duration-150 hover:text-gold"
              >
                {CONTACT_INFO.primaryEmail}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock
                className="h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.officeHours}</span>
            </li>
          </ul>
        </div>
      </Container>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-navy-light bg-navy-dark">
        <Container className="flex flex-col items-center justify-between gap-2 py-4 text-xs text-white/80 sm:flex-row sm:text-sm">
          <span>
            &copy; {SITE_INFO.copyrightYear} {SITE_INFO.name}. All rights reserved.
          </span>
          <span>Co-Educational Nursery, Primary &amp; High School</span>
        </Container>
      </div>
    </footer>
  );
}
