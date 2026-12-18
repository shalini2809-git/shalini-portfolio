"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Compass, Cpu, GraduationCap, Quote, Rocket } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";

const AboutCoreScene = dynamic(
  () => import("@/components/three/AboutCoreScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center sm:h-[400px] lg:h-[440px]">
        <div className="h-44 w-44 rounded-full bg-blue-500/15 blur-3xl" />
      </div>
    ),
  }
);

const PILLAR_ICONS = [Rocket, GraduationCap, Compass, Cpu];

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden border-t border-[#C8D5E0]/10 bg-[#080D17]"
    >
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[500px] w-[500px] rounded-full bg-[#00D9FF]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-[420px] w-[420px] rounded-full bg-[#7955FF]/[0.07] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={PROFILE.about.headline}
          description={PROFILE.about.lead}
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-[1.78] text-slate-300/95 sm:text-[1.0625rem]">
              {PROFILE.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Philosophy Highlight Block */}
            <div className="glass-panel relative mt-9 overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-500/15 blur-2xl" />
              <Quote className="mb-3 h-6 w-6 text-sky-400/80" />
              <p className="font-display text-xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-2xl">
                &ldquo;{PROFILE.philosophy}&rdquo;
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="h-[1px] w-8 bg-blue-400/60" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  Core Mission · {PROFILE.mission}
                </span>
              </div>
            </div>

            {/* Identity Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.about.pillars.map((pillar, i) => {
                const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: i * 0.07,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-sky-300">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="font-display text-base font-medium text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* 3D Innovation & Knowledge Artifact */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.18)_0%,transparent_65%)]" />
              <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  Interactive 3D Core
                </span>
                <span className="font-mono text-[10px] text-sky-400">
                  Knowledge · AI · Impact
                </span>
              </div>

              <SceneErrorBoundary
                fallback={
                  <div className="flex h-[340px] items-center justify-center">
                    <div className="h-40 w-40 rounded-full border border-blue-400/30 bg-blue-500/10 blur-xl" />
                  </div>
                }
              >
                <AboutCoreScene />
              </SceneErrorBoundary>

              {/* Core Interests tags */}
              <div className="relative z-10 border-t border-white/[0.08] pt-4">
                <span className="mb-3 block font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
                  Core Professional Interests
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PROFILE.coreInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-blue-400/35 hover:text-white"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
