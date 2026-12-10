import Link from "next/link";
import { Container } from "./Container";
import { FadeIn } from "./MotionPrimitives";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageBanner({
  title,
  subtitle,
  eyebrow,
  breadcrumbs = [{ label: "Home", href: "/" }],
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-navy-light py-14 text-white sm:py-20">
      {/* Subtle architectural decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-crimson/15 blur-3xl"
      />

      <Container className="relative z-10">
        <FadeIn immediate yOffset={12} className="flex flex-col items-start gap-4">
          {breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm">
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <li
                      key={`${crumb.label}-${index}`}
                      className="inline-flex items-center gap-1.5"
                    >
                      {index > 0 && (
                        <span aria-hidden="true" className="text-white/50">
                          /
                        </span>
                      )}
                      {crumb.href && !isLast ? (
                        <Link
                          href={crumb.href}
                          className="rounded text-white/80 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          aria-current={isLast ? "page" : undefined}
                          className={
                            isLast
                              ? "font-semibold text-gold"
                              : "text-white/75"
                          }
                        >
                          {crumb.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {eyebrow && (
            <span className="inline-flex items-center rounded-full bg-gold-soft px-4 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
              {eyebrow}
            </span>
          )}

          <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.18] text-balance">
            {title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-white/85 text-pretty">
            {subtitle}
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
