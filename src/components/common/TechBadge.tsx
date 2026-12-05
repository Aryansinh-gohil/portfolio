import {
  Box,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Network,
  Palette,
  Radar,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  java: Cpu,
  javascript: Braces,
  typescript: Braces,
  csharp: Code2,
  c: Code2,
  python: Terminal,
  sql: Database,
  spring: Server,
  dotnet: Server,
  net: Server,
  aspnetcore: Server,
  mvc: Layers,
  hibernate: Database,
  node: Server,
  express: Workflow,
  api: Globe,
  restapis: Globe,
  microservices: Network,
  react: Code2,
  reactjs: Code2,
  angular: Code2,
  tailwind: Palette,
  tailwindcss: Palette,
  html: FileCode2,
  css: Palette,
  postgres: Database,
  mysql: Database,
  mongo: HardDrive,
  redis: Zap,
  docker: Box,
  aws: Cloud,
  git: GitBranch,
  github: GitBranch,
  postman: Globe,
  visualstudio: Terminal,
  vscode: Code2,
  intellij: Terminal,
  intellijidea: Terminal,
  linux: Terminal,
  cicd: Workflow,
  kafka: Zap,
  grpc: Network,
  gateway: ShieldCheck,
  eureka: Radar,
};

interface TechBadgeProps {
  name: string;
  iconKey?: string;
  highlighted?: boolean;
  onClick?: () => void;
}

export function TechBadge({ name, iconKey, highlighted = false, onClick }: TechBadgeProps) {
  const normalizedKey = iconKey || name.toLowerCase().replace(/[^a-z]/g, '');
  const Icon =
    ICON_MAP[normalizedKey] ||
    (normalizedKey.includes('spring')
      ? Server
      : normalizedKey.includes('react')
        ? Code2
        : normalizedKey.includes('docker')
          ? Box
          : normalizedKey.includes('kafka')
            ? Zap
            : normalizedKey.includes('sql') || normalizedKey.includes('mongo')
              ? Database
              : Code2);

  const baseClass =
    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium border transition-colors';
  const stateClass = highlighted
    ? 'border-[#1D9BF0] bg-[#1D9BF0]/10 text-[#1D9BF0]'
    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]';

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${baseClass} ${stateClass} cursor-pointer`}>
        <Icon className="w-3.5 h-3.5 text-[#1D9BF0] shrink-0" strokeWidth={1.8} />
        <span>{name}</span>
      </button>
    );
  }

  return (
    <span className={`${baseClass} ${stateClass}`}>
      <Icon className="w-3.5 h-3.5 text-[#1D9BF0] shrink-0" strokeWidth={1.8} />
      <span>{name}</span>
    </span>
  );
}
