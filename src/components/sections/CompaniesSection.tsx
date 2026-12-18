"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { COMPANIES } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";

const CompanyEmblemScene = dynamic(
  () => import("@/components/three/CompanyEmblemScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[180px] items-center justify-center sm:h-[200px]">
        <div className="h-24 w-24 rounded-full bg-blue-500/20 blur-2xl" />
      </div>
    ),
  }
);

export function CompaniesSection() {
  return (
    <section
      id="companies"
      className="section-padding relative overflow-hidden border-t border-[#C8D5E0]/10 bg-[#030407]"
    >
      <div className="pointer-events-none absolute left-1/4 top-12 h-[420px] w-[520px] rounded-full bg-[#00D9FF]/[0.06] blur-[150px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-12 h-[420px] w-[520px] rounded-full bg-[#7955FF]/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          eyebrow="Companies & Leadership"
          title="Ventures Built Around Education & Innovation."
          description="Two distinct organizations reflecting a shared conviction: empower people through knowledge and build practical technology solutions."
          align="center"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {COMPANIES.map((company, idx) => {
            const isSpark = company.emblemType === "spark";
            return (
              <motion.article
                key={company.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`glass-panel glass-panel-hover group relative flex h-full flex-col overflow-hidden border-t-2 p-7 sm:p-10 ${
                  isSpark ? "border-t-[#00D9FF]/80" : "border-t-[#7955FF]/80"
                }`}
              >
                {/* Ambient computational glow */}
                <div
                  className={`pointer-events-none absolute -top-24 h-64 w-64 rounded-full blur-[100px] transition-opacity duration-500 group-hover:opacity-100 ${
                    isSpark
                      ? "-right-16 bg-[#00D9FF]/16 opacity-60"
                      : "-left-16 bg-[#7955FF]/18 opacity-60"
                  }`}
                />

                {/* Top Meta Row */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#C8D5E0]/12 pb-4">
                  <span
                    className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] ${
                      isSpark ? "text-[#00D9FF]" : "text-[#7955FF]"
                    }`}
                  >
                    {isSpark ? (
                      <Sparkles className="h-3.5 w-3.5" />
                    ) : (
                      <Layers className="h-3.5 w-3.5" />
                    )}
                    {company.role}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#95A5B8]">
                    {company.period}
                  </span>
                </div>

                {/* Procedural 3D Environment */}
                <div className="relative z-10 my-5 border border-[#C8D5E0]/10 bg-[#030407]/80">
                  <SceneErrorBoundary
                    fallback={
                      <div className="flex h-[190px] items-center justify-center sm:h-[210px]">
                        <span className="font-display text-3xl font-semibold tracking-widest text-[#5B6B7F]">
                          {isSpark ? "TSA" : "ZVX"}
                        </span>
                      </div>
                    }
                  >
                    <CompanyEmblemScene type={company.emblemType} />
                  </SceneErrorBoundary>
                  <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#5B6B7F]">
                    {isSpark ? "Neural Knowledge Lattice" : "Modular Systems Architecture"}
                  </span>
                </div>

                {/* Company Identity */}
                <div className="relative z-10 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    {company.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {company.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {company.description}
                  </p>

                  {/* Showcase Pillars */}
                  <div className="mt-6">
                    <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                      Key Focus Areas
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {company.pillars.map((pillar) => (
                        <span
                          key={pillar}
                          className="rounded-full border border-slate-200/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] text-slate-200 transition-colors group-hover:border-blue-400/30"
                        >
                          {pillar}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="relative z-10 mt-8 border-t border-white/[0.08] pt-5">
                  {company.website ? (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/15 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-200 transition-all duration-300 hover:border-sky-300 hover:bg-blue-500/25 hover:text-white"
                    >
                      <span>Visit {company.websiteLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Website link ready to add in profile.ts
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
