"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, FileCheck2, Info, X } from "lucide-react";
import { CERTIFICATIONS, CertificationItem } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CertificationsSection() {
  const [selected, setSelected] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      className="section-padding relative overflow-hidden border-t border-[#C8D5E0]/10 bg-[#080D17]"
    >
      <div className="pointer-events-none absolute right-1/4 top-16 h-[420px] w-[420px] rounded-full bg-[#7955FF]/[0.08] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="07"
          eyebrow="Certifications & Learning"
          title="Continuous Professional Development."
          description="Certifications and workshops documented in the profile. Certificate previews, issuers, and credential identifiers can be attached cleanly once original files are supplied."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => setSelected(cert)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.55 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover group relative flex h-full flex-col p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              {/* Neural archive corner fiducials */}
              <span className="pointer-events-none absolute -left-[1px] -top-[1px] h-3.5 w-3.5 border-l-2 border-t-2 border-[#00D9FF]/70" />
              <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-3.5 w-3.5 border-b-2 border-r-2 border-[#7955FF]/70" />

              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center border border-[#C8D5E0]/20 bg-[#030407] text-[#00D9FF]">
                  <Award className="h-5 w-5" />
                </span>
                <span className="border border-[#C8D5E0]/15 bg-[#030407]/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#C8D5E0]">
                  {cert.type}
                </span>
              </div>

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#5B6B7F]">
                ARCHIVE · 0{idx + 1}
              </span>

              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#F2F5FA] transition-colors group-hover:text-[#00D9FF]">
                {cert.title}
              </h3>

              {cert.entryNote && (
                <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7955FF]">
                  {cert.entryNote}
                </span>
              )}

              <p className="mt-4 flex-1 text-xs leading-relaxed text-[#5B6B7F]">
                {cert.issuerPlaceholder}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#C8D5E0]/10 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#95A5B8] transition-colors group-hover:text-[#00D9FF]">
                <span>Preview Slot</span>
                <FileCheck2 className="h-4 w-4" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate Modal Preview */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/78 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-[2rem] border-slate-200/20 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                {selected.type}
                {selected.entryNote ? ` · ${selected.entryNote}` : ""}
              </span>

              <h3
                id="cert-modal-title"
                className="mt-4 pr-10 font-display text-2xl font-semibold tracking-tight text-white"
              >
                {selected.title}
              </h3>

              <div className="mt-6 flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/20 bg-[#040915]/80 p-6 text-center">
                <Award className="mb-3 h-7 w-7 text-slate-500" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Certificate File Preview Slot
                </p>
                <p className="mt-1.5 max-w-xs text-xs text-slate-500">
                  Attach the original certificate PDF or image by setting{" "}
                  <code className="text-sky-300">fileUrl</code> in{" "}
                  <code className="text-sky-300">src/data/profile.ts</code>.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                    Issuer
                  </span>
                  <span className="mt-1 block text-slate-300">
                    {selected.issuerPlaceholder}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                    Issue Date &amp; ID
                  </span>
                  <span className="mt-1 block text-slate-300">
                    {selected.datePlaceholder} · {selected.credentialPlaceholder}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <Info className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>No issuers, dates, or credential IDs have been fabricated.</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
