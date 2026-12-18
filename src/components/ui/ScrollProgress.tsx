"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-white/[0.04]"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#00D9FF] via-[#176BFF] to-[#7955FF] shadow-[0_0_16px_rgba(0,217,255,0.85)]"
        style={{ scaleX }}
      />
    </div>
  );
}
