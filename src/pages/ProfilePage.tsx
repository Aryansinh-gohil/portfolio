import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Download,
  GraduationCap,
  Link as LinkIcon,
  Mail,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlaceholderBadge } from '../components/common/PlaceholderBadge';
import { StickyHeader } from '../components/common/StickyHeader';
import { TechBadge } from '../components/common/TechBadge';
import { ProjectCard } from '../components/projects/ProjectCard';
import { EducationList } from '../components/sections/EducationList';
import { ExperienceList } from '../components/sections/ExperienceList';
import { HackathonsList } from '../components/sections/HackathonsList';
import { SkillsGrid } from '../components/sections/SkillsGrid';
import { portfolioConfig } from '../config/portfolio';
import { usePortfolioUI } from '../context/PortfolioUIContext';

type ProfileTabId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'education'
  | 'skills'
  | 'hackathons';

const PROFILE_TABS: { id: ProfileTabId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'hackathons', label: 'Hackathons' },
];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTabId>('about');
  const { openProject, triggerResumeDownload } = usePortfolioUI();
  const {
    profile,
    projects,
    experience,
    hackathons,
    skillCategories,
    socialProfiles,
    sidebarWidgets,
  } = portfolioConfig;

  const primarySkills = skillCategories.flatMap((cat) => cat.skills).slice(0, 8);

  const sortedProjects = [...projects].sort(
    (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))
  );

  const verifiedExperienceCount = experience.filter((e) => !e.isPlaceholder).length;
  const verifiedHackathonCount = hackathons.filter((h) => !h.isPlaceholder).length;

  return (
    <div>
      {/* Sticky Profile Header */}
      <StickyHeader
        title={profile.fullName}
        subtitle={profile.designation}
        showBack
      />

      {/* Full-Width 3:1 Rectangular Cover Image (No rounded corners) */}
      <div className="w-full aspect-[3/1] bg-[#242629] border-b border-[var(--border-subtle)] overflow-hidden rounded-none">
        <img
          src={profile.coverUrl}
          alt={`${profile.fullName} cover banner`}
          loading="lazy"
          className="w-full h-full object-cover rounded-none block"
        />
      </div>

      {/* Profile Header Details */}
      <div className="px-5 sm:px-6 pb-6">
        {/* Overlapping Circular Profile Picture + Desktop Outlined Action Pills */}
        <div className="flex items-end justify-between gap-4 -mt-[44px] sm:-mt-[74px] mb-3 sm:mb-4 relative z-10">
          <img
            src={profile.avatarUrl}
            alt={profile.fullName}
            loading="lazy"
            className="w-[88px] h-[88px] sm:w-[148px] sm:h-[148px] rounded-full object-cover border-4 sm:border-[5px] border-[var(--bg-primary)] bg-[var(--bg-secondary)] shrink-0"
          />

          <div className="hidden sm:flex flex-wrap items-center justify-end gap-2.5 pt-3">
            <button
              type="button"
              onClick={triggerResumeDownload}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[14px] font-bold border border-[var(--border-strong)] bg-transparent hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Resume</span>
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[14px] font-bold border border-[var(--border-strong)] bg-transparent hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Contact Me</span>
            </Link>
          </div>
        </div>

        {/* Mobile Action Pills (Full clean row below avatar) */}
        <div className="flex sm:hidden flex-wrap items-center gap-2.5 mb-4">
          <button
            type="button"
            onClick={triggerResumeDownload}
            className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-bold border border-[var(--border-strong)] bg-transparent hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Download Resume</span>
          </button>

          <Link
            to="/contact"
            className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-bold border border-[var(--border-strong)] bg-transparent hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>Contact Me</span>
          </Link>
        </div>

        {/* Name, @username & Designation */}
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[22px] font-extrabold leading-tight text-[var(--text-primary)]">
              {profile.fullName}
            </h2>
            {profile.isPlaceholder && <PlaceholderBadge label="Customize in portfolio.ts" />}
          </div>
          <p className="text-[15px] text-[var(--text-secondary)]">@{profile.username}</p>
          <p className="pt-1 text-[15px] font-medium text-[var(--text-primary)]">
            {profile.designation}
          </p>
        </div>

        {/* Short Biography / About Me */}
        <p className="mt-3.5 text-[15px] leading-[1.5] text-[var(--text-primary)]">
          {profile.bio}
        </p>

        {/* Horizontally Wrapping Metadata Row (X.com style) */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{profile.location}</span>
          </span>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 text-[#1D9BF0] hover:underline"
          >
            <Mail className="w-4 h-4 shrink-0 text-[var(--text-secondary)]" />
            <span>{profile.email}</span>
          </a>

          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1D9BF0] hover:underline"
            >
              <LinkIcon className="w-4 h-4 shrink-0 text-[var(--text-secondary)]" />
              <span>{profile.website.replace(/^https?:\/\//, '')}</span>
            </a>
          )}

          <span className="inline-flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>{profile.college}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>
              {profile.degree} · {profile.specialization}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 shrink-0" />
            <span>Graduation {profile.graduationYear}</span>
          </span>
        </div>

        {/* Inline Portfolio Statistics (No separate cards) */}
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
          <span className="text-[var(--text-secondary)]">
            <strong className="font-bold text-[var(--text-primary)]">{profile.cgpa}</strong> CGPA
          </span>
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className="text-[var(--text-secondary)] hover:underline cursor-pointer"
          >
            <strong className="font-bold text-[var(--text-primary)]">{projects.length}</strong>{' '}
            Projects
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('hackathons')}
            className="text-[var(--text-secondary)] hover:underline cursor-pointer"
          >
            <strong className="font-bold text-[var(--text-primary)]">
              {verifiedHackathonCount}
            </strong>{' '}
            Hackathons
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('experience')}
            className="text-[var(--text-secondary)] hover:underline cursor-pointer"
          >
            <strong className="font-bold text-[var(--text-primary)]">
              {verifiedExperienceCount}
            </strong>{' '}
            Experience
          </button>
        </div>

        {/* Primary Technical Skills Directly on Profile */}
        {primarySkills.length > 0 && (
          <div className="mt-4 pt-1 flex flex-wrap items-center gap-2">
            {primarySkills.map((skill) => (
              <TechBadge
                key={skill.name}
                name={skill.name}
                iconKey={skill.iconKey}
                onClick={() => setActiveTab('skills')}
              />
            ))}
          </div>
        )}
      </div>

      {/* X.com Profile Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Profile sections"
        className="flex border-b border-[var(--border-subtle)] overflow-x-auto no-scrollbar"
      >
        {PROFILE_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex-1 min-w-[96px] px-4 py-4 text-[15px] whitespace-nowrap hover:bg-[var(--bg-hover)] transition-colors cursor-pointer text-center"
            >
              <span
                className={
                  isActive
                    ? 'font-bold text-[var(--text-primary)]'
                    : 'font-medium text-[var(--text-secondary)]'
                }
              >
                {tab.label}
              </span>
              {isActive && (
                <span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-[4px] rounded-full bg-[#1D9BF0]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content (Full-width X.com timeline rows) */}
      <div>
        {activeTab === 'about' && (
          <div className="divide-y divide-[var(--border-subtle)]">
            <section className="px-5 sm:px-6 py-5 space-y-2.5">
              <h3 className="text-[16px] font-bold text-[var(--text-primary)]">About</h3>
              <p className="text-[15px] leading-[1.5] text-[var(--text-primary)]">{profile.bio}</p>
            </section>

            <section className="px-5 sm:px-6 py-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[16px] font-bold text-[var(--text-primary)]">Availability</h3>
                <span className="text-[13px] font-semibold text-[#00BA7C]">
                  {profile.availability.available ? 'Available' : 'Busy'}
                </span>
              </div>
              <p className="text-[14px] text-[var(--text-secondary)]">
                {profile.availability.status}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {profile.availability.roles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1.5 rounded-full text-[13px] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </section>

            {socialProfiles.length > 0 && (
              <section className="px-5 sm:px-6 py-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                    Social Profiles
                  </h3>
                  <Link
                    to="/socials"
                    className="text-[13px] font-semibold text-[#1D9BF0] hover:underline"
                  >
                    View all
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {socialProfiles.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target={soc.platform === 'Email' ? undefined : '_blank'}
                      rel={soc.platform === 'Email' ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-medium border border-[var(--border-subtle)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors"
                    >
                      <span className="font-semibold">{soc.platform}</span>
                      <span className="text-[var(--text-secondary)]">{soc.username}</span>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {sidebarWidgets.currentlyLearning.length > 0 && (
              <section className="px-5 sm:px-6 py-5 space-y-3">
                <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                  Currently Exploring
                </h3>
                <ul className="space-y-2.5">
                  {sidebarWidgets.currentlyLearning.map((item) => (
                    <li key={item.topic} className="text-[14px] leading-relaxed">
                      <span className="font-semibold text-[var(--text-primary)]">{item.topic}</span>
                      <span className="text-[var(--text-secondary)]"> — {item.detail}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="px-5 sm:px-6 py-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                  Academic Summary
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('education')}
                  className="text-[13px] font-semibold text-[#1D9BF0] hover:underline cursor-pointer"
                >
                  Full timeline
                </button>
              </div>
              <p className="text-[14px] text-[var(--text-primary)]">
                {profile.degree} in {profile.specialization}
              </p>
              <p className="text-[14px] text-[var(--text-secondary)]">
                {profile.college} · {profile.university} · CGPA: {profile.cgpa} · Graduation:{' '}
                {profile.graduationYear}
              </p>
            </section>
          </div>
        )}

        {activeTab === 'projects' && (
          <div>
            {sortedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={openProject} />
            ))}
          </div>
        )}

        {activeTab === 'experience' && <ExperienceList />}
        {activeTab === 'education' && <EducationList />}
        {activeTab === 'skills' && <SkillsGrid />}
        {activeTab === 'hackathons' && <HackathonsList />}
      </div>
    </div>
  );
}
