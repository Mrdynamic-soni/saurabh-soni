import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { achievements, beyondCode } from "@/content/portfolio";

export default function Achievements() {
  return (
    <Section
      id="achievements"
      index="05"
      title="Achievements"
      lede="Recognition, and the practice behind it."
    >
      {/*
        Discrete bordered cards rather than a seamless hairline grid: the item
        count doesn't divide evenly into 2 or 3 columns, and a gapped grid has
        no empty-cell artefact at any breakpoint.
      */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 50}>
            <div className="h-full rounded-lg border border-line bg-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                {item.kind}
              </p>
              <h3 className="mt-3 text-sm font-medium leading-snug text-fg">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{item.context}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      {/* Beyond Code — intentionally compact and clearly secondary. */}
      <div className="mt-16 border-t border-line pt-12">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
            Beyond Code
          </h3>
        </Reveal>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {beyondCode.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 60}>
              <div className="h-full rounded-lg border border-line bg-surface p-5">
                <h4 className="text-sm font-medium text-fg">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
