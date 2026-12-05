import {
  ArrowUpRight,
  AtSign,
  Code2,
  Copy,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { PlaceholderBadge } from '../components/common/PlaceholderBadge';
import { StickyHeader } from '../components/common/StickyHeader';
import { portfolioConfig } from '../config/portfolio';
import { useToast } from '../context/ToastContext';
import type { SocialProfileItem } from '../types/portfolio';

function getPlatformIcon(platform: SocialProfileItem['platform']) {
  switch (platform) {
    case 'GitHub':
      return Github;
    case 'LinkedIn':
      return Linkedin;
    case 'Instagram':
      return Instagram;
    case 'LeetCode':
      return Code2;
    case 'HackerRank':
      return Terminal;
    case 'X.com':
      return AtSign;
    case 'Email':
      return Mail;
    default:
      return Globe;
  }
}

export function SocialsPage() {
  const { showToast } = useToast();
  const { socialProfiles } = portfolioConfig;

  const handleCopy = (value: string) => {
    navigator.clipboard?.writeText(value).then(
      () => showToast(`Copied ${value}`, 'success'),
      () => showToast('Could not copy to clipboard', 'error')
    );
  };

  return (
    <div>
      <StickyHeader
        title="Social Profiles"
        subtitle="Connect across developer platforms and direct contact"
      />

      {socialProfiles.length === 0 ? (
        <div className="px-5 sm:px-6 py-12 text-center space-y-2">
          <p className="text-[16px] font-bold text-[var(--text-primary)]">
            No social profiles configured
          </p>
          <p className="text-[14px] text-[var(--text-secondary)]">
            Add social links inside src/config/portfolio.ts.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-subtle)]">
          {socialProfiles.map((item) => {
            const Icon = getPlatformIcon(item.platform);
            const isMail = item.platform === 'Email';
            const copyTarget = item.copyValue || (!isMail ? item.url : undefined);

            return (
              <article
                key={item.id}
                className="px-5 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--bg-hover)]/40 transition-colors"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[#1D9BF0] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[15px] font-bold text-[var(--text-primary)]">
                        {item.platform}
                      </h2>
                      <span className="text-[13px] font-mono text-[var(--text-secondary)] truncate">
                        {item.username}
                      </span>
                      {item.isPlaceholder && <PlaceholderBadge label="Placeholder" />}
                    </div>
                    <p className="text-[14px] leading-snug text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-14 sm:pl-0">
                  <a
                    href={item.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-bold border border-[var(--border-strong)] bg-transparent hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors"
                  >
                    <span>{isMail ? 'Send Email' : 'Visit'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {copyTarget && (
                    <button
                      type="button"
                      onClick={() => handleCopy(copyTarget)}
                      aria-label={`Copy ${item.platform} ${isMail ? 'address' : 'link'}`}
                      title={`Copy ${isMail ? 'email' : 'link'}`}
                      className="p-2 rounded-full border border-[var(--border-strong)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
