"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Briefcase, CheckCircle2, Info, X } from "lucide-react";
import { EXPERIENCES, ExperienceItem } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ExperienceItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 55%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      className="section-padding relative overflow-hidden border-t border-[#C8D5E0]/10 bg-[#030407]"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-[#176BFF]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute left-0 bottom-1/4 h-[460px] w-[460px] rounded-full bg-[#7955FF]/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          eyebrow="Professional Journey"
          title="A Career Timeline Built Through Practice & Leadership."
          description="Select any milestone along the timeline to inspect role details, focus areas, and profile documentation notes."
        />

        {/* Scroll-driven Interactive Timeline */}
        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* Central neural pathway spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[1px] bg-[#151D29] md:left-1/2 md:-translate-x-1/2"
          >
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: "top" }}
              className="h-full w-full bg-gradient-to-b from-[#00D9FF] via-[#176BFF] to-[#7955FF] shadow-[0_0_18px_rgba(0,217,255,0.75)]"
            />
          </div>

          <div className="space-y-8 md:space-y-12">
            {EXPERIENCES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12"
                >
                  {/* Diamond metallic computational node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-8 z-10 flex h-3.5 w-3.5 -translate-x-1/2 rotate-45 items-center justify-center border border-[#00D9FF] bg-[#030407] shadow-[0_0_14px_rgba(0,217,255,0.85)] md:left-1/2"
                  >
                    <span className="h-1 w-1 bg-[#F2F5FA]" />
                  </div>

                  {/* Card wrapper alternating sides on desktop */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-5 md:text-right"
                        : "md:col-start-2 md:pl-5 md:text-left"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="glass-panel glass-panel-hover group w-full border-t-2 border-t-[#151D29] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-t-[#00D9FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                    >
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 ${
                          isLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="inline-flex items-center border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#00D9FF]">
                          {item.period}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5B6B7F]">
                          {item.category}
                        </span>
                      </div>

                      <h3
                        className={`mt-4 font-display text-lg font-semibold tracking-tight text-[#F2F5FA] transition-colors group-hover:text-[#00D9FF] sm:text-xl ${
                          isLeft ? "md:text-right" : ""
                        }`}
                      >
                        {item.organization}
                      </h3>

                      <p
                        className={`mt-1 font-display text-sm font-medium text-[#C8D5E0] ${
                          isLeft ? "md:text-right" : ""
                        }`}
                      >
                        {item.role}
                      </p>

                      <p
                        className={`mt-3 text-sm leading-relaxed text-[#95A5B8] ${
                          isLeft ? "md:text-right" : ""
                        }`}
                      >
                        {item.shortContext}
                      </p>

                      <div
                        className={`mt-5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8D5E0] transition-colors group-hover:text-[#00D9FF] ${
                          isLeft ? "md:justify-end" : "justify-start"
                        }`}
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Milestone Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="milestone-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border-slate-200/20 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close detail panel"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-sky-300">
                <Briefcase className="h-3.5 w-3.5" />
                {selected.period}
              </div>

              <h3
                id="milestone-modal-title"
                className="pr-10 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                {selected.organization}
              </h3>
              <p className="mt-1 font-display text-base font-medium text-sky-300">
                {selected.role}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selected.shortContext}
              </p>

              <div className="mt-6">
                <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Focus Areas
                </span>
                <div className="flex flex-wrap gap-2">
                  {selected.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Documented Overview
                </span>
                {selected.details.map((line, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] p-4 text-xs leading-relaxed text-slate-300">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{selected.pdfNote}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
