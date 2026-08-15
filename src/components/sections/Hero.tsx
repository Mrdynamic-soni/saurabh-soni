import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiFileText } from "react-icons/fi";
import { Container } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { hero, links, site } from "@/content/portfolio";

const secondaryLinks = [
  { href: links.resume, label: "Resume", Icon: FiFileText, internal: true },
  { href: links.linkedin, label: "LinkedIn", Icon: FiLinkedin, internal: false },
  { href: links.github, label: "GitHub", Icon: FiGithub, internal: false },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Static grid, faded out toward the bottom — no animation, no repaint cost. */}
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
            {site.location}
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h1
            id="hero-heading"
            className="mt-6 text-5xl font-semibold tracking-tightest text-fg sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </h1>
        </Reveal>

        <Reveal delay={110}>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-medium text-fg sm:text-2xl">
            {hero.headline}
            <span aria-hidden className="hidden h-4 w-px bg-line sm:block" />
            <span className="text-base font-normal text-muted sm:text-lg">
              {site.altTitle}
            </span>
          </p>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            {hero.statement}
          </p>
        </Reveal>

        {/* Proof points — the 20-second answer to "is this person experienced?" */}
        <Reveal delay={210}>
          <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            {hero.proofPoints.map((point) => (
              <div key={point.label} className="bg-bg px-5 py-4">
                <dt className="text-base font-medium text-fg">{point.value}</dt>
                <dd className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-faint">
                  {point.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-md bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              View Experience
              <FiArrowDown size={15} aria-hidden />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg/30 hover:bg-elevated"
            >
              View Projects
            </a>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {secondaryLinks.map(({ href, label, Icon, internal }) =>
              internal ? (
                <Link
                  key={label}
                  href={href}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  <Icon size={15} aria-hidden />
                  {label}
                </Link>
              ) : (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  <Icon size={15} aria-hidden />
                  {label}
                  <FiArrowUpRight
                    size={13}
                    aria-hidden
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              )
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
