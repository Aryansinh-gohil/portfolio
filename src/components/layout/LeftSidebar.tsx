import { Moon, Sun } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navigation';
import { portfolioConfig } from '../../config/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { BrandMark } from '../common/BrandMark';

export function LeftSidebar() {
  const { theme, toggleTheme } = useTheme();
  const { profile } = portfolioConfig;

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden md:flex md:fixed md:top-0 md:left-0 md:bottom-0 z-30 flex-col justify-between w-[80px] lg:w-[260px] border-r border-[var(--border-subtle)] px-3 lg:px-5 py-5 shrink-0 select-none bg-[var(--bg-primary)]"
    >
      {/* Top: Logo + Nav Items + Prominent Pill Download Resume Button */}
      <div className="flex flex-col items-center lg:items-start gap-1.5 overflow-y-auto no-scrollbar">
        <NavLink
          to="/"
          aria-label="Home"
          className="w-[50px] h-[50px] rounded-full hover:bg-[var(--bg-hover)] flex items-center justify-center transition-colors mb-2"
        >
          <BrandMark size="lg" />
        </NavLink>

        <nav className="flex flex-col items-center lg:items-start gap-1.5 w-full">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                aria-label={item.label}
                title={item.label}
                className="group w-fit lg:w-full flex items-center"
              >
                {({ isActive }) => (
                  <div className="inline-flex items-center gap-4 px-4 py-3 lg:pr-6 rounded-full group-hover:bg-[var(--bg-hover)] transition-colors">
                    <Icon
                      className="w-[24px] h-[24px] shrink-0 text-[var(--text-primary)]"
                      strokeWidth={isActive ? 2.5 : 1.8}
                    />
                    <span
                      className={`hidden lg:inline text-[18px] leading-6 text-[var(--text-primary)] ${
                        isActive ? 'font-bold' : 'font-normal'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Picture, Name, Username & Theme Toggle */}
      <div className="pt-4 pb-1 flex flex-col lg:flex-row items-center justify-between gap-2.5">
        <NavLink
          to="/profile"
          className="flex items-center gap-3 p-2 rounded-full hover:bg-[var(--bg-hover)] transition-colors min-w-0 flex-1"
          title={`${profile.fullName} (@${profile.username})`}
        >
          <img
            src={profile.avatarUrl}
            alt={profile.fullName}
            loading="lazy"
            className="w-10 h-10 rounded-full object-cover border border-[var(--border-subtle)] shrink-0 bg-[var(--bg-secondary)]"
          />
          <div className="hidden lg:block min-w-0">
            <p className="text-[14px] font-bold text-[var(--text-primary)] truncate">
              {profile.fullName}
            </p>
            <p className="text-[13px] text-[var(--text-secondary)] truncate">
              @{profile.username}
            </p>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="p-2 rounded-full border border-[var(--border-subtle)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors shrink-0 cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}
