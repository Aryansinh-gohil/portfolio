import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';
import { PlaceholderBadge } from '../common/PlaceholderBadge';

export function ExperienceList() {
  const { experience } = portfolioConfig;

  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      {experience.map((exp, index) => (
        <article
          key={exp.id}
          className="px-5 sm:px-6 py-6 hover:bg-[var(--bg-hover)]/40 transition-colors"
        >
          <div className="flex items-start gap-4">
            {/* Company Initials + Chronological Thread */}
            <div className="flex flex-col items-center shrink-0">
              <div
                className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center font-bold text-[13px] text-[#1D9BF0]"
                aria-hidden="true"
              >
                {exp.companyInitials}
              </div>
              {index < experience.length - 1 && (
                <div className="w-0.5 flex-1 min-h-[24px] bg-[var(--border-subtle)] mt-2" />
              )}
            </div>

            <div className="flex-1 min-w-0 space-y-4">
              {/* Role & Company */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                      {exp.designation}
                    </h3>
                    {exp.isPlaceholder && <PlaceholderBadge label="Placeholder" />}
                  </div>
                  <p className="text-[14px] font-medium text-[var(--text-secondary)] mt-0.5">
                    {exp.companyName} · {exp.employmentType}
                  </p>
                </div>
              </div>

              {/* Duration & Location */}
              <div className="flex flex-wrap items-center gap-4 text-[13px] text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {exp.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {exp.location}
                </span>
              </div>

              {/* Responsibilities */}
              <div className="space-y-1.5">
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#1D9BF0]" />
                  Responsibilities
                </h4>
                <ul className="space-y-1.5 text-[14px] text-[var(--text-primary)]">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#1D9BF0] mt-0.5">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Achievements */}
              {exp.achievements.length > 0 && (
                <div className="space-y-1">
                  <h4 className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00BA7C]" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-1 text-[14px] text-[var(--text-secondary)]">
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx}>• {ach}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Used */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-full text-[12px] font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
