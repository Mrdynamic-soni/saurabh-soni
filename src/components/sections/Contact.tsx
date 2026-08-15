import Link from "next/link";
import {
  FiArrowUpRight,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { contact, links, site } from "@/content/portfolio";

const channels = [
  {
    label: "LinkedIn",
    value: "in/saurabh-soni",
    href: links.linkedin,
    Icon: FiLinkedin,
    internal: false,
  },
  {
    label: "GitHub",
    value: "Mrdynamic-soni",
    href: links.github,
    Icon: FiGithub,
    internal: false,
  },
  {
    label: "Email",
    value: site.email,
    href: links.email,
    Icon: FiMail,
    internal: false,
  },
  {
    label: "Resume",
    value: "View / download PDF",
    href: links.resume,
    Icon: FiFileText,
    internal: true,
  },
];

export default function Contact() {
  return (
    <Section id="contact" index="06" title="Contact" lede={contact.heading}>
      <Reveal>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          {contact.supporting}
        </p>
      </Reveal>

      <Reveal>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {channels.map((channel) => {
          const content = (
            <>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-elevated text-muted transition-colors group-hover:text-fg">
                <channel.Icon size={16} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fg">
                  {channel.label}
                </span>
                <span className="block truncate font-mono text-xs text-faint">
                  {channel.value}
                </span>
              </span>
              <FiArrowUpRight
                size={15}
                aria-hidden
                className="ml-auto shrink-0 text-faint transition-colors group-hover:text-fg"
              />
            </>
          );

          const className =
            "group flex h-full items-center gap-4 bg-bg p-6 transition-colors hover:bg-elevated";

          return (
            <li key={channel.label}>
              {channel.internal ? (
                <Link href={channel.href} className={className}>
                  {content}
                </Link>
              ) : (
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className={className}
                >
                  {content}
                </a>
              )}
            </li>
          );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
