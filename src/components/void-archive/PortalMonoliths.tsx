"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { VOID_PORTALS, VoidPortal } from "@/components/void-archive/data";

function PortalStructure({
  portal,
  onSelect,
}: {
  portal: VoidPortal;
  onSelect: (p: VoidPortal) => void;
}) {
  // Each portal intentionally uses a distinct architectural silhouette & motion grammar
  const commonBtn =
    "group relative w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer";

  if (portal.variant === "slit") {
    // PORTAL 001 — Vertical Metallic Opening
    return (
      <div className="flex w-full justify-start">
        <button
          type="button"
          onClick={() => onSelect(portal)}
          className={`${commonBtn} max-w-2xl`}
        >
          <div className="relative h-60 w-full overflow-hidden bg-[#060608] sm:h-72">
            {/* Twin sliding obsidian shutters */}
            <div className="absolute inset-y-0 left-0 w-1/2 border-r border-white/15 bg-gradient-to-r from-[#09090b] to-[#151519] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-8" />
            <div className="absolute inset-y-0 right-0 w-1/2 border-l border-white/15 bg-gradient-to-l from-[#09090b] to-[#151519] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-8" />
            {/* Central luminous white seam */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_32px_6px_rgba(255,255,255,0.65)] transition-all duration-700 group-hover:w-20 group-hover:opacity-95" />
            {/* Content layer */}
            <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-10">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-zinc-400">
                <span>{portal.code}</span>
                <span>{portal.coordinate}</span>
              </div>
              <div className="mix-blend-difference">
                <span className="block font-mono text-[9px] tracking-[0.28em] text-zinc-300">
                  {portal.architectureNote}
                </span>
                <h3 className="mt-2 font-display text-3xl font-light tracking-[0.06em] text-white sm:text-5xl">
                  {portal.label}
                </h3>
                <p className="mt-2 font-mono text-xs text-zinc-200 sm:text-sm">
                  {portal.displayValue}
                </p>
              </div>
            </div>
          </div>
        </button>
      </div>
    );
  }

  if (portal.variant === "plate") {
    // PORTAL 002 — Suspended Chrome Plate
    return (
      <div className="flex w-full justify-end">
        <button
          type="button"
          onClick={() => onSelect(portal)}
          className={`${commonBtn} max-w-xl`}
        >
          <div className="relative border-b-2 border-t border-white/50 bg-gradient-to-br from-[#e4e4e7] via-[#71717a] to-[#18181b] px-7 py-11 text-black shadow-[0_40px_100px_rgba(0,0,0,0.85)] transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:from-white group-hover:via-[#a1a1aa] group-hover:to-[#27272a] sm:px-10 sm:py-14">
            <div className="flex items-center justify-between font-mono text-[10px] font-medium tracking-[0.26em] text-zinc-900">
              <span>{portal.code}</span>
              <span>{portal.architectureNote}</span>
            </div>
            <h3 className="mt-8 font-display text-3xl font-semibold tracking-[0.08em] text-black sm:text-5xl">
              {portal.label}
            </h3>
            <div className="mt-6 flex items-center justify-between border-t border-black/25 pt-4 font-mono text-xs text-zinc-950 sm:text-sm">
              <span>{portal.displayValue}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </div>
        </button>
      </div>
    );
  }

  if (portal.variant === "tunnel") {
    // PORTAL 003 — Tunnel of Light (concentric rectangular depth planes)
    return (
      <div className="flex w-full justify-center">
        <button
          type="button"
          onClick={() => onSelect(portal)}
          className={`${commonBtn} max-w-3xl`}
        >
          <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-black sm:h-72">
            {[0, 1, 2, 3, 4].map((ring) => (
              <div
                key={ring}
                style={{
                  inset: `${ring * 11}% ${ring * 8}%`,
                  opacity: 0.14 + ring * 0.15,
                }}
                className="pointer-events-none absolute border border-white transition-all duration-700 ease-out group-hover:scale-[1.035] group-hover:border-white/95"
              />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.2)_0%,transparent_60%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-10 px-6 text-center">
              <span className="font-mono text-[10px] tracking-[0.28em] text-zinc-400">
                {portal.code} · {portal.architectureNote}
              </span>
              <h3 className="mt-3 font-display text-3xl font-light tracking-[0.14em] text-white sm:text-5xl">
                {portal.label}
              </h3>
              <p className="mt-3 font-mono text-[11px] text-zinc-300 sm:text-xs">
                {portal.displayValue}
              </p>
            </div>
          </div>
        </button>
      </div>
    );
  }

  if (portal.variant === "frame") {
    // PORTAL 004 — Floating Architectural Frame (open corner joinery)
    return (
      <div className="flex w-full justify-start lg:pl-16">
        <button
          type="button"
          onClick={() => onSelect(portal)}
          className={`${commonBtn} max-w-2xl`}
        >
          <div className="relative px-8 py-12 sm:px-12 sm:py-14">
            {/* Open brutalist structural corner brackets */}
            <span className="absolute left-0 top-0 h-14 w-[2px] bg-white transition-all duration-500 group-hover:h-full" />
            <span className="absolute left-0 top-0 h-[2px] w-20 bg-white transition-all duration-500 group-hover:w-full" />
            <span className="absolute bottom-0 right-0 h-14 w-[2px] bg-white transition-all duration-500 group-hover:h-full" />
            <span className="absolute bottom-0 right-0 h-[2px] w-20 bg-white transition-all duration-500 group-hover:w-full" />

            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-zinc-500">
              <span>{portal.code}</span>
              <span>{portal.architectureNote}</span>
            </div>
            <h3 className="mt-6 font-display text-2xl font-medium tracking-[0.06em] text-white sm:text-4xl">
              {portal.label}
            </h3>
            <p className="mt-3 font-mono text-xs tracking-[0.08em] text-zinc-300 sm:text-sm">
              {portal.displayValue}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400 transition-colors group-hover:text-white">
              <span>{portal.actionLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </button>
      </div>
    );
  }

  if (portal.variant === "stone") {
    // PORTAL 005 — Rotating Black Stone Structure
    return (
      <div className="flex w-full justify-end lg:pr-12">
        <button
          type="button"
          onClick={() => onSelect(portal)}
          className={`${commonBtn} max-w-xl`}
          style={{ perspective: 1200 }}
        >
          <div className="relative bg-[#070709] p-8 ring-1 ring-white/15 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotateY(-8deg)_rotateX(3deg)] group-hover:bg-[#0d0d10] group-hover:ring-white/55 group-hover:[transform:rotateY(0deg)_rotateX(0deg)] sm:p-12">
            {/* Internal architectural cut-out line */}
            <div className="pointer-events-none absolute right-6 top-6 h-16 w-[1px] bg-gradient-to-b from-white/60 to-transparent" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            <span className="font-mono text-[10px] tracking-[0.26em] text-zinc-500">
              {portal.code} — {portal.architectureNote}
            </span>
            <h3 className="mt-7 font-display text-3xl font-semibold tracking-[0.14em] text-white sm:text-5xl">
              {portal.label}
            </h3>
            <p className="mt-3 font-mono text-xs text-zinc-300 sm:text-sm">
              {portal.displayValue}
            </p>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-zinc-500">
              {portal.detailText}
            </p>
          </div>
        </button>
      </div>
    );
  }

  // PORTAL 006 — Luminous Doorway
  return (
    <div className="flex w-full justify-center pt-4">
      <button
        type="button"
        onClick={() => onSelect(portal)}
        className={`${commonBtn} max-w-md`}
      >
        <div className="relative flex h-[340px] w-full flex-col items-center justify-end overflow-hidden border-t border-white/60 bg-gradient-to-b from-white/[0.18] via-white/[0.04] to-black px-8 pb-10 text-center transition-all duration-700 group-hover:from-white/[0.28] sm:h-[380px]">
          {/* Floor reflection threshold */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/[0.14] to-transparent" />
          <div className="pointer-events-none absolute top-0 h-40 w-[2px] bg-gradient-to-b from-white via-white/40 to-transparent shadow-[0_0_28px_rgba(255,255,255,0.8)]" />
          <div className="relative z-10">
            <span className="font-mono text-[10px] tracking-[0.28em] text-zinc-300">
              {portal.code}
            </span>
            <h3 className="mt-3 font-display text-3xl font-light tracking-[0.16em] text-white sm:text-4xl">
              {portal.label}
            </h3>
            <p className="mt-3 font-mono text-xs tracking-[0.06em] text-zinc-200">
              {portal.displayValue}
            </p>
            <span className="mt-6 inline-block border-b border-white/40 pb-1 font-mono text-[9px] uppercase tracking-[0.26em] text-zinc-300 transition-colors group-hover:border-white group-hover:text-white">
              {portal.architectureNote}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

export function PortalMonoliths() {
  const [active, setActive] = useState<VoidPortal | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-14">
      <div className="mb-20 flex flex-col items-start justify-between gap-4 border-b border-[#00D9FF]/25 pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#00D9FF]">
            CONNECTION MATRIX / SPATIAL CHANNELS
          </span>
          <h3 className="mt-3 font-display text-2xl font-light tracking-[0.06em] text-[#F2F5FA] sm:text-4xl">
            SIX COMMUNICATION DIMENSIONS
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#95A5B8]">
          SELECT ANY STRUCTURE TO EXPAND
        </span>
      </div>

      {/* Asymmetric Museum Sequence — NOT a grid */}
      <div className="space-y-20 sm:space-y-28">
        {VOID_PORTALS.map((portal, idx) => (
          <motion.div
            key={portal.id}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <PortalStructure portal={portal} onSelect={setActive} />
          </motion.div>
        ))}
      </div>

      {/* Expanded Monochrome Architectural Overlay */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActive(null);
              setCopied(false);
            }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="void-portal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scaleY: 0.88, y: 18 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.92, y: 10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-white/25 bg-[#050507] p-8 sm:p-12"
            >
              {/* Razor top highlight bar */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />

              <button
                type="button"
                onClick={() => {
                  setActive(null);
                  setCopied(false);
                }}
                aria-label="Close portal view"
                className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center border border-white/20 text-zinc-300 transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-mono text-[10px] tracking-[0.3em] text-zinc-500">
                {active.code} · {active.architectureNote}
              </div>

              <h4
                id="void-portal-modal-title"
                className="mt-5 font-display text-3xl font-light tracking-[0.1em] text-white sm:text-5xl"
              >
                {active.label}
              </h4>

              <div className="mt-8 border-y border-white/15 py-6">
                <span className="block font-mono text-[9px] uppercase tracking-[0.26em] text-zinc-500">
                  VERIFIED ADDRESS
                </span>
                <p className="mt-2 break-all font-mono text-base text-white sm:text-xl">
                  {active.displayValue}
                </p>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-zinc-400">
                {active.detailText}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={active.href}
                  target={active.external ? "_blank" : undefined}
                  rel={active.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center justify-center gap-2.5 bg-white px-7 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-black transition-colors hover:bg-zinc-200"
                >
                  <span>{active.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(active.copyValue)}
                  className="inline-flex items-center justify-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY CHANNEL</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
