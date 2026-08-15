import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import { skills } from "@/content/portfolio";

export default function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      title="Skills"
      lede="The stack I build, ship, and operate production systems with."
    >
      <Reveal>
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.group} className="h-full bg-bg p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                {group.group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
