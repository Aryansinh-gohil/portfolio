import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { portfolioConfig } from '../../config/portfolio';
import { usePortfolioUI } from '../../context/PortfolioUIContext';

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  kind:
    | 'About Me'
    | 'Project'
    | 'Skill'
    | 'Education'
    | 'Experience'
    | 'Hackathon'
    | 'Social'
    | 'Update';
  onActivate: () => void;
}

interface PortfolioSearchProps {
  placeholder?: string;
  enableShortcut?: boolean;
  autoFocus?: boolean;
  onResultSelect?: () => void;
}

export function PortfolioSearch({
  placeholder = 'Search',
  enableShortcut = false,
  autoFocus = false,
  onResultSelect,
}: PortfolioSearchProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { openProject } = usePortfolioUI();

  const {
    profile,
    projects,
    skillCategories,
    feedPosts,
    education,
    experience,
    hackathons,
    socialProfiles,
    sidebarWidgets,
  } = portfolioConfig;

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (enableShortcut && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setFocused(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enableShortcut]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const items: SearchResultItem[] = [];

    const finish = (cb: () => void) => {
      cb();
      setQuery('');
      setFocused(false);
      onResultSelect?.();
    };

    // About Me / Profile
    const aboutText = [
      'about me',
      'bio',
      'profile',
      'summary',
      'availability',
      'learning',
      profile.fullName,
      profile.username,
      profile.designation,
      profile.bio,
      profile.location,
      profile.college,
      profile.university,
      profile.degree,
      profile.specialization,
      ...sidebarWidgets.currentlyLearning.map((l) => `${l.topic} ${l.detail}`),
    ]
      .join(' ')
      .toLowerCase();

    if (aboutText.includes(q)) {
      items.push({
        id: 'about-me',
        title: `About Me — ${profile.fullName}`,
        subtitle: `${profile.designation} · ${profile.location}`,
        kind: 'About Me',
        onActivate: () => finish(() => navigate('/profile')),
      });
    }

    // Projects
    projects.forEach((p) => {
      if (
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      ) {
        items.push({
          id: p.id,
          title: p.name,
          subtitle: `${p.category} · ${p.techStack.slice(0, 4).join(', ')}`,
          kind: 'Project',
          onActivate: () => finish(() => openProject(p)),
        });
      }
    });

    // Skills
    skillCategories.forEach((cat) => {
      cat.skills.forEach((skill) => {
        if (skill.name.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q)) {
          items.push({
            id: `${cat.id}-${skill.name}`,
            title: skill.name,
            subtitle: cat.title,
            kind: 'Skill',
            onActivate: () => finish(() => navigate('/skills')),
          });
        }
      });
    });

    // Education
    education.forEach((edu) => {
      if (
        edu.collegeOrSchool.toLowerCase().includes(q) ||
        edu.universityOrBoard.toLowerCase().includes(q) ||
        edu.degree.toLowerCase().includes(q) ||
        (edu.specialization || '').toLowerCase().includes(q) ||
        edu.coursework.some((c) => c.toLowerCase().includes(q))
      ) {
        items.push({
          id: edu.id,
          title: edu.degree,
          subtitle: `${edu.collegeOrSchool} (${edu.startYear}–${edu.endYear})`,
          kind: 'Education',
          onActivate: () => finish(() => navigate('/education')),
        });
      }
    });

    // Experience
    experience.forEach((exp) => {
      if (
        exp.companyName.toLowerCase().includes(q) ||
        exp.designation.toLowerCase().includes(q) ||
        exp.technologies.some((t) => t.toLowerCase().includes(q))
      ) {
        items.push({
          id: exp.id,
          title: exp.designation,
          subtitle: `${exp.companyName} · ${exp.duration}`,
          kind: 'Experience',
          onActivate: () => finish(() => navigate('/experience')),
        });
      }
    });

    // Hackathons
    hackathons.forEach((hack) => {
      if (
        hack.name.toLowerCase().includes(q) ||
        hack.projectDeveloped.toLowerCase().includes(q) ||
        hack.technologies.some((t) => t.toLowerCase().includes(q))
      ) {
        items.push({
          id: hack.id,
          title: hack.name,
          subtitle: `${hack.projectDeveloped} · ${hack.achievement}`,
          kind: 'Hackathon',
          onActivate: () => finish(() => navigate('/hackathons')),
        });
      }
    });

    // Socials
    socialProfiles.forEach((soc) => {
      if (
        soc.platform.toLowerCase().includes(q) ||
        soc.username.toLowerCase().includes(q) ||
        soc.description.toLowerCase().includes(q)
      ) {
        items.push({
          id: soc.id,
          title: soc.platform,
          subtitle: `${soc.username} — ${soc.description}`,
          kind: 'Social',
          onActivate: () => finish(() => navigate('/socials')),
        });
      }
    });

    // Feed Updates
    feedPosts.forEach((post) => {
      if (
        post.content.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        items.push({
          id: post.id,
          title: post.categoryLabel,
          subtitle: post.content,
          kind: 'Update',
          onActivate: () => finish(() => navigate('/')),
        });
      }
    });

    return items.slice(0, 8);
  }, [
    query,
    profile,
    projects,
    skillCategories,
    education,
    experience,
    hackathons,
    socialProfiles,
    feedPosts,
    sidebarWidgets.currentlyLearning,
    navigate,
    openProject,
    onResultSelect,
  ]);

  const showDropdown = focused && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex items-center gap-3 px-4 h-[44px] rounded-full bg-[var(--bg-secondary)] border border-transparent focus-within:border-[#1D9BF0] focus-within:bg-[var(--bg-primary)] transition-colors">
        <Search className="w-[18px] h-[18px] text-[var(--text-secondary)] shrink-0" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setFocused(true);
          }}
          placeholder={placeholder}
          aria-label="Search portfolio"
          className="w-full bg-transparent text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="w-5 h-5 rounded-full bg-[#1D9BF0] text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 mt-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-hidden z-50">
          {results.length === 0 ? (
            <p className="px-4 py-4 text-[14px] text-[var(--text-secondary)]">
              Try searching for &ldquo;About Me&rdquo;, &ldquo;Spring Boot&rdquo;, &ldquo;React&rdquo;, or &ldquo;Education&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)] max-h-[380px] overflow-y-auto">
              {results.map((res) => (
                <li key={res.id}>
                  <button
                    type="button"
                    onClick={res.onActivate}
                    className="w-full text-left px-4 py-3 hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-bold text-[var(--text-primary)] truncate">
                        {res.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-medium border border-[var(--border-subtle)] text-[#1D9BF0] shrink-0">
                        {res.kind}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] truncate mt-0.5">
                      {res.subtitle}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
