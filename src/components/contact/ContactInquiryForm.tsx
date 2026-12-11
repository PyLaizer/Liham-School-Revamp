"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { INQUIRY_TOPICS } from "@/data/contact";

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const INITIAL_DATA: ContactFormData = {
  fullName: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_PATTERN = /^[+\d\s().-]+$/;
const INPUT_BASE_CLASS =
  "w-full rounded-lg border bg-background px-4 py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted transition-colors duration-150 focus:outline-none focus:ring-2";

function getInputClass(hasError: boolean): string {
  return `${INPUT_BASE_CLASS} ${
    hasError
      ? "border-crimson focus:border-crimson focus:ring-crimson/20"
      : "border-border-subtle focus:border-navy focus:ring-navy/20"
  }`;
}

function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const trimmedPhone = data.phone.trim();
  if (trimmedPhone) {
    const digits = trimmedPhone.replace(/\D/g, "");
    if (
      !PHONE_CHARS_PATTERN.test(trimmedPhone) ||
      digits.length < 7 ||
      digits.length > 15
    ) {
      errors.phone =
        "Enter a valid phone number or leave this optional field blank.";
    }
  }

  if (!data.topic) {
    errors.topic = "Please select an inquiry topic.";
  }

  if (data.message.trim().length < 10) {
    errors.message =
      "Please enter a short message (at least 10 characters) so we can assist you.";
  }

  return errors;
}

export function ContactInquiryForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const confirmationRef = useRef<HTMLDivElement>(null);
  const shouldFocusOnReset = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (submittedName) {
      const timer = window.setTimeout(() => {
        confirmationRef.current?.focus();
        confirmationRef.current?.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "center",
        });
      }, 240);
      return () => window.clearTimeout(timer);
    }

    if (shouldFocusOnReset.current) {
      shouldFocusOnReset.current = false;
      const timer = window.setTimeout(() => {
        document.getElementById("contact-fullName")?.focus();
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [submittedName]);

  const updateField = <K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      if (firstErrorKey) {
        document.getElementById(`contact-${firstErrorKey}`)?.focus();
      }
      return;
    }

    setSubmittedName(formData.fullName.trim());
  };

  const handleReset = () => {
    shouldFocusOnReset.current = true;
    setFormData(INITIAL_DATA);
    setErrors({});
    setSubmittedName(null);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-border-subtle bg-background p-6 shadow-md sm:p-8">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-wider text-crimson uppercase">
          Send a Message
        </span>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-navy text-balance">
          General Inquiry Form
        </h2>
        <p className="text-sm leading-relaxed text-muted sm:text-base text-pretty">
          Have a question about enrollment, school fees, or scheduling a campus
          visit? Send us a note and our office will reply within one working
          day.
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {submittedName ? (
          <motion.div
            key="contact-confirmation"
            ref={confirmationRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="flex flex-col items-center gap-4 rounded-xl border border-gold/40 bg-gold-soft/60 p-6 text-center focus:outline-none sm:p-8"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-crimson shadow-sm">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-navy">
              Message Sent Successfully
            </h3>

            <p className="max-w-md text-sm leading-relaxed text-foreground sm:text-base text-pretty">
              Thank you, <strong className="text-navy">{submittedName}</strong>.
              Your inquiry regarding{" "}
              <strong className="text-navy">{formData.topic}</strong> has been
              received. Our administrative team in Yaba, Lagos will respond
              shortly.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="mt-1 inline-flex items-center gap-2 rounded-lg border border-navy bg-background px-5 py-2.5 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Send Another Message</span>
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col gap-5"
          >
            {errorCount > 0 && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-crimson/30 bg-crimson/5 p-4 text-sm text-crimson"
              >
                <AlertCircle
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0"
                />
                <span>
                  Please review and complete the{" "}
                  <strong>
                    {errorCount} highlighted{" "}
                    {errorCount === 1 ? "field" : "fields"}
                  </strong>{" "}
                  below.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-fullName"
                  className="text-sm font-semibold text-navy"
                >
                  Full Name{" "}
                  <span aria-hidden="true" className="text-crimson">
                    *
                  </span>
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="e.g., Mrs. Adeola Ogunleye"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "contact-fullName-error" : undefined
                  }
                  className={getInputClass(Boolean(errors.fullName))}
                />
                {errors.fullName && (
                  <span
                    id="contact-fullName-error"
                    className="text-xs font-medium text-crimson"
                  >
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-semibold text-navy"
                >
                  Email Address{" "}
                  <span aria-hidden="true" className="text-crimson">
                    *
                  </span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={getInputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <span
                    id="contact-email-error"
                    className="text-xs font-medium text-crimson"
                  >
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-phone"
                  className="text-sm font-semibold text-navy"
                >
                  Phone Number (Optional)
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+234 800 000 0000"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "contact-phone-error" : undefined
                  }
                  className={getInputClass(Boolean(errors.phone))}
                />
                {errors.phone && (
                  <span
                    id="contact-phone-error"
                    className="text-xs font-medium text-crimson"
                  >
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-topic"
                  className="text-sm font-semibold text-navy"
                >
                  Inquiry Topic{" "}
                  <span aria-hidden="true" className="text-crimson">
                    *
                  </span>
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  required
                  value={formData.topic}
                  onChange={(e) => updateField("topic", e.target.value)}
                  aria-invalid={Boolean(errors.topic)}
                  aria-describedby={
                    errors.topic ? "contact-topic-error" : undefined
                  }
                  className={getInputClass(Boolean(errors.topic))}
                >
                  <option value="">Select a topic...</option>
                  {INQUIRY_TOPICS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
                {errors.topic && (
                  <span
                    id="contact-topic-error"
                    className="text-xs font-medium text-crimson"
                  >
                    {errors.topic}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-sm font-semibold text-navy"
              >
                Message{" "}
                <span aria-hidden="true" className="text-crimson">
                  *
                </span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="How can our administrative or admissions team assist you?"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={getInputClass(Boolean(errors.message))}
              />
              {errors.message && (
                <span
                  id="contact-message-error"
                  className="text-xs font-medium text-crimson"
                >
                  {errors.message}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center">
              <span className="text-xs text-muted sm:text-sm">
                All inquiries are handled confidentially.
              </span>
              <button
                type="submit"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-crimson px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                <span>Send Message</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
