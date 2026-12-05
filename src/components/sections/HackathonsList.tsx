import { Award, Calendar, ExternalLink, Github, Trophy, Users } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';
import { PlaceholderBadge } from '../common/PlaceholderBadge';

export function HackathonsList() {
  const { hackathons } = portfolioConfig;

  if (hackathons.length === 0) {
    return (
      <div className="px-5 sm:px-6 py-12 text-center space-y-2">
        <p className="text-[16px] font-bold text-[var(--text-primary)]">No hackathons listed yet</p>
        <p className="text-[14px] text-[var(--text-secondary)]">
          Hackathon participation and achievements can be added in src/config/portfolio.ts.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      {hackathons.map((hack) => (
        <article
          key={hack.id}
          className="px-5 sm:px-6 py-6 hover:bg-[var(--bg-hover)]/40 transition-colors"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[#1D9BF0] shrink-0">
              <Trophy className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0 space-y-3.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[16px] font-bold text-[var(--text-primary)]">{hack.name}</h3>
                    {hack.isPlaceholder && <PlaceholderBadge label="Placeholder" />}
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    Organized by {hack.organizer}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#00BA7C]">
                  <Award className="w-4 h-4" />
                  {hack.achievement}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[13px] text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {hack.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  Team: {hack.teamName}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-[14px] font-bold text-[var(--text-primary)]">
                  Project: {hack.projectDeveloped}
                </p>
                <p className="text-[14px] leading-[1.45] text-[var(--text-secondary)]">
                  {hack.problemStatement}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {hack.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-full text-[12px] font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-0.5 text-[13px]">
                {hack.certificateUrl && (
                  <a
                    href={hack.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1D9BF0] hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Certificate</span>
                  </a>
                )}
                {hack.githubUrl && (
                  <a
                    href={hack.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
