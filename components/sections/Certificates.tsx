"use client";

import { BadgeCheck } from "lucide-react";
import { CERTIFICATES } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui/motion";

export default function Certificates() {
  return (
    <section id="certificates" className="section-pad bg-navy/30 !py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certificates"
          title="Certified. Audited. Accountable."
          align="center"
          className="!mb-12"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CERTIFICATES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="glass group flex h-full flex-col items-center rounded-2xl p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-amber/40 hover:shadow-glow-amber">
                <BadgeCheck
                  size={28}
                  className="text-amber transition-transform duration-500 group-hover:scale-110"
                />
                <h3 className="mt-3 font-display text-base font-bold">
                  {c.title}
                </h3>
                <p className="mt-1 text-xs text-muted">{c.subtitle}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
