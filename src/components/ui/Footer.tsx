"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { scrollToSection } from "@/components/ui/SmoothScroll";

export function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-[#C8D5E0]/12 bg-[#030407] py-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00D9FF]/45 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          {/* Identity */}
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center border border-[#C8D5E0]/22 bg-[#080D17] font-display text-xs font-semibold tracking-[0.14em] text-[#F2F5FA]">
                <span className="pointer-events-none absolute -left-[1px] -top-[1px] h-2 w-2 border-l border-t border-[#00D9FF]" />
                {PROFILE.monogram}
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-[0.14em] text-[#F2F5FA]">
                  SHALINI B
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#95A5B8]">
                  {PROFILE.location}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#95A5B8]">
              &ldquo;{PROFILE.mission}&rdquo;
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[#00D9FF]/75">
              NEURALVERSE · BEYOND DATA. BEYOND INTELLIGENCE. BEYOND LIMITS.
            </p>
          </div>

          {/* Quick Nav */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2.5"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#95A5B8] transition-colors hover:text-[#00D9FF]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex h-11 w-fit items-center gap-2 border border-[#C8D5E0]/20 bg-[#080D17] px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2F5FA] transition-all duration-300 hover:border-[#00D9FF]/60 hover:text-[#00D9FF]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C8D5E0]/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] tracking-[0.12em] text-[#5B6B7F]">
            © {new Date().getFullYear()} Shalini B. All rights reserved.
          </p>
          <a
            href={PROFILE.contact.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#95A5B8] transition-colors hover:text-[#00D9FF]"
          >
            Tech Spark Academy
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
