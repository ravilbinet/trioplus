"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-pad relative bg-navy/30">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Work that carries real load"
          description="A selection of delivered projects across factories, hospitals, commercial buildings and energy plants."
        />

        {/* Category filter */}
        <Reveal className="mb-10 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full border px-4 py-2 font-display text-xs font-semibold transition-all duration-300",
                active === cat
                  ? "border-volt bg-volt text-ink shadow-glow-sm"
                  : "border-white/15 text-muted hover:border-volt/50 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass group relative overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* placeholder tint until real photos are added */}
                  <div className="absolute inset-0 grid place-items-center bg-gradient-to-t from-ink via-ink/40 to-transparent">
                    <span className="text-xs text-muted">
                      [ Project photo ]
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-amber px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wide text-ink">
                    {p.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-volt">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.description}
                  </p>
                  <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
                    <MapPin size={13} className="text-volt" />
                    {p.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
