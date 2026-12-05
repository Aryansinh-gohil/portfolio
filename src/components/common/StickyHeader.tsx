import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandMark } from './BrandMark';

interface StickyHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightSlot?: React.ReactNode;
  children?: React.ReactNode;
}

export function StickyHeader({
  title,
  subtitle,
  showBack = false,
  rightSlot,
  children,
}: StickyHeaderProps) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3 min-h-[60px]">
        <div className="flex items-center gap-4 min-w-0">
          {showBack ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="p-2 -ml-2 rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <Link
              to="/"
              aria-label="Home"
              className="md:hidden -ml-1 p-1.5 rounded-full hover:bg-[var(--bg-hover)] transition-colors shrink-0"
            >
              <BrandMark size="sm" />
            </Link>
          )}
          <div className="min-w-0">
            <h1 className="text-[19px] sm:text-[20px] font-bold leading-tight text-[var(--text-primary)] truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[13px] text-[var(--text-secondary)] leading-tight truncate mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {rightSlot && <div className="flex items-center gap-1.5 shrink-0">{rightSlot}</div>}
      </div>
      {children}
    </header>
  );
}
