import React from 'react';

interface ContentPanelProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Reusable rounded-bordered surface component that frames page content
 * with clean breathing room away from the sidebar border.
 */
export function ContentPanel({ children, className = '' }: ContentPanelProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[820px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-clip ${className}`}
    >
      {children}
    </div>
  );
}
