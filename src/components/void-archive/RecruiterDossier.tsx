"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, FileText } from "lucide-react";
import { VOID_ARCHIVE } from "@/components/void-archive/data";

export function RecruiterDossier() {
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);

  const handleToggle = async () => {
    const next = !open;
    setOpen(next);
    if (next && available === null) {
      setChecking(true);
      try {
        const res = await fetch(VOID_ARCHIVE.dossierPath, { method: "HEAD" });
        setAvailable(res.ok);
      } catch {
        setAvailable(false);
      } finally {
        setChecking(false);
      }
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-12">
      <div className="border-t border-white/15 pt-16 sm:pt-20">
        <div className="relative overflow-hidden border border-white/20 bg-[#050507]">
          {/* Mechanically parting brushed-chrome shutters */}
          <motion.div
            animate={{ x: open ? "-94%" : "0%" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#00D9FF]/50 bg-gradient-to-r from-[#080D17] via-[#151D29] to-[#273448]"
          />
          <motion.div
            animate={{ x: open ? "94%" : "0%" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#7955FF]/50 bg-gradient-to-l from-[#080D17] via-[#151D29] to-[#273448]"
          />

          {/* Sealed Shutter Front Trigger */}
          {!open && (
            <div className="relative z-30 flex flex-col items-start justify-between gap-6 px-8 py-12 sm:flex-row sm:items-center sm:px-12 sm:py-16">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-300">
                  SECTION 06 / RECRUITER ACCESS
                </span>
                <h3 className="mt-3 font-display text-2xl font-light tracking-[0.12em] text-white sm:text-4xl">
                  PROFESSIONAL DOSSIER / PDF
                </h3>
              </div>

              <button
                type="button"
                onClick={handleToggle}
                className="group inline-flex shrink-0 items-center gap-3 border border-white bg-black px-8 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-white transition-all duration-300 hover:bg-white hover:text-black"
              >
                <span>ACCESS RESUME</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}

          {/* Interior Vault Revealed When Shutters Open */}
          {open && (
            <div className="relative z-10 px-8 py-12 sm:px-14 sm:py-16">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-start">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-400">
                    <FileText className="h-4 w-4 text-white" />
                    <span>PROFESSIONAL DOSSIER / PDF</span>
                  </div>

                  {checking ? (
                    <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300">
                      VERIFYING ARCHIVAL DOCUMENT...
                    </p>
                  ) : available ? (
                    <>
                      <h4 className="mt-4 font-display text-2xl font-light text-white sm:text-3xl">
                        Verified Resume Ready for Inspection.
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        Open or download the original four-page professional
                        profile PDF directly from the archive.
                      </p>
                      <div className="mt-7 flex flex-wrap gap-3">
                        <a
                          href={VOID_ARCHIVE.dossierPath}
                          download
                          className="inline-flex items-center gap-2 bg-white px-6 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-black hover:bg-zinc-200"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>DOWNLOAD PDF</span>
                        </a>
                        <a
                          href={VOID_ARCHIVE.dossierPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white hover:border-white"
                        >
                          <span>VIEW IN TAB</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <h4 className="mt-4 font-display text-2xl font-light text-white sm:text-3xl">
                        Original PDF Awaiting Attachment.
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        Per archive integrity rules, no resume has been
                        fabricated. Place the actual four-page profile PDF at{" "}
                        <code className="border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-xs text-white">
                          public/documents/shalini-resume.pdf
                        </code>{" "}
                        and this metallic vault will unlock live download
                        automatically.
                      </p>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleToggle}
                  className="shrink-0 border border-white/25 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-300 transition-colors hover:border-white hover:text-white"
                >
                  SEAL VAULT
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
