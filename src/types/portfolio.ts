export type ThemeMode = 'dark' | 'light';

export interface ProfileConfig {
  fullName: string;
  initials: string;
  username: string; // without @ or with @ normalized in UI
  designation: string;
  bio: string;
  location: string;
  website: string;
  email: string;
  college: string;
  university: string;
  degree: string;
  specialization: string;
  cgpa: string;
  graduationYear: string;
  joinedLabel: string;
  avatarUrl: string;
  coverUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  availability: {
    status: string;
    available: boolean;
    roles: string[];
  };
  isPlaceholder?: boolean;
}

export type FeedPostCategory =
  | 'project'
  | 'skill'
  | 'hackathon'
  | 'certification'
  | 'internship'
  | 'milestone'
  | 'github';

export interface FeedPost {
  id: string;
  category: FeedPostCategory;
  categoryLabel: string;
  date: string;
  content: string;
  screenshotUrl?: string;
  screenshotAlt?: string;
  tags: string[];
  links?: {
    label: string;
    url: string;
    external?: boolean;
  }[];
  relatedProjectSlug?: string;
  pinned?: boolean;
  isPlaceholder?: boolean;
}

export type ProjectCategory =
  | 'Microservices'
  | 'Full-Stack'
  | 'REST APIs'
  | 'Cloud & DevOps';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Production Ready' | 'Published';

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  detailedOverview: string;
  features: string[];
  techStack: string[];
  category: ProjectCategory;
  thumbnailUrl: string;
  githubUrl: string;
  liveDemoUrl?: string;
  status: ProjectStatus;
  developmentDate: string;
  pinned?: boolean;
  architectureHighlights?: string[];
}

export interface EducationItem {
  id: string;
  level: 'Higher Education' | 'Higher Secondary' | 'Secondary';
  collegeOrSchool: string;
  universityOrBoard: string;
  degree: string;
  specialization?: string;
  startYear: string;
  endYear: string;
  gradeLabel: string;
  gradeValue: string;
  coursework: string[];
  achievements: string[];
  isOptional?: boolean;
  isPlaceholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  companyName: string;
  companyInitials: string;
  designation: string;
  employmentType: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  isPlaceholder?: boolean;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface HackathonItem {
  id: string;
  name: string;
  organizer: string;
  date: string;
  teamName: string;
  projectDeveloped: string;
  problemStatement: string;
  technologies: string[];
  achievement: string;
  certificateUrl?: string;
  githubUrl?: string;
  isPlaceholder?: boolean;
}

export interface SocialProfileItem {
  id: string;
  platform:
    | 'GitHub'
    | 'LinkedIn'
    | 'Instagram'
    | 'LeetCode'
    | 'HackerRank'
    | 'X.com'
    | 'Email'
    | (string & {});
  username: string;
  description: string;
  url: string;
  copyValue?: string;
  isPlaceholder?: boolean;
}

export interface SidebarWidgetsConfig {
  currentlyLearning: {
    topic: string;
    detail: string;
  }[];
  githubStats: {
    isPlaceholder: boolean;
    repositories: string;
    contributions: string;
    primaryLanguages: string;
    profileUrl: string;
  };
}

export interface PortfolioConfig {
  profile: ProfileConfig;
  feedPosts: FeedPost[];
  projects: ProjectItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  skillCategories: SkillCategory[];
  hackathons: HackathonItem[];
  socialProfiles: SocialProfileItem[];
  sidebarWidgets: SidebarWidgetsConfig;
  web3formsAccessKey?: string; // Free Web3Forms access key from https://web3forms.com
  contactFormEndpoint?: string; // Optional custom form endpoint
}
