import { useState } from 'react';
import { portfolioConfig } from '../../config/portfolio';
import { TechBadge } from '../common/TechBadge';

export function SkillsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { skillCategories } = portfolioConfig;

  const filteredCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <div>
      {/* Category Filter Bar */}
      <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)] flex items-center gap-2.5 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold shrink-0 transition-colors cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#1D9BF0] text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          All Categories
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold shrink-0 transition-colors cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-[#1D9BF0] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Categories List */}
      <div className="divide-y divide-[var(--border-subtle)]">
        {filteredCategories.map((category) => (
          <section key={category.id} className="px-5 sm:px-6 py-5 space-y-3.5">
            <div>
              <h2 className="text-[16px] font-bold text-[var(--text-primary)]">{category.title}</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-1">
                {category.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill) => (
                <TechBadge key={skill.name} name={skill.name} iconKey={skill.iconKey} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
