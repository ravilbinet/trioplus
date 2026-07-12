"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import { Reveal, SectionHeading } from "@/components/ui/motion";

export default function Services({ limit }: { limit?: number }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;

  return (
    <section id="services" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="Engineering that keeps industry running"
          description="From a single control panel to full plant automation — every service is delivered by certified engineers to IEC and ISO standards."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.slug} delay={(i % 4) * 0.08}>
                <GlassCard className="flex h-full flex-col p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-volt/10 text-volt transition-all duration-500 group-hover:rotate-6 group-hover:bg-volt group-hover:text-ink">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-volt opacity-80 transition-opacity group-hover:opacity-100"
                  >
                    Read More
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        {limit && (
          <Reveal className="mt-12 text-center">
            <Link href="/services" className="btn-ghost">
              View All {SERVICES.length} Services
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
