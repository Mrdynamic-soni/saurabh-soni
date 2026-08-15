import Image from "next/image";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { about, expertise, site } from "@/content/portfolio";
import portrait from "@/app/assests/Images/portrait.jpg";

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      title="About"
      lede="Engineering ownership from database design through to production release."
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="space-y-5">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-line bg-surface p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              Education
            </p>
            <p className="mt-3 text-sm font-medium text-fg">
              {about.education.degree}
            </p>
            <p className="mt-1 text-sm text-muted">
              {about.education.institution}
            </p>
            <p className="mt-1 font-mono text-xs text-faint">
              {about.education.detail}
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="order-1 lg:order-2">
          <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-lg border border-line sm:w-48 lg:w-full">
            <Image
              src={portrait}
              alt={`${site.name}, ${site.title}`}
              placeholder="blur"
              sizes="(min-width: 1024px) 18rem, 12rem"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>

      {/* Engineering Expertise — what I actually do, in four lines. */}
      <div className="mt-16 border-t border-line pt-12">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
            Engineering Expertise
          </h3>
        </Reveal>

        <Reveal>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {expertise.map((area) => (
              <li key={area.title} className="h-full bg-bg p-6">
                <h4 className="text-sm font-medium text-fg">{area.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
