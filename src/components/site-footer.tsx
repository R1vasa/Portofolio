"use client";

import { useState, type FormEvent } from "react";
import { safeExternalUrl, site } from "@/lib/site";

const socialLinks = Object.entries(site.socialLinks).flatMap(([key, value]) => {
  const href = safeExternalUrl(value);
  return href ? [{ label: key.charAt(0).toUpperCase() + key.slice(1), href }] : [];
});

const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email) ? site.email : undefined;

export function SiteFooter() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) {
      setStatus("Add a valid email address in src/data/site.json.");
      return;
    }

    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "");
    const sender = String(fields.get("email") ?? "");
    const message = String(fields.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\nMessage:\n${message}`);

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus("Your email app is open. Press Send there to deliver your message.");
  }

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-rule">
      <section className="py-16 md:py-[88px]" aria-labelledby="contact-title">
        <div className="mb-10 grid gap-8 md:mb-14 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <p className="mb-[18px] text-[10px] font-semibold tracking-[0.13em] text-accent">CONTACT</p>
            <h2 id="contact-title" className="m-0 max-w-[620px] font-display text-[clamp(2.7rem,10vw,4rem)] font-normal leading-none tracking-[-0.06em] md:text-[clamp(2.8rem,6vw,5rem)]">Let&apos;s talk.</h2>
            <p className="mb-0 mt-5 max-w-sm text-sm leading-7 text-muted">Have an idea or a question? Send me a note and I&apos;ll get back to you.</p>
          </div>
          <form className="grid gap-5" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-xs font-semibold text-ink" htmlFor="contact-name">
              Name
              <input className="min-h-12 border-b border-rule bg-transparent px-0 text-sm font-normal outline-none placeholder:text-muted/70 focus:border-accent" id="contact-name" name="name" placeholder="Your name" required />
            </label>
            <label className="grid gap-2 text-xs font-semibold text-ink" htmlFor="contact-email">
              Email
              <input className="min-h-12 border-b border-rule bg-transparent px-0 text-sm font-normal outline-none placeholder:text-muted/70 focus:border-accent" id="contact-email" name="email" placeholder="name@email.com" required type="email" />
            </label>
            <label className="grid gap-2 text-xs font-semibold text-ink" htmlFor="contact-message">
              Message
              <textarea className="min-h-28 resize-y border-b border-rule bg-transparent px-0 py-3 text-sm font-normal outline-none placeholder:text-muted/70 focus:border-accent" id="contact-message" name="message" placeholder="What would you like to discuss?" required rows={4} />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button className="inline-flex min-h-[50px] cursor-pointer items-center gap-7 bg-ink px-[19px] text-[13px] font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-[#29453e]" type="submit">
                Prepare email <span aria-hidden="true">↗</span>
              </button>
              <p className="m-0 max-w-xs text-[11px] leading-5 text-muted">This form opens your email app. Your message is sent when you press Send.</p>
            </div>
            <p aria-live="polite" className="m-0 text-xs text-muted">{status}</p>
          </form>
        </div>
        {socialLinks.length > 0 ? (
          <ul className="flex list-none flex-wrap gap-x-6 gap-y-3 border-t border-rule pt-6" aria-label="Social profiles">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a className="text-[11px] text-muted transition-colors hover:text-accent" href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="border-t border-rule pt-6 text-[11px] leading-[1.7] text-muted">Add your social media URLs to <code className="font-mono text-[0.95em] text-ink">socialLinks</code> in <code className="font-mono text-[0.95em] text-ink">src/data/site.json</code>.</p>
        )}
      </section>
      <div className="flex min-h-[57px] items-center justify-between border-t border-rule text-[10px] text-muted">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a className="text-muted transition-colors hover:text-accent" href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
