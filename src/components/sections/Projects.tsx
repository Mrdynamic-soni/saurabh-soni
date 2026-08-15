import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import { projects } from "@/content/portfolio";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      title="Projects"
      lede="Selected work built outside of, and alongside, my day-to-day roles."
    >
      <Reveal>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.name}>
              <article className="flex h-full flex-col bg-bg p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-base font-medium text-fg">{project.name}</h3>
                <span className="shrink-0 font-mono text-[11px] text-faint">
                  {project.tagline}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>

              {/* mt-auto pins the actions to the card floor so they line up across the row. */}
              <div className="mt-auto flex items-center gap-5 pt-6">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-fg transition-colors hover:text-accent"
                  >
                    Live
                    <FiArrowUpRight size={14} aria-hidden />
                    <span className="sr-only">— {project.name}</span>
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
                  >
                    <FiGithub size={14} aria-hidden />
                    Code
                    <span className="sr-only">— {project.name}</span>
                  </a>
                )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
