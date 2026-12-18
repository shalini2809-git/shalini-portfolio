"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 md:mb-16 ${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      <div
        className={`mb-5 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}
      >
        <span className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#00D9FF]">
          {index}
        </span>
        <span className="neural-rule h-[1px] w-14" />
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C8D5E0]/75">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-metallic sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-relaxed text-[#95A5B8] md:text-lg ${
            isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
