"use client";

import { motion } from "motion/react";

/** Blur-slides children into view when they scroll on-screen. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(4px)", y: 20 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        type: "spring",
        bounce: 0.3,
        duration: 1.5,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
