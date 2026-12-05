import { useState } from 'react';
import { Award, BookOpen, Calendar, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';
import { PlaceholderBadge } from '../common/PlaceholderBadge';

export function EducationList() {
  const [showOptional, setShowOptional] = useState(true);
  const { education } = portfolioConfig;

  const primaryItems = education.filter((e) => !e.isOptional);
  const optionalItems = education.filter((e) => e.isOptional);
  const visibleItems = showOptional ? [...primaryItems, ...optionalItems] : primaryItems;

  return (
    <div>
      {optionalItems.length > 0 && (
        <div className="px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)]">
          <span className="text-[13px] text-[var(--text-secondary)]">
            Academic Timeline ({visibleItems.length} entries)
          </span>
          <button
            type="button"
            onClick={() => setShowOptional((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1D9BF0] hover:underline cursor-pointer"
          >
            <span>{showOptional ? 'Hide Secondary Schooling' : 'Show Secondary Schooling'}</span>
            {showOptional ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      )}

      <div className="divide-y divide-[var(--border-subtle)]">
        {visibleItems.map((edu, index) => (
          <article
            key={edu.id}
            className="px-5 sm:px-6 py-6 hover:bg-[var(--bg-hover)]/40 transition-colors"
          >
            <div className="flex items-start gap-4">
              {/* Chronological Left Thread Column */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[#1D9BF0]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                {index < visibleItems.length - 1 && (
                  <div className="w-0.5 flex-1 min-h-[24px] bg-[var(--border-subtle)] mt-2" />
                )}
              </div>

              {/* Right Content */}
              <div className="flex-1 min-w-0 space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-semibold text-[#1D9BF0]">{edu.level}</span>
                      {edu.isPlaceholder && <PlaceholderBadge label="Placeholder" />}
                    </div>
                    <h3 className="text-[16px] font-bold text-[var(--text-primary)] mt-0.5">
                      {edu.degree}
                    </h3>
                    {edu.specialization && (
                      <p className="text-[14px] font-medium text-[var(--text-primary)]">
                        {edu.specialization}
                      </p>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)] shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.startYear} – {edu.endYear}
                  </span>
                </div>

                <div className="text-[14px] text-[var(--text-secondary)]">
                  <p className="font-medium text-[var(--text-primary)]">{edu.collegeOrSchool}</p>
                  <p>{edu.universityOrBoard}</p>
                </div>

                <p className="text-[14px] text-[var(--text-secondary)]">
                  {edu.gradeLabel}:{' '}
                  <strong className="text-[var(--text-primary)]">{edu.gradeValue}</strong>
                </p>

                {edu.coursework.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#1D9BF0]" />
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-0.5 rounded-full text-[12px] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.achievements.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#00BA7C]" />
                      Academic Achievements
                    </p>
                    <ul className="space-y-1 text-[13px] text-[var(--text-secondary)]">
                      {edu.achievements.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
