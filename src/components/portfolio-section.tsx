import Image from "next/image";
import { AnimatedCard } from "@/components/animated-card";
import { ProjectGallery } from "@/components/project-gallery";
import { certificates, experience } from "@/lib/portfolio";
import { safeExternalUrl } from "@/lib/site";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="scroll-mt-24 border-t border-rule pt-20 md:pt-28" aria-labelledby="portfolio-title">
      <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
        <div>
          <p className="mb-5 text-[10px] font-semibold tracking-[0.13em] text-accent">PORTOFOLIO / 01—03</p>
          <h2 id="portfolio-title" className="m-0 font-display text-[clamp(2.8rem,7vw,5.5rem)] font-normal leading-none tracking-[-0.06em]">Pilihan karya.</h2>
        </div>
        <p className="m-0 max-w-sm text-sm leading-7 text-muted">Proyek, pembelajaran, dan pengalaman yang membentuk cara saya bekerja.</p>
      </div>

      <ProjectGallery />

      <section id="certificates" className="border-t border-rule py-16 md:py-20" aria-labelledby="certificates-title">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.13em] text-accent">PEMBELAJARAN</p>
            <h3 id="certificates-title" className="m-0 font-display text-4xl font-normal tracking-[-0.05em] md:text-5xl">Sertifikat.</h3>
          </div>
          <span className="text-xs text-muted">{String(certificates.length).padStart(2, "0")}</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {certificates.map((certificate, index) => {
            const href = safeExternalUrl(certificate.url);
            const content = (
              <>
                {certificate.image && (
                  <div className="relative aspect-[3/2] overflow-hidden bg-[#34237e]">
                    <Image alt={`Sertifikat ${certificate.title}`} className="object-contain transition-transform duration-500 group-hover:scale-[1.025]" fill sizes="(max-width: 768px) 100vw, 50vw" src={certificate.image} />
                  </div>
                )}
                <span className="mt-4 block text-[10px] uppercase tracking-[0.1em] text-muted">{certificate.issuer} · {certificate.year}</span>
                <span className="mt-2 flex items-center justify-between gap-4 text-base font-medium text-ink">
                  {certificate.title}
                  {href && <span aria-hidden="true">↗</span>}
                </span>
              </>
            );

            return (
              <AnimatedCard className="group border-b border-rule pb-5" delay={index * 0.06} key={certificate.id}>
                {href ? <a className="block" href={href} rel="noreferrer" target="_blank">{content}</a> : <div>{content}</div>}
              </AnimatedCard>
            );
          })}
        </div>
      </section>
      {/* <section id="experience" className="border-t border-rule py-16 md:py-20" aria-labelledby="experience-title">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.13em] text-accent">PERJALANAN</p>
            <h3 id="experience-title" className="m-0 font-display text-4xl font-normal tracking-[-0.05em] md:text-5xl">Pengalaman.</h3>
          </div>
          <span className="text-xs text-muted">{String(experience.length).padStart(2, "0")}</span>
        </div>
        <div>
          {experience.map((item, index) => (
            <AnimatedCard className="grid gap-3 border-t border-rule py-6 md:grid-cols-[1fr_1.5fr_auto] md:items-start md:gap-8" delay={index * 0.06} key={item.id}>
              <div>
                <h4 className="m-0 text-base font-semibold">{item.role}</h4>
                <p className="mb-0 mt-1 text-sm text-muted">{item.organization}</p>
              </div>
              <p className="m-0 max-w-xl text-sm leading-7 text-muted">{item.description}</p>
              <span className="text-xs text-muted md:text-right">{item.period}</span>
            </AnimatedCard>
          ))}
        </div>
      </section> */}
    </section>
  );
}
