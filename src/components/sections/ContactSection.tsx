"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VOID_ARCHIVE } from "@/components/void-archive/data";
import { PortalMonoliths } from "@/components/void-archive/PortalMonoliths";
import { TransmissionInterface } from "@/components/void-archive/TransmissionInterface";
import { RecruiterDossier } from "@/components/void-archive/RecruiterDossier";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";

const VoidMonolithScene = dynamic(
  () => import("@/components/void-archive/VoidMonolithScene"),
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-black" />,
  }
);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const openingTextRef = useRef<HTMLDivElement>(null);
  const convergenceRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [simplified, setSimplified] = useState(false);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setSimplified(mobile || reduced);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Master scroll progress feeding the 3D monolith separation & convergence
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });

      // Opening typography cinematic entrance
      if (openingTextRef.current) {
        const els = openingTextRef.current.querySelectorAll("[data-va-reveal]");
        gsap.fromTo(
          els,
          { opacity: 0, y: 42, letterSpacing: "0.28em" },
          {
            opacity: 1,
            y: 0,
            letterSpacing: "0.14em",
            duration: 1.15,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: openingTextRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      // Convergence finale reveal
      if (convergenceRef.current) {
        const els = convergenceRef.current.querySelectorAll("[data-va-final]");
        gsap.fromTo(
          els,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: {
              trigger: convergenceRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }
    }, section);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full overflow-x-clip border-t border-[#C8D5E0]/10 bg-[#030407] text-[#F2F5FA]"
    >
      {/* Persistent Sticky 3D Infinite Void Architectural Background */}
      <div className="pointer-events-none sticky top-0 z-0 h-[100svh] w-full overflow-hidden bg-[#030407]">
        <SceneErrorBoundary
          fallback={
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,rgba(0,217,255,0.1)_0%,rgba(121,85,255,0.06)_38%,#030407_68%)]" />
          }
        >
          <VoidMonolithScene progressRef={progressRef} simplified={simplified} />
        </SceneErrorBoundary>

        {/* Subtle top/bottom aperture vignettes for legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#030407] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030407] to-transparent" />
      </div>

      {/* Foreground Exhibition Layers scrolling across the living 3D monolith */}
      <div className="relative z-10 -mt-[100svh]">
        {/* 01 / 02 — OPENING SCENE: THE INFINITE VOID */}
        <div
          ref={openingTextRef}
          className="flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center"
        >
          <span
            data-va-reveal
            className="font-mono text-[10px] uppercase tracking-[0.38em] text-zinc-400"
          >
            {VOID_ARCHIVE.microLabel}
          </span>

          <h2
            data-va-reveal
            className="mt-8 font-display text-6xl font-light leading-[0.94] tracking-[0.14em] text-white sm:text-8xl lg:text-[7.5rem]"
          >
            {VOID_ARCHIVE.titleLines[0]}
            <span className="mt-2 block text-3xl font-extralight tracking-[0.22em] text-zinc-300 sm:text-5xl lg:text-6xl">
              {VOID_ARCHIVE.titleLines[1]}
            </span>
          </h2>

          <p
            data-va-reveal
            className="mt-10 font-mono text-[11px] uppercase tracking-[0.32em] text-zinc-400"
          >
            {VOID_ARCHIVE.subtitle}
          </p>

          <div
            data-va-reveal
            className="mt-16 flex flex-col items-center gap-3 text-zinc-500"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.3em]">
              SCROLL TO PART THE MONOLITH
            </span>
            <span className="h-14 w-[1px] bg-gradient-to-b from-white via-zinc-500 to-transparent" />
          </div>
        </div>

        {/* Breathing chamber allowing scroll-driven layer separation */}
        <div className="flex min-h-[55svh] items-center justify-center px-5 text-center">
          <p className="max-w-lg font-mono text-[10px] uppercase leading-[2.2] tracking-[0.28em] text-zinc-400/90">
            Obsidian stone. Reflective chrome.
            <br />
            Six spatial apertures emerge from the void.
          </p>
        </div>

        {/* 04 — SIX COMMUNICATION DIMENSIONS */}
        <div className="py-16 sm:py-24">
          <PortalMonoliths />
        </div>

        {/* 05 — THE HUMAN CONNECTION INTERFACE */}
        <div className="bg-gradient-to-b from-transparent via-black/80 to-black/90 py-24 sm:py-32">
          <TransmissionInterface />
        </div>

        {/* 06 — RECRUITER ACCESS: PROFESSIONAL DOSSIER */}
        <div className="bg-black/90 pb-28">
          <RecruiterDossier />
        </div>

        {/* 07 — THE FINAL EXPERIENCE: CONVERGENCE & FADE INTO DARKNESS */}
        <div
          ref={convergenceRef}
          className="relative flex min-h-[92svh] flex-col items-center justify-center bg-gradient-to-b from-black/75 via-black/35 to-black px-5 pb-32 pt-24 text-center"
        >
          <p
            data-va-final
            className="font-display text-3xl font-light leading-[1.18] tracking-[0.12em] text-white sm:text-5xl lg:text-6xl"
          >
            EVERY GREAT JOURNEY
            <span className="mt-2 block text-zinc-300">
              BEGINS WITH A CONNECTION.
            </span>
          </p>

          <div
            data-va-final
            className="my-12 h-[1px] w-24 bg-gradient-to-r from-transparent via-white to-transparent"
          />

          <p
            data-va-final
            className="font-display text-xl font-medium tracking-[0.28em] text-white sm:text-2xl"
          >
            SHALINI B
          </p>

          <p
            data-va-final
            className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400"
          >
            TECHNOLOGY / ARTIFICIAL INTELLIGENCE / ENTREPRENEURSHIP
          </p>
        </div>
      </div>

      {/* Absolute obsidian terminal fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
