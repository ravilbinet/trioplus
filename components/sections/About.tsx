"use client";

import Image from "next/image";
import { Target, Eye } from "lucide-react";
import { TIMELINE, VALUES, STATS } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import { Counter, Reveal, SectionHeading } from "@/components/ui/motion";

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-navy/30">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Us"
          title="Eighteen years of electricity, discipline and trust"
          description="TRIOPLUSAUTOMATION is an electrical engineering and industrial automation company serving factories, hospitals, commercial buildings and energy plants across the region."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — photo + stats */}
          <div>
            <Reveal>
              <div className="glass relative aspect-[4/3] overflow-hidden rounded-2xl">
                {/* Professional photography placeholder */}
                <Image
                  src="/about/team.jpg"
                  alt="TRIOPLUSAUTOMATION engineering team inspecting an electrical panel"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority={false}
                />
                <div className="absolute inset-0 grid place-items-center bg-gradient-to-t from-ink/80 to-transparent">
                  <span className="text-sm text-muted">
                    [ Professional team photo ]
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.1}>
                  <div className="glass rounded-xl p-4 text-center">
                    <Counter
                      value={s.value}
                      suffix={s.suffix}
                      decimals={s.decimals ?? 0}
                      className="font-display text-2xl font-bold text-volt md:text-3xl"
                    />
                    <p className="mt-1 text-xs text-muted">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right — mission, vision, values */}
          <div className="space-y-6">
            <Reveal>
              <GlassCard className="p-7">
                <div className="flex items-center gap-3">
                  <Target size={20} className="text-amber" />
                  <h3 className="font-display text-xl font-semibold">
                    Our Mission
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  To deliver electrical and automation systems so reliable that
                  our clients forget they exist — engineered with precision,
                  installed with discipline, supported for life.
                </p>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.1}>
              <GlassCard className="p-7">
                <div className="flex items-center gap-3">
                  <Eye size={20} className="text-amber" />
                  <h3 className="font-display text-xl font-semibold">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  To be the region&apos;s most trusted engineering partner for
                  the electrified, automated and energy-smart industry of the
                  next decade.
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {VALUES.map((v) => (
                  <div key={v.title} className="glass rounded-xl p-5">
                    <h4 className="font-display text-sm font-semibold text-volt">
                      {v.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <Reveal>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Milestones
            </h3>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.1}>
                <div className="relative border-l border-white/10 pl-5 md:border-l-0 md:border-t md:pl-0 md:pt-6">
                  <span className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-amber md:-top-[5px] md:left-0" />
                  <span className="font-display text-lg font-bold text-volt">
                    {t.year}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t.event}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
