import { ArrowUpRight, ExternalLink, Link2, Pin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioConfig } from '../../config/portfolio';
import { useToast } from '../../context/ToastContext';
import type { FeedPost } from '../../types/portfolio';
import { PlaceholderBadge } from '../common/PlaceholderBadge';
import { TechBadge } from '../common/TechBadge';

interface FeedPostCardProps {
  post: FeedPost;
  onOpenProject?: (slug: string) => void;
}

export function FeedPostCard({ post, onOpenProject }: FeedPostCardProps) {
  const { profile } = portfolioConfig;
  const { showToast } = useToast();

  const handleCopyPostAnchor = () => {
    const shareUrl = `${window.location.origin}/#${post.id}`;
    navigator.clipboard?.writeText(shareUrl).then(
      () => showToast('Update link copied to clipboard', 'success'),
      () => showToast('Could not copy link', 'error')
    );
  };

  return (
    <article
      id={post.id}
      className="px-5 sm:px-6 py-5 border-b border-[var(--border-subtle)] hover:bg-[var(--bg-hover)]/60 transition-colors"
    >
      {post.pinned && (
        <div className="flex items-center gap-2 ml-9 mb-2.5 text-[12px] font-semibold text-[var(--text-secondary)]">
          <Pin className="w-3.5 h-3.5 text-[#1D9BF0]" />
          <span>Pinned Update</span>
        </div>
      )}

      <div className="flex items-start gap-4">
        <Link to="/profile" className="shrink-0">
          <img
            src={profile.avatarUrl}
            alt={profile.fullName}
            loading="lazy"
            className="w-10 h-10 rounded-full object-cover border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
          />
        </Link>

        <div className="flex-1 min-w-0">
          {/* Post Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 text-[14px] min-w-0">
              <Link
                to="/profile"
                className="font-bold text-[var(--text-primary)] hover:underline truncate"
              >
                {profile.fullName}
              </Link>
              <span className="text-[var(--text-secondary)] truncate">@{profile.username}</span>
              <span className="text-[var(--text-secondary)]">·</span>
              <span className="text-[var(--text-secondary)] text-[13px]">{post.date}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {post.isPlaceholder && <PlaceholderBadge label="Placeholder" />}
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[#1D9BF0]">
                {post.categoryLabel}
              </span>
            </div>
          </div>

          {/* Post Body */}
          <p className="mt-2.5 text-[15px] leading-[1.5] text-[var(--text-primary)] whitespace-pre-line">
            {post.content}
          </p>

          {/* Optional Project Screenshot */}
          {post.screenshotUrl && (
            <div
              onClick={() => post.relatedProjectSlug && onOpenProject?.(post.relatedProjectSlug)}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && post.relatedProjectSlug) {
                  e.preventDefault();
                  onOpenProject?.(post.relatedProjectSlug);
                }
              }}
              role={post.relatedProjectSlug ? 'button' : undefined}
              tabIndex={post.relatedProjectSlug ? 0 : undefined}
              className={`mt-3.5 rounded-2xl border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-secondary)] ${
                post.relatedProjectSlug
                  ? 'cursor-pointer hover:border-[var(--border-strong)] transition-colors'
                  : ''
              }`}
            >
              <img
                src={post.screenshotUrl}
                alt={post.screenshotAlt || 'Project preview'}
                loading="lazy"
                className="w-full h-auto max-h-72 object-cover"
              />
            </div>
          )}

          {/* Technology Tags */}
          {post.tags.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-2">
              {post.category === 'skill'
                ? post.tags.map((tag) => <TechBadge key={tag} name={tag} />)
                : post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-[12px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                    >
                      #{tag}
                    </span>
                  ))}
            </div>
          )}

          {/* Relevant Links (No fake likes/comments/followers) */}
          <div className="mt-4 flex flex-wrap items-center gap-6 text-[13px]">
            {post.relatedProjectSlug && onOpenProject && (
              <button
                type="button"
                onClick={() => onOpenProject(post.relatedProjectSlug!)}
                className="inline-flex items-center gap-1 font-semibold text-[#1D9BF0] hover:underline cursor-pointer"
              >
                <span>Open Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}

            {post.links?.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.url}
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[#1D9BF0] transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </Link>
              )
            )}

            <button
              type="button"
              onClick={handleCopyPostAnchor}
              aria-label="Copy update link"
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ml-auto cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Copy link</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
