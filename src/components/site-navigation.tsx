"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About Me", href: "#about", id: "about" },
  { label: "Portfolio", href: "#portfolio", id: "portfolio" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function SiteNavigation() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0) + 96;
        const passedSections = navigation.filter(({ id }) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= marker;
        });

        setActiveSection(passedSections.at(-1)?.id ?? "home");
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, []);

  return (
    <nav className="flex items-center gap-3 sm:gap-5 md:gap-9" aria-label="Main navigation">
      {navigation.map((item) => {
        const isActive = activeSection === item.id;

        return (
          <Link
            aria-current={isActive ? "location" : undefined}
            className={isActive
              ? "relative py-2.5 text-[10px] text-ink after:absolute after:inset-x-0 after:bottom-px after:h-px after:bg-accent after:content-[''] sm:text-xs md:text-[13px]"
              : "py-2.5 text-[10px] text-muted transition-colors hover:text-ink sm:text-xs md:text-[13px]"}
            href={item.href}
            key={item.id}
            onClick={() => setActiveSection(item.id)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
