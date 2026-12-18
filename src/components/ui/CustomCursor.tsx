"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const el = e.target as HTMLElement | null;
      const interactive = el?.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor='interactive']"
      );
      setHovered(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      aria-hidden="true"
    >
      {/* Trailing computational reticle */}
      <motion.div
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 border transition-[width,height,background-color,border-color,transform] duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: hovered ? 44 : pressed ? 22 : 30,
          height: hovered ? 44 : pressed ? 22 : 30,
          rotate: hovered ? 45 : 0,
          opacity: visible ? 1 : 0,
          backgroundColor: hovered
            ? "rgba(0, 217, 255, 0.08)"
            : "rgba(0, 217, 255, 0.0)",
          borderColor: hovered
            ? "rgba(0, 217, 255, 0.85)"
            : "rgba(200, 213, 224, 0.35)",
        }}
      />
      {/* Precision platinum-cyan core dot */}
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-[#F2F5FA] shadow-[0_0_12px_rgba(0,217,255,0.95)]"
        style={{
          x: rawX,
          y: rawY,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.6 : hovered ? 1.3 : 1,
        }}
      />
    </div>
  );
}
