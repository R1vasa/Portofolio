import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryLabel, projects } from "@/lib/projects";
import { safeExternalUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const demoUrl = safeExternalUrl(project.links.demo);
  const prototypeUrl = safeExternalUrl(project.links.prototype);
  const repoUrl = safeExternalUrl(project.links.repo);

  return (
    <main className="mx-auto w-[calc(100%-2.5rem)] max-w-[1120px] text-ink md:w-[calc(100%-6rem)]">
      <header className="flex min-h-20 items-center justify-between border-b border-rule">
        <Link className="text-xs text-muted transition-colors hover:text-accent" href="/#projects">← All projects</Link>
        <span className="text-[10px] uppercase tracking-[0.1em] text-muted">{getCategoryLabel(project.category)}</span>
      </header>

      <section className="max-w-[850px] py-[68px] md:py-[92px]" aria-labelledby="detail-title">
        <p className="mb-[18px] text-[10px] font-semibold tracking-[0.13em] text-accent">CASE STUDY / {project.date.slice(0, 4)}</p>
        <h1 id="detail-title" className="m-0 font-display text-[clamp(3rem,8vw,6.5rem)] font-normal leading-[0.98] tracking-[-0.065em]">{project.title}</h1>
        <p className="mb-0 mt-6 max-w-[570px] text-base leading-[1.7] text-muted">{project.description}</p>
        <ul className="mt-[25px] flex min-w-[120px] flex-wrap justify-start gap-1.5 p-0" aria-label="Technologies">
          {project.techStack.map((technology) => <li className="bg-[#e8e6df] px-[7px] py-[5px] text-[9px] whitespace-nowrap text-muted" key={technology}>{technology}</li>)}
        </ul>
        {(demoUrl || prototypeUrl || repoUrl) && (
          <div className="mt-[30px] flex flex-wrap items-center gap-6">
            {demoUrl && <a className="inline-flex min-h-[50px] items-center gap-7 bg-ink px-[19px] text-[13px] font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-[#29453e]" href={demoUrl} target="_blank" rel="noreferrer">Live Demo <span aria-hidden="true">↗</span></a>}
            {prototypeUrl && <a className="inline-flex min-h-[50px] items-center gap-7 bg-ink px-[19px] text-[13px] font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-[#29453e]" href={prototypeUrl} target="_blank" rel="noreferrer">View Prototype <span aria-hidden="true">↗</span></a>}
            {repoUrl && <a className="text-xs font-semibold text-ink hover:text-accent" href={repoUrl} target="_blank" rel="noreferrer">Source Code ↗</a>}
          </div>
        )}
      </section>

      <section className="grid gap-[31px] border-t border-rule py-[42px] md:grid-cols-[minmax(220px,0.7fr)_minmax(0,1.3fr)] md:gap-[60px] md:py-14" aria-labelledby="overview-title">
        <div>
          <p className="mb-[18px] text-[10px] font-semibold tracking-[0.13em] text-accent">OVERVIEW</p>
          <h2 id="overview-title" className="m-0 max-w-[450px] font-display text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.05] tracking-[-0.05em]">From challenge to solution.</h2>
        </div>
        <div className="grid gap-6">
          <article>
            <div className="grid grid-cols-[90px_1fr] gap-[15px] border-b border-rule pb-5 md:grid-cols-[115px_1fr]">
              <h3 className="m-0 text-xs font-semibold">Challenge</h3>
              <p className="m-0 text-[13px] leading-[1.7] text-muted">{project.caseStudy.problem}</p>
            </div>
          </article>
          <article>
            <div className="grid grid-cols-[90px_1fr] gap-[15px] border-b border-rule pb-5 md:grid-cols-[115px_1fr]">
              <h3 className="m-0 text-xs font-semibold">Approach</h3>
              <p className="m-0 text-[13px] leading-[1.7] text-muted">{project.caseStudy.solution}</p>
            </div>
          </article>
          <article>
            <div className="grid grid-cols-[90px_1fr] gap-[15px] border-b border-rule pb-5 md:grid-cols-[115px_1fr]">
              <h3 className="m-0 text-xs font-semibold">Outcome</h3>
              <p className="m-0 text-[13px] leading-[1.7] text-muted">{project.caseStudy.result}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="border-t border-rule py-[29px] md:py-[38px]" aria-labelledby="results-title">
        <p className="mb-[18px] text-[10px] font-semibold tracking-[0.13em] text-accent">FINAL OUTPUT</p>
        <h2 id="results-title" className="m-0 max-w-[390px] font-display text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.05] tracking-[-0.05em]">A look at the result.</h2>
        {project.images.length > 0 ? (
          <div className="mt-8 grid gap-6">
            {project.images.map((image, index) => (
              <figure className="m-0" key={image}>
                <Image
                  alt={`${project.title} — result ${index + 1}`}
                  height={900}
                  src={image}
                  unoptimized
                  width={1440}
                  className="block h-auto w-full"
                />
                <figcaption className="mt-[9px] text-[10px] text-muted">{project.title} · View {index + 1}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="mt-6 border border-dashed border-rule p-6 text-xs leading-[1.7] text-muted">Add high-resolution screenshot paths to the <code className="font-mono text-[0.95em] text-ink">images</code> property in <code className="font-mono text-[0.95em] text-ink">src/data/projects.json</code>.</p>
        )}
      </section>

      <Link className="mb-[55px] inline-block text-xs text-muted transition-colors hover:text-accent" href="/#projects">← Back to all projects</Link>
    </main>
  );
}
