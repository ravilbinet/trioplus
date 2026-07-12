"use client";

import { REASONS } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import { Reveal, SectionHeading } from "@/components/ui/motion";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad relative">
      {/* subtle grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:48px_48px] opacity-60"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The partner facilities call when downtime is not an option"
          align="center"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal key={r.title} delay={(i % 4) * 0.08}>
                <GlassCard
                  className="h-full p-6 text-center"
                  glowColor={
                    i % 4 === 3
                      ? "rgba(255, 212, 0, 0.12)"
                      : "rgba(0, 212, 255, 0.15)"
                  }
                >
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-volt/30 text-volt transition-transform duration-500 group-hover:scale-110">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {r.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
