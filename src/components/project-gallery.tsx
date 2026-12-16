"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatedCard } from "@/components/animated-card";
import {
  getCategoryLabel,
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/lib/projects";

export function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">("all");
  const visibleProjects = useMemo(
    () => activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );
  const coverColors = {
    web: "bg-[#dfe6df]",
    ui: "bg-[#eadbc9]",
    mobile: "bg-[#d8dce8]",
  };

  return (
    <section id="projects" className="border-t border-rule px-0 py-[82px] md:px-[7.5%] md:py-[110px]" aria-labelledby="projects-title">
      <div className="flex flex-col items-start gap-[17px] md:flex-row md:items-end md:justify-between md:gap-8">
        <div>
          <p className="mb-[18px] text-[10px] font-semibold tracking-[0.13em] text-accent">GALERI / 01—03</p>
          <h2 id="projects-title" className="font-display text-[clamp(2.7rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.06em]">Karya pilihan.</h2>
        </div>
        <p className="mb-0 max-w-[300px] text-[13px] leading-[1.7] text-muted">Jelajahi proyek berdasarkan jenis karya dan teknologi yang digunakan.</p>
      </div>

      <div className="mb-[27px] mt-[29px] flex flex-wrap gap-2 md:mt-[42px]" aria-label="Filter kategori proyek">
        {projectCategories.map((category) => {
          const selected = activeCategory === category.id;
          return (
            <button
              aria-pressed={selected}
              className={selected
                ? "min-h-[37px] cursor-pointer border border-ink bg-ink px-[14px] text-[11px] text-paper transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"
                : "min-h-[37px] cursor-pointer border border-rule bg-transparent px-[14px] text-[11px] text-muted transition-colors hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"}
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              type="button"
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-[35px] md:grid-cols-2 md:gap-x-[22px] md:gap-y-[42px]" aria-live="polite">
        {visibleProjects.map((project, index) => (
          <AnimatedCard className="min-w-0" delay={index * 0.06} key={project.id}>
            <Link className={`group relative flex min-h-[clamp(230px,64vw,330px)] flex-col justify-between overflow-hidden p-[21px_23px] text-ink transition hover:-translate-y-[3px] hover:shadow-lg md:min-h-[clamp(210px,27vw,340px)] ${coverColors[project.category]} after:absolute after:-bottom-[132px] after:-right-[68px] after:size-[260px] after:rounded-full after:border after:border-current after:opacity-15 after:transition-transform after:content-[''] hover:after:scale-110`} href={`/projects/${project.slug}`}>
              <span className="relative z-10 flex justify-between text-[10px] uppercase tracking-[0.1em] text-ink/70">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{getCategoryLabel(project.category)}</span>
              </span>
              <span className="relative z-10 max-w-[80%] font-display text-[clamp(2.3rem,9vw,3.2rem)] leading-[1.02] tracking-[-0.055em] md:text-[clamp(1.8rem,3.8vw,3.2rem)]">{project.title}</span>
              <span className="absolute bottom-[21px] right-[22px] z-10 grid size-[34px] place-items-center rounded-full border border-ink/30 text-base transition-colors group-hover:bg-ink group-hover:text-paper" aria-hidden="true">↗</span>
            </Link>
            <div className="flex flex-col justify-between gap-3 pt-4 md:flex-row md:gap-4">
              <div>
                <h3 className="m-0 text-[15px] font-semibold tracking-[-0.02em]"><Link className="hover:text-accent" href={`/projects/${project.slug}`}>{project.title}</Link></h3>
                <p className="mb-0 mt-2 max-w-[400px] text-xs leading-[1.6] text-muted">{project.description}</p>
              </div>
              <ul className="m-0 flex min-w-[120px] flex-wrap content-start justify-start gap-1.5 p-0 md:justify-end" aria-label="Teknologi">
                {project.techStack.map((technology) => <li className="bg-[#e8e6df] px-[7px] py-[5px] text-[9px] whitespace-nowrap text-muted" key={technology}>{technology}</li>)}
              </ul>
            </div>
          </AnimatedCard>
        ))}
      </div>
    </section>
  );
}
