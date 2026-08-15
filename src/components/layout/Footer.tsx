import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Container } from "@/components/ui/Section";
import { links, site } from "@/content/portfolio";

const social = [
  { href: links.linkedin, label: "LinkedIn", Icon: FiLinkedin, external: true },
  { href: links.github, label: "GitHub", Icon: FiGithub, external: true },
  { href: links.email, label: "Email", Icon: FiMail, external: false },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="font-mono text-xs text-faint">
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>

        <div className="flex items-center gap-1">
          {social.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-faint transition-colors hover:text-fg"
            >
              <Icon size={16} aria-hidden />
            </a>
          ))}
          <Link
            href={links.resume}
            className="ml-2 font-mono text-xs text-faint transition-colors hover:text-fg"
          >
            Resume
          </Link>
        </div>
      </Container>
    </footer>
  );
}
