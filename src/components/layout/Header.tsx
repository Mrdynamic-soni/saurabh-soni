"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { links, nav, site } from "@/content/portfolio";
import ThemeToggle from "@/components/theme/ThemeToggle";

export default function Header() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The section links only describe the home page; on other routes nothing is active.
  const active = pathname === "/" ? activeSection : null;

  // Scroll-spy: the section closest to the top of the viewport wins.
  useEffect(() => {
    const sections = nav
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      // Narrow band just below the header, so "active" tracks what you're reading.
      { rootMargin: "-88px 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll and allow Escape to close while the mobile sheet is open.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "border-line bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70"
          : "border-transparent bg-bg"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-6 px-6 sm:px-8">
        <Link
          href="/#home"
          onClick={close}
          className="font-mono text-sm font-medium tracking-tight text-fg"
        >
          {site.name}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`rounded-md px-3 py-2 text-sm transition-colors ${
                    active === item.id
                      ? "text-fg"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={links.resume}
            className="hidden rounded-md border border-line px-3 py-2 text-sm text-muted transition-colors hover:border-fg/25 hover:text-fg sm:inline-block"
          >
            Resume
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:text-fg md:hidden"
          >
            {open ? <FiX size={18} aria-hidden /> : <FiMenu size={18} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-bg md:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-content px-6 py-4">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    onClick={close}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`block border-b border-line/60 py-3 text-base transition-colors ${
                      active === item.id ? "text-fg" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={links.resume}
                  onClick={close}
                  className="block py-3 text-base text-muted"
                >
                  Resume
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
