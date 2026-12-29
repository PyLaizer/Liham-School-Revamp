import { Clock, Mail, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { FacebookIcon } from "@/components/ui/SocialIcons";

export function TopUtilityBar() {
  const telHref = `tel:${CONTACT_INFO.primaryPhone.replace(/\s+/g, "")}`;

  return (
    <div className="bg-heritage-red text-white">
      <Container className="flex items-center justify-between gap-4 py-2 text-xs sm:text-sm">
        {/* Left: Primary Phone & Email */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 rounded text-white/95 transition-colors duration-150 hover:text-hero-gold-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-gold-start"
          >
            <Phone
              className="h-3.5 w-3.5 text-hero-gold-start sm:h-4 sm:w-4"
              aria-hidden="true"
            />
            <span>{CONTACT_INFO.primaryPhone}</span>
          </a>

          <a
            href={`mailto:${CONTACT_INFO.primaryEmail}`}
            className="hidden items-center gap-1.5 rounded text-white/95 transition-colors duration-150 hover:text-hero-gold-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-gold-start sm:inline-flex"
          >
            <Mail className="h-4 w-4 text-hero-gold-start" aria-hidden="true" />
            <span>{CONTACT_INFO.primaryEmail}</span>
          </a>
        </div>

        {/* Right: Mobile email icon / Desktop office hours + Facebook */}
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${CONTACT_INFO.primaryEmail}`}
            aria-label="Email Liham Schools"
            className="inline-flex items-center justify-center rounded text-hero-gold-start transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-gold-start sm:hidden"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <span className="hidden items-center gap-1.5 text-white/95 md:inline-flex">
            <Clock className="h-4 w-4 text-hero-gold-start" aria-hidden="true" />
            <span>{CONTACT_INFO.officeHours}</span>
          </span>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-white/30 md:inline-block"
          />

          <a
            href={CONTACT_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Liham Schools on Facebook"
            className="inline-flex items-center justify-center rounded text-white/95 transition-colors duration-150 hover:text-hero-gold-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-gold-start"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </div>
  );
}
