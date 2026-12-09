import { Clock, Mail, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { FacebookIcon } from "@/components/ui/SocialIcons";

export function TopUtilityBar() {
  const telHref = `tel:${CONTACT_INFO.primaryPhone.replace(/\s+/g, "")}`;

  return (
    <div className="bg-navy text-white">
      <Container className="flex items-center justify-between gap-4 py-2 text-xs sm:text-sm">
        {/* Left: Primary Phone & Email */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 rounded text-white/90 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Phone className="h-3.5 w-3.5 text-gold sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{CONTACT_INFO.primaryPhone}</span>
          </a>

          <a
            href={`mailto:${CONTACT_INFO.primaryEmail}`}
            className="hidden items-center gap-1.5 rounded text-white/90 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:inline-flex"
          >
            <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{CONTACT_INFO.primaryEmail}</span>
          </a>
        </div>

        {/* Right: Mobile email icon / Desktop office hours + Facebook */}
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${CONTACT_INFO.primaryEmail}`}
            aria-label="Email Liham Schools"
            className="inline-flex items-center justify-center rounded text-white/90 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:hidden"
          >
            <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
          </a>

          <span className="hidden items-center gap-1.5 text-white/90 md:inline-flex">
            <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{CONTACT_INFO.officeHours}</span>
          </span>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-navy-light md:inline-block"
          />

          <a
            href={CONTACT_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Liham Schools on Facebook"
            className="inline-flex items-center justify-center rounded text-white/90 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </div>
  );
}
