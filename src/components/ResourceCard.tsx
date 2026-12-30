import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Compass,
  Cpu,
  FolderGit2,
  Globe,
  GraduationCap,
  Map,
  MessageSquareText,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ResourceIconName, ResourceItem } from '../data/siteConfig';

const ICON_MAP: Record<ResourceIconName, LucideIcon> = {
  briefcase: Briefcase,
  sparkles: Sparkles,
  map: Map,
  'message-square-text': MessageSquareText,
  cpu: Cpu,
  compass: Compass,
  'code-2': Code2,
  'folder-git-2': FolderGit2,
  'graduation-cap': GraduationCap,
  globe: Globe,
};

interface ResourceCardProps {
  resource: ResourceItem;
  index: number;
}

export function ResourceCard({ resource, index }: ResourceCardProps) {
  const Icon = ICON_MAP[resource.icon] ?? Globe;
  const delayMs = Math.min(index * 24, 150);

  return (
    <a
      id={`resource-${resource.id}`}
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${resource.title} — ${resource.description} (opens in a new tab)`}
      style={{ animationDelay: `${40 + delayMs}ms` }}
      className="link-card animate-soft-rise group flex w-full items-center gap-4 rounded-[20px] px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:gap-[18px] sm:px-6 sm:py-[18px]"
    >
      {/* Subtle icon container */}
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border-warm/80 bg-surface-subtle text-ink transition-colors duration-200 group-hover:border-border-strong group-hover:bg-canvas sm:h-12 sm:w-12"
      >
        <Icon className="h-[19px] w-[19px] sm:h-[20px] sm:w-[20px]" strokeWidth={1.7} />
      </span>

      {/* Title & supporting description */}
      <span className="min-w-0 flex-1">
        <span className="block text-[0.97rem] leading-[1.35] font-semibold tracking-[-0.012em] text-ink sm:text-[1.01rem]">
          {resource.title}
        </span>
        <span className="mt-1 block text-pretty text-[0.84rem] leading-[1.45] font-normal text-ink-muted sm:text-[0.875rem]">
          {resource.description}
        </span>
      </span>

      {/* Quiet external link cue */}
      <span
        aria-hidden="true"
        className="shrink-0 text-accent transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
      >
        <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.85} />
      </span>
    </a>
  );
}
