import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import { experience } from "@/content/portfolio";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      title="Experience"
      lede="Production systems across product, platform, and enterprise software."
    >
      {/*
        The reveal wraps the whole list rather than each row: the container's
        line colour is what draws the hairlines between rows, so fading rows
        individually would flash that colour through as a solid block.
      */}
      <Reveal>
        <ol className="space-y-px overflow-hidden rounded-lg border border-line bg-line">
          {experience.map((role) => (
            <li key={role.company}>
              <article className="bg-bg p-6 sm:p-8">
                <div className="grid gap-6 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8">
                  <div className="sm:pt-1">
                    <p className="font-mono text-xs text-faint">{role.period}</p>
                    <p className="mt-1 font-mono text-xs text-faint">
                      {role.location}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-fg">
                      {role.role}
                    </h3>
                    <p className="mt-1 text-base text-accent">{role.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {role.summary}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {role.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="relative pl-5 text-sm leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden
                            className="absolute left-0 top-[0.6em] h-1 w-1 rounded-full bg-accent"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {role.stack.map((tech) => (
                        <li key={tech}>
                          <Tag>{tech}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
