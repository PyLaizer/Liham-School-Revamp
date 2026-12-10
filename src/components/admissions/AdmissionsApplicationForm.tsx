"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import {
  CURRENT_ACADEMIC_SESSION,
  RELATIONSHIP_OPTIONS,
  TARGET_CLASS_OPTIONS,
} from "@/data/admissions";

interface ApplicationFormData {
  parentName: string;
  relationship: string;
  phone: string;
  email: string;
  studentName: string;
  dateOfBirth: string;
  gender: string;
  targetClass: string;
  previousSchool: string;
  requestTour: boolean;
  notes: string;
}

type FormErrors = Partial<Record<keyof ApplicationFormData, string>>;

const INITIAL_DATA: ApplicationFormData = {
  parentName: "",
  relationship: "",
  phone: "",
  email: "",
  studentName: "",
  dateOfBirth: "",
  gender: "",
  targetClass: "",
  previousSchool: "",
  requestTour: false,
  notes: "",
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

function validateForm(data: ApplicationFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.parentName.trim()) {
    errors.parentName = "Please enter the parent or guardian's full name.";
  }
  if (!data.relationship) {
    errors.relationship = "Please select your relationship to the student.";
  }

  const trimmedPhone = data.phone.trim();
  const digits = trimmedPhone.replace(/\D/g, "");
  if (
    !PHONE_CHARS_PATTERN.test(trimmedPhone) ||
    digits.length < 10 ||
    digits.length > 15
  ) {
    errors.phone =
      "Enter a valid phone number (e.g., +234 816 000 0000 or 08160000000).";
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.studentName.trim()) {
    errors.studentName = "Please enter the prospective student's full name.";
  }

  if (!data.dateOfBirth) {
    errors.dateOfBirth = "Please select the student's date of birth.";
  } else {
    const dob = new Date(`${data.dateOfBirth}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const oldestAllowed = new Date(today);
    oldestAllowed.setFullYear(today.getFullYear() - 25);

    if (Number.isNaN(dob.getTime()) || dob > today || dob < oldestAllowed) {
      errors.dateOfBirth =
        "Please enter a valid date of birth within the last 25 years (not in the future).";
    }
  }

  if (!data.gender) {
    errors.gender = "Please select the student's gender.";
  }
  if (!data.targetClass) {
    errors.targetClass = "Please select a target division and class.";
  }

  return errors;
}

export function AdmissionsApplicationForm() {
  const [formData, setFormData] = useState<ApplicationFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const confirmationRef = useRef<HTMLDivElement>(null);
  const shouldFocusFormOnReset = useRef(false);

  // Move focus & scroll smoothly into view when switching between confirmation and form
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (submittedRef) {
      const timer = window.setTimeout(() => {
        confirmationRef.current?.focus();
        confirmationRef.current?.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "center",
        });
      }, 240);
      return () => window.clearTimeout(timer);
    }

    if (shouldFocusFormOnReset.current) {
      shouldFocusFormOnReset.current = false;
      const timer = window.setTimeout(() => {
        document.getElementById("admissions-parentName")?.focus();
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [submittedRef]);

  const updateField = <K extends keyof ApplicationFormData>(
    field: K,
    value: ApplicationFormData[K]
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
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      if (firstErrorKey) {
        document.getElementById(`admissions-${firstErrorKey}`)?.focus();
      }
      return;
    }

    const sessionYear = CURRENT_ACADEMIC_SESSION.slice(0, 4);
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`LIH-${sessionYear}-${randomDigits}`);
  };

  const handleReset = () => {
    shouldFocusFormOnReset.current = true;
    setFormData(INITIAL_DATA);
    setErrors({});
    setSubmittedRef(null);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="rounded-2xl border border-border-subtle bg-background p-6 shadow-md sm:p-8 lg:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {submittedRef ? (
          <motion.div
            key="confirmation"
            ref={confirmationRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className="flex flex-col items-center gap-5 py-6 text-center focus:outline-none"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-soft text-navy">
              <CheckCircle2
                className="h-8 w-8 text-crimson"
                aria-hidden="true"
              />
            </div>

            <span className="rounded-full bg-gold-soft px-4 py-1 text-xs font-semibold tracking-wider text-navy uppercase tabular-nums">
              Reference: {submittedRef}
            </span>

            <h3 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
              Application Inquiry Received
            </h3>

            <p className="max-w-xl text-base leading-relaxed text-foreground text-pretty">
              Thank you,{" "}
              <strong className="text-navy">{formData.parentName}</strong>. Your
              admissions inquiry for{" "}
              <strong className="text-navy">{formData.studentName}</strong> (
              {formData.targetClass}) has been recorded. Our Admissions Office
              in Yaba, Lagos will contact you within 1–2 working days via{" "}
              <strong className="text-navy">{formData.phone}</strong> or{" "}
              <strong className="text-navy">{formData.email}</strong>.
            </p>

            {formData.requestTour && (
              <p className="rounded-lg border border-gold/40 bg-gold-soft px-4 py-2.5 text-sm font-medium text-navy">
                Campus tour request noted — we will include available tour slots
                when we reach out.
              </p>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="mt-2 inline-flex items-center gap-2 rounded-lg border border-navy bg-transparent px-5 py-2.5 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Submit Another Application</span>
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-8"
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

            {/* Section A: Parent / Guardian Information */}
            <fieldset className="flex flex-col">
              <legend className="mb-5 w-full border-b border-border-subtle pb-3 font-serif text-xl font-semibold text-navy">
                Section A — Parent / Guardian Information
              </legend>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-parentName"
                    className="text-sm font-semibold text-navy"
                  >
                    Full Name{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <input
                    id="admissions-parentName"
                    name="parentName"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.parentName}
                    onChange={(e) => updateField("parentName", e.target.value)}
                    placeholder="e.g., Mrs. Adeola Ogunleye"
                    aria-invalid={Boolean(errors.parentName)}
                    aria-describedby={
                      errors.parentName
                        ? "admissions-parentName-error"
                        : undefined
                    }
                    className={getInputClass(Boolean(errors.parentName))}
                  />
                  {errors.parentName && (
                    <span
                      id="admissions-parentName-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.parentName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-relationship"
                    className="text-sm font-semibold text-navy"
                  >
                    Relationship to Child{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <select
                    id="admissions-relationship"
                    name="relationship"
                    required
                    value={formData.relationship}
                    onChange={(e) =>
                      updateField("relationship", e.target.value)
                    }
                    aria-invalid={Boolean(errors.relationship)}
                    aria-describedby={
                      errors.relationship
                        ? "admissions-relationship-error"
                        : undefined
                    }
                    className={getInputClass(Boolean(errors.relationship))}
                  >
                    <option value="">Select relationship</option>
                    {RELATIONSHIP_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.relationship && (
                    <span
                      id="admissions-relationship-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.relationship}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-phone"
                    className="text-sm font-semibold text-navy"
                  >
                    Phone Number{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <input
                    id="admissions-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+234 816 000 0000"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone
                        ? "admissions-phone-error"
                        : "admissions-phone-hint"
                    }
                    className={getInputClass(Boolean(errors.phone))}
                  />
                  {errors.phone ? (
                    <span
                      id="admissions-phone-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.phone}
                    </span>
                  ) : (
                    <span
                      id="admissions-phone-hint"
                      className="text-xs text-muted"
                    >
                      Active WhatsApp or mobile number for assessment updates
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-email"
                    className="text-sm font-semibold text-navy"
                  >
                    Email Address{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <input
                    id="admissions-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="parent@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "admissions-email-error" : undefined
                    }
                    className={getInputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <span
                      id="admissions-email-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Section B: Prospective Student Information */}
            <fieldset className="flex flex-col">
              <legend className="mb-5 w-full border-b border-border-subtle pb-3 font-serif text-xl font-semibold text-navy">
                Section B — Prospective Student Information
              </legend>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-studentName"
                    className="text-sm font-semibold text-navy"
                  >
                    Student Full Name{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <input
                    id="admissions-studentName"
                    name="studentName"
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => updateField("studentName", e.target.value)}
                    placeholder="Surname first, as on birth certificate"
                    aria-invalid={Boolean(errors.studentName)}
                    aria-describedby={
                      errors.studentName
                        ? "admissions-studentName-error"
                        : undefined
                    }
                    className={getInputClass(Boolean(errors.studentName))}
                  />
                  {errors.studentName && (
                    <span
                      id="admissions-studentName-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.studentName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-dateOfBirth"
                    className="text-sm font-semibold text-navy"
                  >
                    Date of Birth{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <input
                    id="admissions-dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    required
                    value={formData.dateOfBirth}
                    onChange={(e) => updateField("dateOfBirth", e.target.value)}
                    aria-invalid={Boolean(errors.dateOfBirth)}
                    aria-describedby={
                      errors.dateOfBirth
                        ? "admissions-dateOfBirth-error"
                        : undefined
                    }
                    className={getInputClass(Boolean(errors.dateOfBirth))}
                  />
                  {errors.dateOfBirth && (
                    <span
                      id="admissions-dateOfBirth-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.dateOfBirth}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-gender"
                    className="text-sm font-semibold text-navy"
                  >
                    Gender{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <select
                    id="admissions-gender"
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={(e) => updateField("gender", e.target.value)}
                    aria-invalid={Boolean(errors.gender)}
                    aria-describedby={
                      errors.gender ? "admissions-gender-error" : undefined
                    }
                    className={getInputClass(Boolean(errors.gender))}
                  >
                    <option value="">Select gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                  {errors.gender && (
                    <span
                      id="admissions-gender-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.gender}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-targetClass"
                    className="text-sm font-semibold text-navy"
                  >
                    Target Division &amp; Class{" "}
                    <span aria-hidden="true" className="text-crimson">
                      *
                    </span>
                  </label>
                  <select
                    id="admissions-targetClass"
                    name="targetClass"
                    required
                    value={formData.targetClass}
                    onChange={(e) => updateField("targetClass", e.target.value)}
                    aria-invalid={Boolean(errors.targetClass)}
                    aria-describedby={
                      errors.targetClass
                        ? "admissions-targetClass-error"
                        : undefined
                    }
                    className={getInputClass(Boolean(errors.targetClass))}
                  >
                    <option value="">Select target class</option>
                    {TARGET_CLASS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.targetClass && (
                    <span
                      id="admissions-targetClass-error"
                      className="text-xs font-medium text-crimson"
                    >
                      {errors.targetClass}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-previousSchool"
                    className="text-sm font-semibold text-navy"
                  >
                    Previous School Attended (Optional)
                  </label>
                  <input
                    id="admissions-previousSchool"
                    name="previousSchool"
                    type="text"
                    value={formData.previousSchool}
                    onChange={(e) =>
                      updateField("previousSchool", e.target.value)
                    }
                    placeholder="Name of current or previous school"
                    className={getInputClass(false)}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admissions-session"
                    className="text-sm font-semibold text-muted"
                  >
                    Academic Session
                  </label>
                  <input
                    id="admissions-session"
                    type="text"
                    value={CURRENT_ACADEMIC_SESSION}
                    readOnly
                    className="w-full cursor-not-allowed rounded-lg border border-border-subtle bg-surface-warm px-4 py-2.5 text-sm text-foreground sm:text-base"
                  />
                </div>
              </div>
            </fieldset>

            {/* Campus Tour Checkbox */}
            <label className="flex cursor-pointer items-center gap-3">
              <input
                name="requestTour"
                type="checkbox"
                checked={formData.requestTour}
                onChange={(e) => updateField("requestTour", e.target.checked)}
                className="h-4 w-4 rounded border-border-subtle text-crimson accent-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              />
              <span className="text-sm text-foreground sm:text-base">
                I would like to schedule a guided campus tour in Yaba, Lagos.
              </span>
            </label>

            {/* Additional Notes */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admissions-notes"
                className="text-sm font-semibold text-navy"
              >
                Additional Notes or Questions (Optional)
              </label>
              <textarea
                id="admissions-notes"
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Share any learning needs, transfer details, or questions for our Admissions Office..."
                className={getInputClass(false)}
              />
            </div>

            {/* Submit Row */}
            <div className="flex flex-col justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-muted sm:text-sm">
                Your family&apos;s information is kept strictly confidential by
                Liham Schools Admissions.
              </p>

              <button
                type="submit"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-crimson px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                <span>Submit Application</span>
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
