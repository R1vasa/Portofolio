"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimationControls } from "motion/react";

type AnimatedCardProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function AnimatedCard({ children, className, delay = 0 }: AnimatedCardProps) {
  const controls = useAnimationControls();
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    controls.set({ opacity: 0, y: 18 });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      void controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
      });
      observer.disconnect();
    }, { threshold: 0.15 });

    observer.observe(card);
    return () => observer.disconnect();
  }, [controls, delay]);

  return (
    <motion.article
      animate={controls}
      className={className}
      initial={false}
      ref={cardRef}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.article>
  );
}
