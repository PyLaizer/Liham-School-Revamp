import { CtaBanner } from "@/components/ui/CtaBanner";

export function AdmissionsCtaBanner() {
  return (
    <CtaBanner
      eyebrow="Admissions in Progress"
      title="Begin Your Child's Journey at Liham Schools"
      subtitle="Applications are open for Nursery, Primary, and High School. Apply online today or visit our Yaba, Lagos campus to meet our educators."
      primaryAction={{ label: "Apply Online Now", href: "/admissions#apply" }}
      secondaryAction={{ label: "Contact & Book a Visit", href: "/contact" }}
      variant="crimson"
    />
  );
}
