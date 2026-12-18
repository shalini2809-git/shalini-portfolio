"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  ImageIcon,
  Info,
  X,
} from "lucide-react";
import { PROJECT_AREAS, ProjectArea } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

function LabArtwork({ id }: { id: string }) {
  // Unique abstract procedural computational graphics per domain (no fake screenshots)
  if (id === "business-ai") {
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full opacity-75" aria-hidden="true">
        <g stroke="#00D9FF" strokeOpacity="0.35" strokeWidth="1">
          {[32, 80, 128, 176, 224, 272].map((x) => (
            <line key={x} x1={x} y1="16" x2={x} y2="104" />
          ))}
          <polyline fill="none" stroke="#00D9FF" strokeOpacity="0.9" strokeWidth="1.5" points="32,88 80,72 128,54 176,62 224,38 272,26" />
          <polyline fill="none" stroke="#7955FF" strokeOpacity="0.65" strokeWidth="1" points="32,96 80,82 128,74 176,48 224,56 272,34" />
        </g>
        {[[32,88],[80,72],[128,54],[176,62],[224,38],[272,26]].map(([cx,cy], i) => (
          <rect key={i} x={cx-3} y={cy-3} width="6" height="6" fill="#F2F5FA" />
        ))}
      </svg>
    );
  }
  if (id === "agriculture-ai") {
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full opacity-75" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M0 ${22 + i * 16} Q 80 ${10 + i * 14}, 160 ${24 + i * 15} T 320 ${18 + i * 15}`}
            fill="none"
            stroke={i % 2 === 0 ? "#00D9FF" : "#176BFF"}
            strokeOpacity={0.22 + i * 0.1}
            strokeWidth="1.2"
          />
        ))}
      </svg>
    );
  }
  if (id === "production-management") {
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full opacity-80" aria-hidden="true">
        <g stroke="#C8D5E0" strokeOpacity="0.35" strokeWidth="1">
          <line x1="48" y1="60" x2="112" y2="30" />
          <line x1="48" y1="60" x2="112" y2="90" />
          <line x1="112" y1="30" x2="188" y2="60" />
          <line x1="112" y1="90" x2="188" y2="60" />
          <line x1="188" y1="60" x2="268" y2="60" stroke="#00D9FF" strokeOpacity="0.8" />
        </g>
        {[[36,48],[100,18],[100,78],[176,48],[256,48]].map(([x,y], i) => (
          <rect key={i} x={x} y={y} width="24" height="24" fill="#080D17" stroke={i === 4 ? "#00D9FF" : "#7955FF"} strokeWidth="1.2" />
        ))}
      </svg>
    );
  }
  if (id === "travel-ai") {
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full opacity-80" aria-hidden="true">
        <path d="M24 92 C 95 22, 185 102, 296 28" fill="none" stroke="#00D9FF" strokeWidth="1.4" strokeDasharray="4 4" />
        <path d="M24 72 C 110 108, 210 12, 296 58" fill="none" stroke="#7955FF" strokeOpacity="0.7" strokeWidth="1.2" />
        <circle cx="24" cy="92" r="4" fill="#F2F5FA" />
        <circle cx="158" cy="60" r="3" fill="#00D9FF" />
        <circle cx="296" cy="28" r="4" fill="#7955FF" />
      </svg>
    );
  }
  if (id === "llm-workflows") {
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full opacity-80" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 12 }).map((__, c) => {
            const alpha = 0.08 + (((r * 19 + c * 31) % 10) / 10) * 0.65;
            const col = (r + c) % 3 === 0 ? "#00D9FF" : (r + c) % 3 === 1 ? "#176BFF" : "#7955FF";
            return (
              <rect key={`${r}-${c}`} x={28 + c * 22} y={14 + r * 15} width="16" height="10" fill={col} fillOpacity={alpha} />
            );
          })
        )}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 120" className="h-full w-full opacity-80" aria-hidden="true">
      <g stroke="#00D9FF" strokeOpacity="0.45" strokeWidth="1">
        <path d="M40 30 H120 V60 H200 V30 H280" fill="none" />
        <path d="M40 90 H160 V60 H280" fill="none" stroke="#7955FF" />
      </g>
      {[[40,30],[120,60],[200,30],[280,30],[40,90],[160,60],[280,60]].map(([cx,cy], i) => (
        <rect key={i} x={cx-4} y={cy-4} width="8" height="8" fill="#080D17" stroke="#F2F5FA" strokeWidth="1.2" />
      ))}
    </svg>
  );
}

