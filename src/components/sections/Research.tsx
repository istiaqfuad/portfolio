import type { CSSProperties } from "react";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import SectionTitle from "../ui/SectionTitle";
import Chip from "../ui/Chip";
import { publications, researchInterests } from "../../data";

const statusStyle = (status: string) =>
  status === "accepted" ? "border-teal/50 text-teal" : "border-amber/50 text-amber";

export default function Research() {
  return (
    <section id="research" className="relative mx-auto max-w-[1180px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <Eyebrow>04 · Research</Eyebrow>
      </Reveal>
      <Reveal delay={0.05}>
        <SectionTitle>
          Questions I've <em>published</em>.
        </SectionTitle>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-5 max-w-[68ch] text-[1.02rem] leading-[1.75] text-muted">
          I use this site for both industry roles and MSc/PhD applications, so the full
          pipeline lives here: what's under review, what's accepted, and the code and demos
          behind each claim. Two first-author papers, one second-author agenda paper.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-col gap-6">
        {publications.map((p, idx) => (
          <Reveal
            key={p.title}
            delay={idx * 0.06}
            style={{ "--accent": p.accent } as CSSProperties}
            className="group relative overflow-hidden rounded-[18px] border border-line bg-gradient-to-br from-ink-3/55 to-ink-1/40 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong sm:p-8"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 bg-[var(--accent)] opacity-70" />
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] ${statusStyle(p.status)}`}
              >
                <span className="h-[6px] w-[6px] rounded-full bg-current" />
                {p.statusNote}
              </span>
              <span className="font-mono text-[0.74rem] text-faint">
                {p.authorship} · {p.venue} · {p.year}
              </span>
            </div>

            <h3 className="mt-4 font-display text-[1.5rem] font-normal leading-[1.25] sm:text-[1.7rem]">
              {p.title}
            </h3>
            <p className="mt-3 max-w-[78ch] text-[0.97rem] leading-[1.7] text-muted">{p.summary}</p>
            <p className="mt-2 max-w-[78ch] font-mono text-[0.8rem] leading-[1.65] text-faint">
              {p.detail}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              {p.links.length > 0 && (
                <div className="flex gap-4">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 border-b border-line-strong pb-0.5 font-mono text-[0.8rem] text-text transition-colors hover:border-teal hover:text-teal"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-[0.74rem] uppercase tracking-[0.18em] text-faint">
            Interests
          </span>
          {researchInterests.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
