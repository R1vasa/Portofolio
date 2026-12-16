import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { HeroPortrait } from "@/components/hero-portrait";
import { PortfolioSection } from "@/components/portfolio-section";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen w-[calc(100%-2rem)] max-w-[1440px] text-ink sm:w-[calc(100%-3rem)] md:w-[calc(100%-6rem)]">
      <header className="sticky top-0 z-50 -mx-4 flex min-h-[76px] items-center justify-center border-b border-rule bg-paper/95 px-4 backdrop-blur-sm sm:-mx-6 sm:px-6 md:-mx-12 md:min-h-[86px] md:px-12">
        <SiteNavigation />
      </header>

      <section id="home" className="scroll-mt-24 relative isolate flex min-h-[calc(100svh-77px)] flex-col overflow-hidden pb-7 md:min-h-[calc(100svh-87px)] md:pb-9" aria-label="Hero">
        {/* <div className="relative z-20 pt-5 text-center md:pt-8">
          <h3 id="hero-title" className="m-0 font-display text-[clamp(2rem,8vw,4rem)] font-normal leading-none tracking-[-0.065em]">Welcome</h3>
        </div> */}

        <div className="relative flex min-h-[390px] flex-1 items-end justify-center md:min-h-[500px]">
          <div className="pointer-events-none absolute left-1/2 top-[48%] z-0 w-screen -translate-x-1/2 -translate-y-1/2 overflow-hidden" aria-hidden="true">
            <div className="portfolio-marquee-track flex w-max whitespace-nowrap font-display text-[clamp(3.4rem,11vw,10rem)] leading-none text-accent/25">
              <span className="pr-8">RAFI HASBI <span className="px-5 text-ink/15">✳</span> RAFI HASBI <span className="px-5 text-ink/15">✳</span> </span>
              <span className="pr-8">RAFI HASBI <span className="px-5 text-ink/15">✳</span> RAFI HASBI <span className="px-5 text-ink/15">✳</span> </span>
            </div>
          </div>
          <HeroPortrait alt={`Foto ${site.name}`} src={site.heroPhoto} />
        </div>
      </section>

      <AboutSection />
      <PortfolioSection />
      <SiteFooter />
    </main>
  );
}
