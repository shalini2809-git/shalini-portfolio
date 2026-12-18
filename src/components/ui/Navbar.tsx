"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { scrollToSection } from "@/components/ui/SmoothScroll";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const viewportMid = window.scrollY + window.innerHeight * 0.34;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= viewportMid) {
          setActiveId(item.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    setActiveId(id);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#C8D5E0]/12 bg-[#030407]/85 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleNav("home")}
            className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]/70"
            aria-label="Go to top — Shalini B"
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-[#C8D5E0]/22 bg-[#080D17] transition-all duration-300 group-hover:border-[#00D9FF]/70 group-hover:shadow-[0_0_24px_rgba(0,217,255,0.28)]">
              <span className="pointer-events-none absolute -left-[1px] -top-[1px] h-2 w-2 border-l border-t border-[#00D9FF]" />
              <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-2 w-2 border-b border-r border-[#7955FF]" />
              <span className="font-display text-xs font-semibold tracking-[0.14em] text-[#F2F5FA]">
                {PROFILE.monogram}
              </span>
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="font-display text-sm font-semibold tracking-[0.16em] text-[#F2F5FA]">
                SHALINI B
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#95A5B8]">
                NEURALVERSE · AI · VENTURE
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 border border-[#C8D5E0]/12 bg-[#080D17]/80 px-1.5 py-1 backdrop-blur-xl xl:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.14em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]/70 ${
                    isActive
                      ? "text-[#F2F5FA]"
                      : "text-[#95A5B8] hover:text-[#F2F5FA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 border-b border-[#00D9FF] bg-gradient-to-b from-[#176BFF]/18 to-[#00D9FF]/10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right action / mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNav("contact")}
              className="hidden items-center gap-1.5 border border-[#C8D5E0]/22 bg-[#080D17] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2F5FA] transition-all duration-300 hover:border-[#00D9FF]/70 hover:shadow-[0_0_24px_rgba(0,217,255,0.22)] md:inline-flex xl:hidden"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
            </button>

            <a
              href={PROFILE.contact.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 border border-[#C8D5E0]/18 bg-[#080D17]/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8D5E0] transition-all duration-300 hover:border-[#00D9FF]/60 hover:text-[#F2F5FA] xl:inline-flex"
            >
              Tech Spark
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#C8D5E0]/20 bg-[#080D17] text-[#F2F5FA] transition-colors hover:border-[#00D9FF]/60 xl:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Full-Screen Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#03050A]/96 px-6 pb-10 pt-24 backdrop-blur-2xl xl:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-radial-electric opacity-60" />
            <nav
              aria-label="Mobile navigation"
              className="relative z-10 flex flex-1 flex-col justify-center gap-1"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.3 }}
                    onClick={() => handleNav(item.id)}
                    className={`flex items-center justify-between border-b border-white/[0.07] py-3 text-left transition-colors ${
                      isActive ? "text-sky-300" : "text-slate-200 hover:text-white"
                    }`}
                  >
                    <span className="font-display text-2xl font-medium tracking-tight">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.contact.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300"
              >
                Tech Spark Academy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
