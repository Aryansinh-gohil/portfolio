import { useState } from 'react';
import { StickyHeader } from '../components/common/StickyHeader';
import { FeedPostCard } from '../components/feed/FeedPostCard';
import { portfolioConfig } from '../config/portfolio';
import { usePortfolioUI } from '../context/PortfolioUIContext';
import type { FeedPostCategory } from '../types/portfolio';

type FeedTab = 'all' | 'projects' | 'skills' | 'milestones';

const FEED_TABS: { id: FeedTab; label: string }[] = [
  { id: 'all', label: 'All Updates' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'milestones', label: 'Milestones' },
];

const MILESTONE_CATEGORIES: FeedPostCategory[] = [
  'hackathon',
  'certification',
  'internship',
  'milestone',
  'github',
];

export function HomePage() {
  const [activeTab, setActiveTab] = useState<FeedTab>('all');
  const { openProject } = usePortfolioUI();

  const filteredPosts = portfolioConfig.feedPosts.filter((post) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'projects') return post.category === 'project';
    if (activeTab === 'skills') return post.category === 'skill';
    return MILESTONE_CATEGORIES.includes(post.category);
  });

  return (
    <div>
      <StickyHeader title="Home" subtitle="Developer updates, builds & milestones">
        <div
          role="tablist"
          aria-label="Feed filters"
          className="flex border-t border-[var(--border-subtle)] overflow-x-auto no-scrollbar"
        >
          {FEED_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex-1 min-w-[96px] py-3.5 px-4 text-[14px] font-semibold hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
              >
                <span className={isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>
                  {tab.label}
                </span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-[3px] rounded-full bg-[#1D9BF0]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </StickyHeader>

      <div>
        {filteredPosts.length === 0 ? (
          <div className="px-5 sm:px-6 py-12 text-center space-y-2">
            <p className="text-[16px] font-bold text-[var(--text-primary)]">No updates here yet</p>
            <p className="text-[14px] text-[var(--text-secondary)]">
              Switch tabs or add more entries in src/config/portfolio.ts.
            </p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <FeedPostCard
              key={post.id}
              post={post}
              onOpenProject={(slug) => openProject(slug)}
            />
          ))
        )}
      </div>
    </div>
  );
}
