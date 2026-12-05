import React, { createContext, useCallback, useContext, useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { useToast } from './ToastContext';
import type { ProjectItem } from '../types/portfolio';

interface PortfolioUIContextValue {
  selectedProject: ProjectItem | null;
  openProject: (projectOrSlug: ProjectItem | string) => void;
  closeProject: () => void;
  triggerResumeDownload: () => Promise<void>;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | undefined>(undefined);

export function PortfolioUIProvider({ children }: { children: React.ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { showToast } = useToast();

  const openProject = useCallback((projectOrSlug: ProjectItem | string) => {
    if (typeof projectOrSlug === 'string') {
      const match = portfolioConfig.projects.find((p) => p.slug === projectOrSlug);
      if (match) setSelectedProject(match);
    } else {
      setSelectedProject(projectOrSlug);
    }
  }, []);

  const closeProject = useCallback(() => setSelectedProject(null), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const triggerResumeDownload = useCallback(async () => {
    const rawUrl = portfolioConfig.profile.resumeUrl?.trim();
    const fileName = portfolioConfig.profile.resumeFileName?.trim() || 'Resume.pdf';

    if (!rawUrl || rawUrl === '#resume-template') {
      showToast(
        'No resume file set. Place your PDF in public/resume.pdf or set resumeUrl in portfolio.ts.',
        'error'
      );
      return;
    }

    const isExternal = /^https?:\/\//i.test(rawUrl);

    if (!isExternal) {
      try {
        const res = await fetch(rawUrl, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || contentType.includes('text/html')) {
          showToast(
            `Resume file not found at ${rawUrl}. Add your file to public${rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`}.`,
            'error'
          );
          return;
        }
      } catch {
        // Proceed with standard browser download fallback if HEAD check is blocked
      }
    }

    const link = document.createElement('a');
    link.href = rawUrl;
    link.download = fileName;
    if (isExternal) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading resume...', 'success');
  }, [showToast]);

  return (
    <PortfolioUIContext.Provider
      value={{
        selectedProject,
        openProject,
        closeProject,
        triggerResumeDownload,
        isSearchOpen,
        openSearch,
        closeSearch,
      }}
    >
      {children}
    </PortfolioUIContext.Provider>
  );
}

export function usePortfolioUI(): PortfolioUIContextValue {
  const context = useContext(PortfolioUIContext);
  if (!context) {
    throw new Error('usePortfolioUI must be used within a PortfolioUIProvider');
  }
  return context;
}
