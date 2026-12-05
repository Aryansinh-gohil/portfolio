import {
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Share2,
  Trophy,
  User,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  path: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  primaryMobile?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/home', label: 'Home', shortLabel: 'Home', icon: Home, primaryMobile: true },
  { path: '/', label: 'Profile', shortLabel: 'Profile', icon: User, primaryMobile: true },
  { path: '/projects', label: 'Projects', shortLabel: 'Projects', icon: FolderGit2, primaryMobile: true },
  { path: '/education', label: 'Education', shortLabel: 'Education', icon: GraduationCap },
  { path: '/experience', label: 'Experience', shortLabel: 'Experience', icon: Briefcase },
  { path: '/hackathons', label: 'Hackathons', shortLabel: 'Hackathons', icon: Trophy },
  { path: '/skills', label: 'Skills', shortLabel: 'Skills', icon: Code2, primaryMobile: true },
  { path: '/socials', label: 'Social Profiles', shortLabel: 'Socials', icon: Share2 },
  { path: '/contact', label: 'Contact', shortLabel: 'Contact', icon: Mail, primaryMobile: true },
];
