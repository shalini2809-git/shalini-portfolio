"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030407]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, letterSpacing: "0.42em" }}
            animate={{ opacity: 1, scale: 1, letterSpacing: "0.26em" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative mb-5 flex h-16 w-16 items-center justify-center border border-[#C8D5E0]/25 bg-[#080D17] shadow-[0_0_48px_rgba(0,217,255,0.22)]">
              <span className="pointer-events-none absolute -left-[1px] -top-[1px] h-3 w-3 border-l-2 border-t-2 border-[#00D9FF]" />
              <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-3 w-3 border-b-2 border-r-2 border-[#7955FF]" />
              <span className="font-display text-lg font-semibold tracking-[0.18em] text-[#F2F5FA]">
                SB
              </span>
            </div>
            <span className="font-display text-xs uppercase tracking-[0.38em] text-[#F2F5FA]">
              NEURALVERSE
            </span>
            <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.26em] text-[#95A5B8]">
              Shalini B
            </span>
            <div className="mt-5 h-[1px] w-44 overflow-hidden bg-[#151D29]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#00D9FF] via-[#176BFF] to-[#7955FF]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
