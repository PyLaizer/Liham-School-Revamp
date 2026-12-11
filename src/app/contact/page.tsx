import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/site";
import { CAMPUS_MAP } from "@/data/contact";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { FacebookIcon } from "@/components/ui/SocialIcons";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Liham Schools in Iwaya, Yaba, Lagos, Nigeria. Call our office, email admissions, send an online inquiry, or view our campus location on Google Maps.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Liham Schools"
        subtitle="We welcome inquiries from prospective parents, guardians, and community partners. Reach our administrative office in Yaba, Lagos directly or send us a message below."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      {/* 1. Quick Contact Info Cards (4-Column Grid) */}
      <section className="border-b border-border-subtle bg-background py-14 sm:py-16">
        <Container>
          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Campus Address */}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    Campus Address
                  </h2>
                  <p className="text-sm leading-relaxed text-foreground sm:text-base text-pretty">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>
            </StaggerItem>

            {/* Card 2: Call Our Office */}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    Call Our Office
                  </h2>
                  <div className="flex flex-col gap-1 text-sm sm:text-base">
                    {CONTACT_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="rounded text-navy transition-colors duration-150 hover:text-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy tabular-nums"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Card 3: Email Admissions */}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    Email Admissions
                  </h2>
                  <div className="flex flex-col gap-1 text-sm sm:text-base">
                    {CONTACT_INFO.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="break-all rounded text-navy transition-colors duration-150 hover:text-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Card 4: Office Hours & Social */}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="font-serif text-xl font-semibold text-navy">
                    Office Hours &amp; Social
                  </h2>
                  <p className="text-sm text-foreground sm:text-base">
                    {CONTACT_INFO.officeHours}
                  </p>
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start rounded text-sm font-semibold text-crimson transition-colors duration-150 hover:text-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    <span>Follow on Facebook</span>
                  </a>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </Container>
      </section>

      {/* 2. Inquiry Form & Campus Location Map */}
      <section className="bg-surface-warm py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left (7 Cols): General Inquiry Form */}
            <FadeIn className="lg:col-span-7">
              <ContactInquiryForm />
            </FadeIn>

            {/* Right (5 Cols): Responsive Google Map & Campus Visit Callout */}
            <FadeIn delay={0.08} className="flex flex-col gap-6 lg:col-span-5">
              {/* Campus Map Card */}
              <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-background p-4 shadow-sm">
                <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface-warm">
                  <iframe
                    title="Liham Schools Campus Location Map — 2, Yovi Street, Iwaya, Yaba, Lagos"
                    src={CAMPUS_MAP.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="aspect-[4/3] w-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1 text-sm">
                  <span className="text-muted">Yaba, Lagos Campus</span>
                  <a
                    href={CAMPUS_MAP.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded font-semibold text-crimson transition-colors duration-150 hover:text-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Academic Navy Visit Callout */}
              <div className="flex flex-col gap-4 rounded-2xl border border-navy-light bg-navy p-7 text-white shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-light text-gold">
                    <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-white">
                    Planning a Campus Visit?
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-white/85 sm:text-base text-pretty">
                  {CAMPUS_MAP.visitingHours}
                </p>
                <Link
                  href="/admissions#apply"
                  className="group inline-flex items-center gap-1.5 self-start rounded text-sm font-semibold text-gold transition-colors duration-150 hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>Begin Online Application</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
