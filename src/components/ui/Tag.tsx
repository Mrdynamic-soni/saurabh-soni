export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-elevated px-2 py-1 font-mono text-[11px] leading-none text-muted">
      {children}
    </span>
  );
}
