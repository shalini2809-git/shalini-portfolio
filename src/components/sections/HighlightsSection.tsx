"use client";

import { motion } from "framer-motion";
import { HIGHLIGHTS } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      className="section-padding relative overflow-hidden border-t border-[#C8D5E0]/10 bg-[#030407]"
    >
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#176BFF]/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="08"
          eyebrow="Highlights & Pillars"
          title="Defined by Purpose, Execution & Growth."
          description="Core professional themes reflected across leadership roles, internships, and applied technology work — grounded strictly in verified capabilities."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, idx) => {
            const isHeroTile = idx === 0;
            const accent =
              idx % 3 === 0
                ? "border-t-[#00D9FF]/80 text-[#00D9FF]"
                : idx % 3 === 1
                ? "border-t-[#176BFF]/80 text-[#176BFF]"
                : "border-t-[#7955FF]/80 text-[#7955FF]";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
                className={`glass-panel glass-panel-hover relative flex flex-col justify-between overflow-hidden border-t-2 p-7 ${accent.split(" ")[0]} ${
                  isHeroTile ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-medium tracking-[0.2em] ${accent.split(" ")[1]}`}>
                    {item.index}
                  </span>
                  <span className="border border-[#C8D5E0]/15 bg-[#030407]/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#C8D5E0]">
                    {item.tag}
                  </span>
                </div>

                <div className="mt-8">
                  <h3
                    className={`font-display font-semibold tracking-tight text-[#F2F5FA] ${
                      isHeroTile ? "text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#95A5B8] sm:text-base">
                    {item.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
