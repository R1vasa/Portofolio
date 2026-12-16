"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
};

export function ScrollReveal({ children, className }: ScrollRevealProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(scope.current, { autoAlpha: 0, y: 24 }, {
      autoAlpha: 1,
      y: 0,
      clearProps: "all",
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: scope.current,
        start: "top 86%",
        once: true,
      },
    });
  }, { scope });

  return <div className={className} ref={scope}>{children}</div>;
}
