import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";
import { safeExternalUrl, site } from "@/lib/site";

const socialItems = [
  { key: "linkedin", label: "LinkedIn", href: safeExternalUrl(site.socialLinks.linkedin), hover: "hover:text-[#0a66c2] hover:border-[#0a66c2]/40" },
  { key: "github", label: "GitHub", href: safeExternalUrl(site.socialLinks.github), hover: "hover:text-ink hover:border-ink/40" },
  { key: "instagram", label: "Instagram", href: safeExternalUrl(site.socialLinks.instagram), hover: "hover:text-[#d94682] hover:border-[#d94682]/40" },
].filter((item) => item.href);

const skillGroups = [
  { title: "Tech Stack", items: [
    ["JavaScript", "javascript", "hover:text-[#f0c420]"], ["React.js", "react", "hover:text-[#61dafb]"], ["Next.js", "nextdotjs", "hover:text-ink"],
    ["Tailwind CSS", "tailwindcss", "hover:text-[#38bdf8]"], ["Bootstrap", "bootstrap", "hover:text-[#7952b3]"], ["Laravel", "laravel", "hover:text-[#ff2d20]"],
    ["HTML", "html5", "hover:text-[#e34f26]"], ["CSS", "css", "hover:text-[#1572b6]"], ["MySQL", "mysql", "hover:text-[#00758f]"], ["Supabase", "supabase", "hover:text-[#3ecf8e]"],
  ] },
  { title: "Tools", items: [
    ["Figma", "figma", "hover:text-[#a259ff]"], ["VS Code", "code-brackets", "hover:text-[#007acc]"], ["Git", "git", "hover:text-[#f05032]"], ["GitHub", "github", "hover:text-ink"],
  ] },
  { title: "Soft Skills", items: [
    ["Collaboration", "◎", "hover:text-accent"], ["UX Research", "⌕", "hover:text-accent"], ["Prototyping", "⌘", "hover:text-accent"],
  ] },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "linkedin") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.4V11h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.2v6.1h-3.6v-5.4c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.5H9.2v-11Z" /></svg>;
  }

  if (name === "github") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0C17 4.5 18 4.8 18 4.8c.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2.1V22c0 .3.2.6.8.5A11.1 11.1 0 0 0 12 .9Z" /></svg>;
  }

  if (name === "instagram") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg>;
  }

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}

function SkillGroupCard({ group, columns }: { group: (typeof skillGroups)[number]; columns: string }) {
  return (
    <section className="rounded-[26px] border border-rule/70 bg-white/75 p-5 shadow-[0_12px_30px_rgba(25,43,39,0.05)] sm:p-7" aria-label={group.title}>
      <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">{group.title}</h3>
      <ul className={`m-0 grid list-none ${columns} gap-x-3 gap-y-5 p-0`}>
        {group.items.map(([item, mark, color]) => (
          <li key={item}>
            <div className={`group flex min-h-[58px] flex-col items-center justify-center gap-2 text-center text-muted/50 transition-colors ${color}`} role="img" aria-label={item}>
              {mark === "code-brackets" ? (
                <svg aria-hidden="true" className="h-7 w-7 text-muted/50 transition duration-200 group-hover:-translate-y-0.5 group-hover:text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-14-4 18" />
                </svg>
              ) : group.title === "Soft Skills" ? (
                <span className={`flex h-8 items-center justify-center text-[28px] leading-none transition duration-200 group-hover:-translate-y-0.5 group-hover:text-current`} aria-hidden="true">{mark}</span>
              ) : (
                <Image
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 object-contain grayscale opacity-50 transition duration-200 group-hover:-translate-y-0.5 group-hover:grayscale-0 group-hover:opacity-100"
                  src={`https://cdn.simpleicons.org/${mark}`}
                  loading="lazy"
                  width={28}
                  height={28}
                  unoptimized
                />
              )}
              <span className="text-[9px] leading-tight text-muted transition-colors group-hover:text-ink">{item}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-rule py-20 md:py-28" aria-labelledby="about-title">
      <ScrollReveal className="grid gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-20">
        <div>
          <p className="mb-8 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.92] tracking-[-0.075em] text-accent">About<br /><span className="text-ink">Me</span></p>
          <ul className="flex list-none flex-wrap gap-3 p-0" aria-label="Social media">
            {socialItems.map((item) => (
              <li key={item.key}>
                <a
                  aria-label={item.label}
                  className={`group flex h-[60px] w-[60px] items-center justify-center rounded-full border border-ink/15 bg-ink/[0.03] text-muted/60 transition duration-200 hover:-translate-y-1 ${item.hover}`}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name={item.key} />
                </a>
              </li>
            ))}
            <li>
              <a aria-label="Email" className="flex h-[60px] w-[60px] items-center justify-center rounded-full border border-ink/15 bg-ink/[0.03] text-muted/60 transition duration-200 hover:-translate-y-1 hover:border-accent/40 hover:text-accent" href={`mailto:${site.email}`}>
                <SocialIcon name="email" />
              </a>
            </li>
          </ul>
          <a
            className="mt-8 inline-flex min-h-12 items-center gap-3 bg-ink px-5 text-xs font-semibold text-paper transition-colors hover:bg-accent"
            href="/cv-rafi.pdf"
            download
          >
            Download CV
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4"><path d="M10 2.5v10m0 0 3.5-3.5M10 12.5 6.5 9M3 13v4h14v-4" /></svg>
          </a>
        </div>

        <div>
          <h2 id="about-title" className="mb-5 font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.05] tracking-[-0.06em]">Hi, I&apos;m {site.name}.</h2>
          <p className="max-w-2xl text-sm leading-7 text-muted md:text-base">{site.bio}</p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-ink">{site.role}</p>

          <div className="mt-12 grid gap-4 border-t border-rule pt-7">
            <SkillGroupCard columns="grid-cols-5 sm:grid-cols-7 xl:grid-cols-10" group={skillGroups[0]} />
            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.slice(1).map((group) => (
                <SkillGroupCard columns="grid-cols-3 sm:grid-cols-4" group={group} key={group.title} />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
