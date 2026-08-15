import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  /** Two-digit index rendered in the mono eyebrow, e.g. "02". */
  index: string;
  title: string;
  /** Optional one-line framing under the title. */
  lede?: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  index,
  title,
  lede,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-line py-20 sm:py-28 ${className}`}
    >
      <Container>
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-faint">
            <span className="text-accent">{index}</span>
            <span className="mx-2 text-line">/</span>
            {title}
          </p>
          <h2
            id={`${id}-heading`}
            className="max-w-2xl text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
          >
            {lede ?? title}
          </h2>
        </Reveal>
        <div className="mt-12 sm:mt-14">{children}</div>
      </Container>
    </section>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-content px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
