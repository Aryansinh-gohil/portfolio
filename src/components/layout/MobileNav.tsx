import { useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navigation';
import { portfolioConfig } from '../../config/portfolio';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { useTheme } from '../../context/ThemeContext';

export function MobileNav() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { triggerResumeDownload } = usePortfolioUI();
  const { profile } = portfolioConfig;

  const primaryItems = NAV_ITEMS.filter((item) => item.primaryMobile);
  const secondaryItems = NAV_ITEMS.filter((item) => !item.primaryMobile);

  return (
    <>
      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] flex items-center justify-around px-1"
      >
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              aria-label={item.label}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg transition-colors ${
                  isActive ? 'text-[#1D9BF0]' : 'text-[var(--text-secondary)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} />
                  <span className="text-[10px] font-medium">{item.shortLabel}</span>
                </>
              )}
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open more sections"
          className="flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg text-[var(--text-secondary)] cursor-pointer"
        >
          <Menu className="w-5 h-5" strokeWidth={1.8} />
          <span className="text-[10px] font-medium">More</span>
        </button>
      </nav>

      {/* Mobile "More" Drawer */}
      {drawerOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/70 flex items-end"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="More navigation links"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 pb-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="w-10 h-10 rounded-full object-cover border border-[var(--border-subtle)]"
                />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold truncate">{profile.fullName}</p>
                  <p className="text-[13px] text-[var(--text-secondary)] truncate">
                    @{profile.username}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {secondaryItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setDrawerOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-[14px] font-medium transition-colors ${
                        isActive
                          ? 'border-[#1D9BF0] bg-[#1D9BF0]/10 text-[#1D9BF0]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  triggerResumeDownload();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#1D9BF0] hover:bg-[#1A8CD8] text-white font-bold text-[14px] whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
