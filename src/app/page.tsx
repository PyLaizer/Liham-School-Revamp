import { SITE_INFO } from "@/data/site";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-surface-warm px-6 py-24 text-center">
      <div className="max-w-2xl rounded-2xl border border-border-subtle bg-background p-10 shadow-sm">
        <span className="inline-block rounded-full bg-gold-soft px-4 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
          Est. {SITE_INFO.foundedYear} • Stage 1 Foundation
        </span>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          {SITE_INFO.name}
        </h1>
        <p className="mt-4 text-base text-muted italic">
          &ldquo;{SITE_INFO.motto}&rdquo;
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-medium">
          <span className="rounded-lg bg-navy px-3 py-1.5 text-white">
            Academic Navy
          </span>
          <span className="rounded-lg bg-crimson px-3 py-1.5 text-white">
            Heritage Crimson
          </span>
          <span className="rounded-lg bg-gold px-3 py-1.5 text-navy">
            Warm Gold
          </span>
        </div>
      </div>
    </main>
  );
}
