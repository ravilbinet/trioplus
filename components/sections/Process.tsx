"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/motion";

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Energy line "charges up" as you scroll through the process
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils
        .toArray<HTMLElement>(".process-step")
        .forEach((step, i) => {
          gsap.fromTo(
            step,
            { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: step, start: "top 82%" },
            }
          );
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="section-pad relative">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Process"
          title="From first meeting to lifetime support"
          align="center"
          description="A disciplined six-stage delivery model. Order matters here — each stage is signed off before the next begins."
        />

        <div className="relative">
          {/* charging energy line */}
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2">
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-volt via-volt to-amber shadow-glow-sm"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <ol className="space-y-12">
            {PROCESS_STEPS.map((step, i) => (
              <li
                key={step.title}
                className={`process-step relative flex md:w-1/2 ${
                  i % 2 === 0
                    ? "md:pr-14 md:text-right"
                    : "md:ml-auto md:pl-14"
                } pl-12 md:pl-0 ${i % 2 !== 0 ? "md:!pl-14" : ""}`}
              >
                {/* node */}
                <span
                  className={`absolute top-1 grid h-8 w-8 place-items-center rounded-full border border-volt/50 bg-ink font-display text-xs font-bold text-volt ${
                    i % 2 === 0
                      ? "left-0 md:-right-4 md:left-auto"
                      : "left-0 md:-left-4"
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
