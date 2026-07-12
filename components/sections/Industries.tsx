"use client";

import { INDUSTRIES } from "@/lib/data";
import { SectionHeading } from "@/components/ui/motion";

export default function Industries() {
  const doubled = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section id="industries" className="section-pad !py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Industries"
          title="Sectors we serve"
          align="center"
          className="!mb-10"
        />
      </div>

      {/* Infinite marquee */}
      <div className="mask-fade-x relative overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 py-2 hover:[animation-play-state:paused]">
          {doubled.map((industry, i) => (
            <span
              key={`${industry}-${i}`}
              className="glass whitespace-nowrap rounded-full px-7 py-3.5 font-display text-sm font-semibold text-muted transition-colors hover:border-volt/40 hover:text-volt"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
