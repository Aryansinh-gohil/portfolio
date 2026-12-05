import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { StickyHeader } from '../components/common/StickyHeader';
import { ProjectCard } from '../components/projects/ProjectCard';
import { portfolioConfig } from '../config/portfolio';
import { usePortfolioUI } from '../context/PortfolioUIContext';
import type { ProjectCategory } from '../types/portfolio';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Microservices',
  'Full-Stack',
  'REST APIs',
  'Cloud & DevOps',
];

export function ProjectsPage() {
  const [category, setCategory] = useState<FilterOption>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { openProject } = usePortfolioUI();

  const filteredProjects = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return [...portfolioConfig.projects]
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
      .filter((project) => {
        const matchesCategory = category === 'All' || project.category === category;
        const matchesSearch =
          !q ||
          project.name.toLowerCase().includes(q) ||
          project.shortDescription.toLowerCase().includes(q) ||
          project.techStack.some((t) => t.toLowerCase().includes(q));
        return matchesCategory && matchesSearch;
      });
  }, [category, searchTerm]);

  return (
    <div>
      <StickyHeader
        title="Projects"
        subtitle={`${filteredProjects.length} ${filteredProjects.length === 1 ? 'project' : 'projects'} · Click any card for architecture & details`}
      />

      {/* Search & Category Filters */}
      <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)] space-y-3.5">
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] focus-within:border-[#1D9BF0]">
          <Search className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter projects by name or technology..."
            aria-label="Filter projects"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Clear filter"
              className="p-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setCategory(opt)}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold shrink-0 transition-colors cursor-pointer ${
                category === opt
                  ? 'bg-[#1D9BF0] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Project List */}
      {filteredProjects.length === 0 ? (
        <div className="px-4 py-12 text-center space-y-2">
          <p className="text-[16px] font-bold">No matching projects</p>
          <p className="text-[14px] text-[var(--text-secondary)]">
            Try clearing your search filter or choosing another category.
          </p>
        </div>
      ) : (
        <div>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={openProject} />
          ))}
        </div>
      )}
    </div>
  );
}
