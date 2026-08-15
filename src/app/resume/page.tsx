import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft, FiDownload, FiExternalLink } from "react-icons/fi";
import { Container } from "@/components/ui/Section";
import { links, site } from "@/content/portfolio";

const FILE_NAME = "Saurabh-Soni-Senior-Software-Engineer.pdf";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.name}, ${site.title} based in ${site.location}. View online or download as PDF.`,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `Resume | ${site.name}`,
    description: `Resume of ${site.name}, ${site.title}.`,
    url: `${site.url}/resume`,
  },
};

export default function ResumePage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-faint transition-colors hover:text-fg"
        >
          <FiArrowLeft size={14} aria-hidden />
          Back to portfolio
        </Link>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Resume
            </h1>
            <p className="mt-2 text-sm text-muted">
              {site.name} — {site.title}, {site.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={links.resumeFile}
              download={FILE_NAME}
              className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <FiDownload size={15} aria-hidden />
              Download PDF
            </a>
            <a
              href={links.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg/30 hover:bg-elevated"
            >
              <FiExternalLink size={15} aria-hidden />
              Open in new tab
            </a>
          </div>
        </div>

        {/*
          Inline viewer. Mobile Safari and some Android browsers refuse to render
          PDFs in an embedded frame, so <object> falls back to explicit actions
          rather than showing an empty box.
        */}
        <div className="mt-8 overflow-hidden rounded-lg border border-line bg-elevated">
          <object
            data={`${links.resumeFile}#view=FitH`}
            type="application/pdf"
            aria-label={`${site.name} resume, PDF document`}
            className="h-[70vh] min-h-[520px] w-full"
          >
            <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
              <p className="text-sm text-muted">
                Your browser can&apos;t display PDFs inline.
              </p>
              <a
                href={links.resumeFile}
                download={FILE_NAME}
                className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg"
              >
                <FiDownload size={15} aria-hidden />
                Download the PDF
              </a>
            </div>
          </object>
        </div>
      </Container>
    </div>
  );
}
