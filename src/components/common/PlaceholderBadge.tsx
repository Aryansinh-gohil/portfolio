export function PlaceholderBadge({ label = 'Template Placeholder' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border border-[var(--border-strong)] text-[var(--text-secondary)] bg-[var(--bg-secondary)]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#1D9BF0]" aria-hidden="true" />
      {label}
    </span>
  );
}
