"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Code2, FileText, Workflow } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";

const SkillsUniverseScene = dynamic(
  () => import("@/components/three/SkillsUniverseScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center rounded-3xl border border-white/[0.08] bg-[#040812]/70 sm:h-[440px] lg:h-[500px]">
        <div className="h-36 w-36 rounded-full bg-blue-500/20 blur-3xl" />
      </div>
    ),
  }
);

const CATEGORY_ICONS = {
  ai: Brain,
  data: Code2,
  automation: Workflow,
  presentation: FileText,
} as const;

export function ExpertiseSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  return (
    <section
      id="expertise"
      className="section-padding relative overflow-hidden border-t border-[#C8D5E0]/10 bg-[#080D17]"
    >
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[520px] w-[520px] rounded-full bg-[#00D9FF]/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          eyebrow="Technical Expertise"
          title="An Interactive Technology Skills Universe."
          description="Capabilities organized across Artificial Intelligence, data engineering, automation workflows, and clear technical communication."
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
              activeCategory === "all"
                ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F2F5FA] shadow-[0_0_20px_rgba(0,217,255,0.22)]"
                : "border-[#C8D5E0]/15 bg-[#030407]/60 text-[#95A5B8] hover:border-[#C8D5E0]/40 hover:text-[#F2F5FA]"
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                  active
                    ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F2F5FA] shadow-[0_0_20px_rgba(0,217,255,0.22)]"
                    : "border-[#C8D5E0]/15 bg-[#030407]/60 text-[#95A5B8] hover:border-[#C8D5E0]/40 hover:text-[#F2F5FA]"
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* 3D Orbital Constellation */}
        <SceneErrorBoundary
          fallback={
            <div className="mb-8 rounded-3xl border border-white/10 bg-[#040812]/70 p-10 text-center font-mono text-xs text-slate-400">
              Interactive skill clusters displayed below.
            </div>
          }
        >
          <SkillsUniverseScene activeCategory={activeCategory} />
        </SceneErrorBoundary>

        {/* Structured Skill Clusters (Zero invented proficiency percentages) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id as keyof typeof CATEGORY_ICONS] ?? Brain;
            const dimmed = activeCategory !== "all" && activeCategory !== cat.id;

            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.55 }}
                onClick={() =>
                  setActiveCategory((prev) => (prev === cat.id ? "all" : cat.id))
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveCategory((prev) => (prev === cat.id ? "all" : cat.id));
                  }
                }}
                className={`glass-panel glass-panel-hover cursor-pointer rounded-3xl p-6 transition-all duration-300 sm:p-7 ${
                  dimmed ? "opacity-45 hover:opacity-85" : "opacity-100"
                } ${
                  activeCategory === cat.id
                    ? "border-blue-400/50 shadow-[0_0_40px_-14px_rgba(59,130,246,0.45)]"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-400/25 bg-blue-500/10 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-sky-400">
                        Domain 0{idx + 1}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {cat.label}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {cat.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-slate-100"
                    >
                      {skill}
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
