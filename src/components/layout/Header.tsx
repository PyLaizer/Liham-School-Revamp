"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  ChevronDown,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { CONTACT_INFO, NAV_ITEMS, SITE_INFO } from "@/data/site";
import type { NavItem } from "@/types";
import { Container } from "@/components/ui/Container";
import { SchoolCrest } from "@/components/ui/SchoolCrest";
import { FacebookIcon } from "@/components/ui/SocialIcons";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAcademicsOpen, setIsAcademicsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileAcademicsOpen, setIsMobileAcademicsOpen] = useState(true);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseButtonRef = useRef<HTMLButtonElement>(null);
  const wasMobileMenuOpen = useRef(false);

  // Track scroll for subtle sticky elevation
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scoped outside-click and Escape listeners only when a menu is open
  useEffect(() => {
    if (!isAcademicsOpen && !isMobileMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        isAcademicsOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsAcademicsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsAcademicsOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAcademicsOpen, isMobileMenuOpen]);

  // Lock body scroll and manage focus for the mobile drawer
  useEffect(() => {
    if (isMobileMenuOpen) {
      wasMobileMenuOpen.current = true;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const frame = requestAnimationFrame(() => {
        mobileCloseButtonRef.current?.focus();
      });
      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = originalOverflow;
      };
    }

    if (wasMobileMenuOpen.current) {
      wasMobileMenuOpen.current = false;
      mobileMenuTriggerRef.current?.focus();
    }
  }, [isMobileMenuOpen]);

  const isNavItemActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (item.children) {
      return item.children.some(
        (child) =>
          pathname === child.href || pathname.startsWith(`${child.href}/`)
      );
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const telHref = `tel:${CONTACT_INFO.primaryPhone.replace(/\s+/g, "")}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-border-subtle bg-background/95 backdrop-blur-md transition-shadow duration-200 ${
          isScrolled ? "shadow-md" : "shadow-none"
        }`}
      >
        <Container className="flex h-[72px] items-center justify-between gap-6 lg:h-20">
          {/* Brand Crest & Wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
          >
            <SchoolCrest className="h-10 w-9 transition-transform duration-150 group-hover:scale-105 lg:h-11 lg:w-10" />
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold leading-none tracking-tight text-navy uppercase sm:text-xl">
                {SITE_INFO.name}
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-wider text-muted uppercase sm:text-[11px]">
                Est. {SITE_INFO.foundedYear} • Yaba, Lagos
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setIsAcademicsOpen(true)}
                    onMouseLeave={() => setIsAcademicsOpen(false)}
                    onBlur={(event) => {
                      if (
                        !dropdownRef.current?.contains(
                          event.relatedTarget as Node
                        )
                      ) {
                        setIsAcademicsOpen(false);
                      }
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isAcademicsOpen}
                      aria-controls="desktop-academics-dropdown"
                      onClick={() => setIsAcademicsOpen((prev) => !prev)}
                      className={`relative inline-flex items-center gap-1 rounded py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                        active
                          ? "text-crimson"
                          : "text-foreground hover:text-navy"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-150 ${
                          isAcademicsOpen ? "rotate-180 text-crimson" : ""
                        }`}
                      />
                      {active && (
                        <motion.span
                          layoutId="desktop-nav-active"
                          className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-crimson"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {isAcademicsOpen && (
                        <motion.div
                          id="desktop-academics-dropdown"
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
                          className="absolute left-0 top-full z-50 w-80 pt-2"
                        >
                          <div className="rounded-xl border border-border-subtle bg-background p-2 shadow-lg">
                            {item.children.map((child, idx) => {
                              const childActive = pathname === child.href;
                              const Icon = idx === 0 ? BookOpen : GraduationCap;
                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  aria-current={childActive ? "page" : undefined}
                                  onClick={() => setIsAcademicsOpen(false)}
                                  className={`flex items-start gap-3 rounded-lg p-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                                    childActive
                                      ? "bg-surface-warm"
                                      : "hover:bg-surface-warm"
                                  }`}
                                >
                                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-navy">
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                  </span>
                                  <span className="flex flex-col">
                                    <span
                                      className={`text-sm font-semibold ${
                                        childActive
                                          ? "text-crimson"
                                          : "text-navy"
                                      }`}
                                    >
                                      {child.label}
                                    </span>
                                    {child.description && (
                                      <span className="mt-0.5 text-xs leading-snug text-muted">
                                        {child.description}
                                      </span>
                                    )}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                    active ? "text-crimson" : "text-foreground hover:text-navy"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-crimson"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden lg:block"
            >
              <Link
                href="/admissions#apply"
                className="inline-flex items-center justify-center rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                Apply Now
              </Link>
            </motion.div>

            <button
              ref={mobileMenuTriggerRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setIsMobileMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-background text-navy transition-colors duration-150 hover:bg-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Dimmed Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-navy-dark/60 backdrop-blur-[2px]"
            />

            {/* Right-Aligned Drawer Panel */}
            <motion.aside
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
              className="fixed inset-y-0 right-0 flex w-80 max-w-full flex-col justify-between overflow-y-auto bg-background shadow-2xl"
            >
              <div className="flex flex-col">
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
                  <Link
                    href="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                  >
                    <SchoolCrest className="h-9 w-8" />
                    <span className="font-serif text-base font-bold text-navy uppercase">
                      {SITE_INFO.name}
                    </span>
                  </Link>
                  <button
                    ref={mobileCloseButtonRef}
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-background text-navy transition-colors duration-150 hover:bg-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Vertical Link List */}
                <nav
                  aria-label="Mobile Navigation"
                  className="flex flex-col gap-1 p-4"
                >
                  {NAV_ITEMS.map((item) => {
                    const active = isNavItemActive(item);

                    if (item.children) {
                      return (
                        <div key={item.label} className="flex flex-col">
                          <button
                            type="button"
                            aria-expanded={isMobileAcademicsOpen}
                            onClick={() =>
                              setIsMobileAcademicsOpen((prev) => !prev)
                            }
                            className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                              active
                                ? "bg-surface-warm text-crimson"
                                : "text-navy hover:bg-surface-warm"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              aria-hidden="true"
                              className={`h-4 w-4 text-muted transition-transform duration-150 ${
                                isMobileAcademicsOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isMobileAcademicsOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-gold py-1 pl-4">
                                  {item.children.map((child) => {
                                    const childActive = pathname === child.href;
                                    return (
                                      <Link
                                        key={child.href}
                                        href={child.href}
                                        aria-current={
                                          childActive ? "page" : undefined
                                        }
                                        onClick={() =>
                                          setIsMobileMenuOpen(false)
                                        }
                                        className={`rounded-lg px-3 py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                                          childActive
                                            ? "bg-surface-warm font-semibold text-crimson"
                                            : "text-foreground hover:bg-surface-warm hover:text-navy"
                                        }`}
                                      >
                                        {child.label}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                          active
                            ? "bg-surface-warm text-crimson"
                            : "text-foreground hover:bg-surface-warm hover:text-navy"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}

                  {/* Full-width Apply Now CTA */}
                  <div className="pt-4">
                    <Link
                      href="/admissions#apply"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="inline-flex w-full items-center justify-center rounded-lg bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                    >
                      Apply Now
                    </Link>
                  </div>
                </nav>
              </div>

              {/* Bottom Contact Block */}
              <div className="flex flex-col gap-2.5 border-t border-border-subtle bg-surface-warm p-5 text-xs text-foreground">
                <div className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>{CONTACT_INFO.address}</span>
                </div>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 rounded transition-colors duration-150 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>{CONTACT_INFO.primaryPhone}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.primaryEmail}`}
                  className="inline-flex items-center gap-2 rounded transition-colors duration-150 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <span>{CONTACT_INFO.primaryEmail}</span>
                </a>
                <div className="mt-1 flex items-center justify-between border-t border-border-subtle/70 pt-2">
                  <span className="text-muted">{CONTACT_INFO.officeHours}</span>
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Liham Schools on Facebook"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-background text-navy transition-colors duration-150 hover:text-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