function TiltCard({
  project,
  onSelect,
  index,
}: {
  project: ProjectArea;
  onSelect: () => void;
  index: number;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 11,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <button
        type="button"
        onClick={onSelect}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="glass-panel glass-panel-hover group relative flex h-full w-full flex-col overflow-hidden border-t-2 border-t-[#151D29] p-6 text-left transition-transform duration-200 ease-out hover:border-t-[#00D9FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] sm:p-7"
      >
        {/* Procedural Computational Laboratory Display */}
        <div className="relative mb-6 flex h-36 w-full flex-col justify-between overflow-hidden border border-[#C8D5E0]/12 bg-[#030407] p-4">
          <div className="pointer-events-none absolute inset-0 neural-fiducial opacity-45" />
          <div className="pointer-events-none absolute inset-0">
            <LabArtwork id={project.id} />
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#00D9FF]">
              LAB {project.index}
            </span>
            <span className="border border-[#C8D5E0]/20 bg-[#080D17]/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#C8D5E0]">
              {project.domain}
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#95A5B8]">
              <ImageIcon className="h-3 w-3 text-[#5B6B7F]" />
              Preview slot ready
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#C8D5E0] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00D9FF]" />
          </div>
        </div>

        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-blue-300/80">
          {project.statusLabel}
        </span>

        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-sky-200">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
          {project.overview}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </button>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectArea | null>(null);

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden border-t border-white/[0.06] bg-void"
    >
      <div className="pointer-events-none absolute left-0 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-blue-700/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          eyebrow="Project Showcase"
          title="Documented AI Domains & Solution Areas."
          description="These represent documented exploration and application areas across Business, Agriculture, Production Management, Travel, LLM workflows, and AI automation — structured so full verified case studies, screenshots, and repository links can be added anytime."
        />

        <div className="mb-10 flex items-start gap-3 rounded-2xl border border-blue-400/20 bg-blue-500/[0.05] px-5 py-3.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
          <span>
            Integrity note: Presented transparently as documented experience areas,
            not fabricated deployed client products. Select any card to view its
            case-study template and update fields in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-sky-200">
              src/data/profile.ts
            </code>
            .
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {PROJECT_AREAS.map((project, idx) => (
            <TiltCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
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
            aria-labelledby="project-modal-title"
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
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-3 flex items-center gap-2.5">
                <span className="font-mono text-xs text-sky-400">
                  {selected.index}
                </span>
                <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                  {selected.statusLabel}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="pr-10 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                {selected.title}
              </h3>

              {/* Screenshot Placeholder */}
              <div className="mt-6 flex h-44 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/20 bg-[#040915]/80 text-center">
                <ImageIcon className="mb-2 h-6 w-6 text-slate-500" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Project Screenshot Slot
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  Drop verified image assets into public/images/
                </span>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
                <div>
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Overview
                  </span>
                  <p>{selected.overview}</p>
                </div>

                <div>
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Problem Statement
                  </span>
                  <p className="text-slate-400">{selected.problemStatement}</p>
                </div>

                <div>
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selected.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Implementation Details
                  </span>
                  <p className="text-slate-400">{selected.implementationNotes}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
                {selected.githubUrl ? (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white hover:border-blue-400/50"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    GitHub link pending
                  </span>
                )}

                {selected.liveUrl ? (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-blue-400/45 bg-blue-500/15 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-200 hover:border-sky-300"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live demo pending
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
