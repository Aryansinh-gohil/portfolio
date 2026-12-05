import { ArrowUpRight, ExternalLink, Github, Pin } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { profile } = portfolioConfig;

  const statusTone =
    project.status === 'Production Ready' || project.status === 'Published'
      ? 'text-[#00BA7C] border-[#00BA7C]/40 bg-[#00BA7C]/10'
      : project.status === 'In Progress'
        ? 'text-[#FFD400] border-[#FFD400]/40 bg-[#FFD400]/10'
        : 'text-[#1D9BF0] border-[#1D9BF0]/40 bg-[#1D9BF0]/10';

  return (
    <article className="px-5 sm:px-6 py-5 border-b border-[var(--border-subtle)] hover:bg-[var(--bg-hover)]/60 transition-colors">
      {project.pinned && (
        <div className="flex items-center gap-2 ml-9 mb-2.5 text-[12px] font-semibold text-[var(--text-secondary)]">
          <Pin className="w-3.5 h-3.5 text-[#1D9BF0]" />
          <span>Pinned Project</span>
        </div>
      )}

      <div className="flex items-start gap-4">
        <img
          src={profile.avatarUrl}
          alt={profile.fullName}
          loading="lazy"
          className="w-10 h-10 rounded-full object-cover border border-[var(--border-subtle)] shrink-0 bg-[var(--bg-secondary)]"
        />

        <div className="flex-1 min-w-0">
          {/* Author & Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0 text-[14px]">
              <span className="font-bold text-[var(--text-primary)] truncate">{profile.fullName}</span>
              <span className="text-[var(--text-secondary)] truncate">@{profile.username}</span>
              <span className="text-[var(--text-secondary)]">·</span>
              <span className="text-[var(--text-secondary)] text-[13px] shrink-0">
                {project.developmentDate}
              </span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${statusTone}`}>
              {project.status}
            </span>
          </div>

          {/* Project Title & Description */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="mt-2 text-left w-full group cursor-pointer"
          >
            <h3 className="text-[16px] font-bold text-[var(--text-primary)] group-hover:text-[#1D9BF0] transition-colors">
              {project.name}
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.45] text-[var(--text-primary)]">
              {project.shortDescription}
            </p>
          </button>

          {/* Embedded Link Card */}
          <div
            onClick={() => onSelect(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(project);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open details for ${project.name}`}
            className="mt-3.5 rounded-2xl border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <img
              src={project.thumbnailUrl}
              alt={`${project.name} architecture preview`}
              loading="lazy"
              className="w-full h-44 sm:h-52 object-cover border-b border-[var(--border-subtle)]"
            />
            <div className="p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[#1D9BF0]">{project.category}</span>
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--text-secondary)]">
                  Inspect architecture <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <ul className="space-y-1.5 text-[13px] text-[var(--text-secondary)]">
                {project.features.slice(0, 2).map((feature, i) => (
                  <li key={i} className="truncate">
                    • {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="mt-3.5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full text-[12px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Row (No fake engagement metrics) */}
          <div className="mt-4 flex flex-wrap items-center gap-6 text-[13px]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#1D9BF0] hover:underline cursor-pointer"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[#1D9BF0] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
