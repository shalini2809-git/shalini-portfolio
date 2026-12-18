"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { scrollToSection } from "@/components/ui/SmoothScroll";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_46%,rgba(59,130,246,0.18)_0%,rgba(14,165,233,0.06)_36%,transparent_68%)]" />
  ),
});

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgSrc, setImgSrc] = useState<string>(PROFILE.portrait.src);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20, mass: 0.6 });

  const portraitRotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [6, -6]);
  const portraitShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const portraitShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const badge1X = useTransform(smoothX, [-1, 1], [14, -14]);
  const badge1Y = useTransform(smoothY, [-1, 1], [10, -10]);
  const badge2X = useTransform(smoothX, [-1, 1], [-16, 16]);
  const badge2Y = useTransform(smoothY, [-1, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-void pb-20 pt-28 md:pt-32 lg:pb-16"
    >
      {/* Subtle architectural computational background */}
      <div className="pointer-events-none absolute inset-0 neural-fiducial opacity-45" />
      <div className="pointer-events-none absolute -top-32 left-[18%] h-[560px] w-[560px] rounded-full bg-[#00D9FF]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 right-[18%] h-[520px] w-[520px] rounded-full bg-[#7955FF]/[0.08] blur-[150px]" />

      {/* Interactive Three.js background */}
      <SceneErrorBoundary>
        <HeroScene />
      </SceneErrorBoundary>

      {/* Main contrast vignette for effortless readability */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_50%,rgba(3,4,7,0.88)_0%,rgba(3,4,7,0.45)_54%,rgba(3,4,7,0.86)_100%)]" />

      {/* Content grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* LEFT — Personal Brand Statement */}
        <div className="flex flex-col items-start lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 border border-[#C8D5E0]/18 bg-[#080D17]/85 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8D5E0]">
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-2 font-mono text-[10px] uppercase tracking-[0.32em] text-[#00D9FF]/85"
          >
            NEURALVERSE · BEYOND DATA. BEYOND INTELLIGENCE.
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-metallic sm:text-6xl xl:text-[5.25rem]"
          >
            SHALINI B
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-display text-base font-medium tracking-[-0.01em] text-[#00D9FF] sm:text-lg"
          >
            {PROFILE.heroRoles.map((role, i) => (
              <span key={role} className="inline-flex items-center gap-4">
                <span>{role}</span>
                {i < PROFILE.heroRoles.length - 1 && (
                  <span className="hidden h-1 w-1 bg-[#7955FF] sm:inline-block" />
                )}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-[#F2F5FA] sm:text-3xl lg:text-[2rem]"
          >
            {PROFILE.heroHeadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#95A5B8] sm:text-[1.0625rem]"
          >
            {PROFILE.heroSubtitle}
          </motion.p>

          {/* CTA Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => scrollToSection("journey")}
              className="group inline-flex items-center justify-center gap-2.5 border border-[#00D9FF]/80 bg-gradient-to-r from-[#176BFF] to-[#00D9FF]/90 px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#030407] shadow-[0_0_30px_rgba(0,217,255,0.32)] transition-all duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <span>Explore My Journey</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="group inline-flex items-center justify-center gap-2 border border-[#C8D5E0]/28 bg-[#080D17]/85 px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F2F5FA] transition-all duration-300 hover:border-[#00D9FF]/70 hover:text-[#00D9FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          {/* Subtle mission line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="mt-10 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] text-[#95A5B8]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#7955FF]" />
            <span>&ldquo;{PROFILE.mission}&rdquo;</span>
          </motion.p>
        </div>

        {/* RIGHT — Sculptural Human + Neural Intelligence Aperture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-6 xl:col-span-6"
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={{
              rotateX: portraitRotateX,
              rotateY: portraitRotateY,
              x: portraitShiftX,
              y: portraitShiftY,
              transformStyle: "preserve-3d",
            }}
            className="relative flex h-[390px] w-[330px] items-center justify-center sm:h-[490px] sm:w-[410px] xl:h-[540px] xl:w-[450px]"
          >
            {/* Controlled dual computational backlight (never obscures face) */}
            <div className="pointer-events-none absolute -left-8 top-8 h-64 w-64 rounded-full bg-[#00D9FF]/16 blur-[80px]" />
            <div className="pointer-events-none absolute -right-8 bottom-8 h-64 w-64 rounded-full bg-[#7955FF]/18 blur-[80px]" />

            {/* Outer architectural fiducial brackets */}
            <span className="pointer-events-none absolute -left-3 -top-3 h-10 w-10 border-l-2 border-t-2 border-[#00D9FF]/80" />
            <span className="pointer-events-none absolute -right-3 -top-3 h-10 w-10 border-r border-t border-[#C8D5E0]/35" />
            <span className="pointer-events-none absolute -bottom-3 -left-3 h-10 w-10 border-b border-l border-[#C8D5E0]/35" />
            <span className="pointer-events-none absolute -bottom-3 -right-3 h-10 w-10 border-b-2 border-r-2 border-[#7955FF]/80" />

            {/* Main sculpted Graphite architectural frame */}
            <div className="relative h-full w-full overflow-hidden border border-[#C8D5E0]/22 bg-gradient-to-b from-[#0E1729] via-[#080D17] to-[#030407] shadow-[0_36px_96px_rgba(0,0,0,0.85)]">
              {/* Top computational scan line */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#00D9FF] via-[#176BFF] to-[#7955FF]" />
              {/* Subtle internal neural coordinate line */}
              <div className="pointer-events-none absolute left-4 right-4 top-4 z-20 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-[#C8D5E0]/65">
                <span>HUMAN · NODE 01</span>
                <span>AI / DS</span>
              </div>

              {/* Crisp studio backlight directly behind shoulders */}
              <div className="pointer-events-none absolute inset-x-0 top-10 z-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_40%,rgba(200,213,224,0.18)_0%,rgba(0,217,255,0.08)_38%,transparent_72%)]" />

              {/* Actual uploaded portrait with removed background */}
              <div className="relative z-10 h-full w-full pt-8">
                <Image
                  src={imgSrc}
                  alt={PROFILE.portrait.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 1280px) 410px, 450px"
                  className="portrait-mask object-contain object-bottom drop-shadow-[0_20px_44px_rgba(0,0,0,0.8)] transition-transform duration-700"
                  onError={() => setImgSrc(PROFILE.portrait.fallbackSrc)}
                />
              </div>

              {/* Lower obsidian blend */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#030407] via-[#030407]/55 to-transparent" />
            </div>

            {/* Floating Chrome Data Tag 1 */}
            <motion.div
              style={{ x: badge1X, y: badge1Y, transform: "translateZ(40px)" }}
              className="glass-panel absolute -left-8 bottom-14 z-30 hidden border-l-2 border-l-[#00D9FF] px-4 py-3 sm:block lg:-left-12"
            >
              <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#00D9FF]">
                Founder &amp; CEO
              </span>
              <span className="mt-0.5 block font-display text-sm font-medium text-[#F2F5FA]">
                Tech Spark Academy
              </span>
            </motion.div>

            {/* Floating Chrome Data Tag 2 */}
            <motion.div
              style={{ x: badge2X, y: badge2Y, transform: "translateZ(50px)" }}
              className="glass-panel absolute -right-8 top-20 z-30 hidden border-r-2 border-r-[#7955FF] px-4 py-3 text-right sm:block lg:-right-12"
            >
              <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#7955FF]">
                Co-Founder &amp; COO
              </span>
              <span className="mt-0.5 block font-display text-sm font-medium text-[#F2F5FA]">
                Zentavix Pvt Ltd
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.7 }}
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#95A5B8] transition-colors hover:text-[#F2F5FA] md:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.28em]">
          Scroll
        </span>
        <span className="relative h-9 w-[1px] overflow-hidden bg-[#151D29]">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-x-0 h-5 bg-gradient-to-b from-transparent via-[#00D9FF] to-transparent"
          />
        </span>
      </motion.button>
    </section>
  );
}
