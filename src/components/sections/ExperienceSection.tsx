"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Building2, Sparkles } from "lucide-react";
import { EXPERIENCES, ExperienceCategory } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

type FilterMode = "all" | ExperienceCategory;

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: "all", label: "All Roles" },
  { id: "leadership", label: "Leadership" },
  { id: "internship", label: "Internships" },
  { id: "simulation", label: "Job Simulations" },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterMode>("all");

  const visibleItems =
    filter === "all"
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.category === filter);

  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden border-t border-[#C8D5E0]/10 bg-[#080D17]"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="03"
            eyebrow="Experience Matrix"
            title="Leadership & Applied Technical Exposure."
            description="A structured view across entrepreneurial leadership, AI and Data Science internships, and virtual analytics simulations."
          />

          {/* Interactive Filter Controls */}
          <div className="mb-10 flex flex-wrap gap-2 lg:mb-16">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                    active
                      ? "border-[#00D9FF] bg-[#00D9FF]/12 text-[#F2F5FA] shadow-[0_0_20px_rgba(0,217,255,0.22)]"
                      : "border-[#C8D5E0]/15 bg-[#030407]/60 text-[#95A5B8] hover:border-[#C8D5E0]/40 hover:text-[#F2F5FA]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const Icon =
              item.category === "leadership"
                ? Building2
                : item.category === "simulation"
                ? Sparkles
                : Briefcase;

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass-panel glass-panel-hover flex h-full flex-col p-6 sm:p-7"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#95A5B8]">
                    {item.period}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-[#F2F5FA]">
                  {item.organization}
                </h3>
                <p className="mt-1 font-display text-sm font-medium text-[#00D9FF]">
                  {item.role}
                </p>

                <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#95A5B8]">
                  {item.shortContext}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#C8D5E0]/10 pt-4">
                  {item.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="border border-[#C8D5E0]/14 bg-[#030407]/60 px-2.5 py-1 font-mono text-[10px] text-[#C8D5E0]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
