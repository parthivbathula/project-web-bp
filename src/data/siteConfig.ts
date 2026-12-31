/**
 * Centralized Site Configuration
 * -----------------------------------------------------------------------------
 * Edit ALL personal details, social links, resource cards, and footer copy here.
 * Every component reads directly from this file — no need to touch component code.
 */

export type SocialPlatform =
  | 'email'
  | 'instagram'
  | 'linkedin'
  | 'github'
  | 'youtube';

export type ResourceIconName =
  | 'briefcase'
  | 'sparkles'
  | 'map'
  | 'message-square-text'
  | 'cpu'
  | 'compass'
  | 'code-2'
  | 'folder-git-2'
  | 'graduation-cap'
  | 'globe';

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  label: string;
  /** Use mailto: for email links and full https:// URLs for external profiles */
  url: string;
  /** True for external links that should open in a new tab */
  external: boolean;
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  /** Placeholder URL — replace with your actual resource link later */
  url: string;
  icon: ResourceIconName;
  /** Set to false to temporarily hide a card without deleting it */
  enabled?: boolean;
}

export interface SiteConfig {
  profile: {
    name: string;
    description: string;
    image: string;
    imageAlt: string;
    /** Used as a fallback monogram if the profile image fails to load */
    initials: string;
  };
  /**
   * Direct contact & social handles for quick editing.
   * These populate both the header social icons and footer social links.
   */
  social: {
    email: string;
    instagramUrl: string;
    linkedinUrl: string;
    githubUrl: string;
    youtubeUrl: string;
  };
  /** Derived array of social link items in display order */
  socialLinks: SocialLinkItem[];
  /** Main stacked resource cards shown on the page */
  resources: ResourceItem[];
  footer: {
    tagline: string;
    copyrightName: string;
    brandLabel: string;
  };
}

const social = {
  email: 'hello@example.com',
  instagramUrl: 'https://instagram.com/yourhandle',
  linkedinUrl: 'https://www.linkedin.com/in/parthiv-bathula-883256393',
  githubUrl: 'https://github.com/parthivbathula',
  youtubeUrl: 'https://youtube.com/@yourhandle',
};

export const siteConfig: SiteConfig = {
  profile: {
    name: 'Parthiv Bathula',
    description: 'AI, Technology, Career & Learning Resources.',
    image: './avatar.jpg',
    imageAlt: 'Minimalist monogram avatar for Parthiv Bathula',
    initials: 'PB',
  },

  social,

  socialLinks: [
    {
      id: 'social-email',
      platform: 'email',
      label: 'Email',
      url: `mailto:${social.email}`,
      external: false,
    },
    {
      id: 'social-instagram',
      platform: 'instagram',
      label: 'Instagram',
      url: social.instagramUrl,
      external: true,
    },
    {
      id: 'social-linkedin',
      platform: 'linkedin',
      label: 'LinkedIn',
      url: social.linkedinUrl,
      external: true,
    },
    {
      id: 'social-github',
      platform: 'github',
      label: 'GitHub',
      url: social.githubUrl,
      external: true,
    },
    {
      id: 'social-youtube',
      platform: 'youtube',
      label: 'YouTube',
      url: social.youtubeUrl,
      external: true,
    },
  ],

  resources: [
    {
      id: 'career-opportunities',
      title: 'Career Opportunities & Internships',
      description: 'Curated job boards, remote roles, and internships.',
      url: 'https://example.com/career-opportunities',
      icon: 'briefcase',
      enabled: true,
    },
    {
      id: 'ai-tools',
      title: 'AI Tools & Resources',
      description: 'Practical AI assistants and productivity workflows.',
      url: 'https://example.com/ai-tools',
      icon: 'sparkles',
      enabled: true,
    },
    {
      id: 'learning-roadmaps',
      title: 'Free Learning Roadmaps',
      description: 'Step-by-step paths for AI and software skills.',
      url: 'https://example.com/learning-roadmaps',
      icon: 'map',
      enabled: true,
    },
    {
      id: 'ai-prompts',
      title: 'Useful AI Prompts',
      description: 'Prompt templates for research, writing, and code.',
      url: 'https://example.com/ai-prompts',
      icon: 'message-square-text',
      enabled: true,
    },
    {
      id: 'technology-resources',
      title: 'Technology Resources',
      description: 'Trusted newsletters, articles, and tech updates.',
      url: 'https://example.com/technology-resources',
      icon: 'cpu',
      enabled: true,
    },
    {
      id: 'career-guidance',
      title: 'Career Guidance',
      description: 'Resume guides, interviews, and portfolio advice.',
      url: 'https://example.com/career-guidance',
      icon: 'compass',
      enabled: true,
    },
    {
      id: 'developer-resources',
      title: 'Developer Resources',
      description: 'Docs, cheat sheets, APIs, and essential tooling.',
      url: 'https://example.com/developer-resources',
      icon: 'code-2',
      enabled: true,
    },
    {
      id: 'projects-coding',
      title: 'Projects & Coding Resources',
      description: 'Build ideas, open-source guides, and challenges.',
      url: 'https://example.com/projects-coding',
      icon: 'folder-git-2',
      enabled: true,
    },
    {
      id: 'free-courses',
      title: 'Free Courses & Certifications',
      description: 'Quality free courses and beginner certificates.',
      url: 'https://example.com/free-courses',
      icon: 'graduation-cap',
      enabled: true,
    },
    {
      id: 'important-websites',
      title: 'Important Websites',
      description: 'Bookmarked websites and handy daily utilities.',
      url: 'https://example.com/important-websites',
      icon: 'globe',
      enabled: true,
    },
  ],

  footer: {
    tagline: 'Curated resources for curious minds and builders.',
    copyrightName: 'Parthiv Bathula',
    brandLabel: 'Personal Resource Hub',
  },
};
