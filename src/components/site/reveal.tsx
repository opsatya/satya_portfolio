"use client";

import { motion, MotionConfig, type HTMLMotionProps } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  delay = 0,
  y = 14,
  duration = 0.5,
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number; duration?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -50px 0px" }}
        transition={{ duration, ease: EASE, delay }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
