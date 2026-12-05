import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { PortfolioSearch } from '../common/PortfolioSearch';
import { ProjectModal } from '../projects/ProjectModal';
import { ContentPanel } from './ContentPanel';
import { LeftSidebar } from './LeftSidebar';
import { MobileNav } from './MobileNav';

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    selectedProject,
    closeProject,
    isSearchOpen,
    openSearch,
    closeSearch,
  } = usePortfolioUI();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, openSearch, closeSearch]);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="flex min-h-screen">
        <LeftSidebar />

        <main className="flex-1 min-w-0 md:ml-[80px] lg:ml-[260px] px-4 py-4 sm:px-8 sm:py-7 lg:px-14 lg:py-8 pb-24 md:pb-12">
          <ContentPanel>{children}</ContentPanel>
        </main>
      </div>

      {/* Global Search Modal (accessible on all viewports via Search icon or Ctrl+K) */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 p-4 pt-14 flex items-start justify-center"
          onClick={closeSearch}
          role="dialog"
          aria-modal="true"
          aria-label="Search portfolio"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-bold">Search Portfolio</span>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="p-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <PortfolioSearch
              placeholder="Search about me, projects, skills, education..."
              autoFocus
              onResultSelect={closeSearch}
            />
          </div>
        </div>
      )}

      <MobileNav />
      <ProjectModal project={selectedProject} onClose={closeProject} />
    </div>
  );
}
