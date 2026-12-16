"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function HeroPortrait({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div
      className="relative z-10 aspect-[1.18] w-[min(94vw,760px)] overflow-hidden"
      initial={{ opacity: 0, y: 56, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 72, damping: 18, mass: 0.9, delay: 0.12 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
        whileHover={{ scale: 1.015 }}
      >
        <Image
          alt={alt}
          className="object-cover object-top pt-5"
          fill
          priority
          sizes="(max-width: 768px) 94vw, 760px"
          src={src}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-b from-transparent via-paper/80 to-paper" aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}
