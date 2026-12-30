import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';
import { SocialLinks } from './SocialLinks';

interface ProfileHeaderProps {
  profile: SiteConfig['profile'];
  socialLinks: SiteConfig['socialLinks'];
}

export function ProfileHeader({ profile, socialLinks }: ProfileHeaderProps) {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleCopyPageLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Fallback for environments where Clipboard API is restricted
      const input = document.createElement('input');
      input.value = url;
      input.setAttribute('readonly', '');
      input.style.position = 'absolute';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(input);
      }
    }

    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <header className="animate-soft-rise relative flex flex-col items-center pt-10 pb-8 text-center sm:pt-14 sm:pb-10">
      {/* Subtle quick-share button aligned to top-right of centered column */}
      <div className="absolute top-6 right-0 sm:top-8">
        <button
          id="copy-profile-link"
          type="button"
          onClick={handleCopyPageLink}
          aria-label={copied ? 'Page link copied' : 'Copy page link'}
          title={copied ? 'Copied link!' : 'Copy link'}
          className="social-circle inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          {copied ? (
            <Check className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Share2 className="h-[16px] w-[16px]" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
        <span
          role="status"
          aria-live="polite"
          className="sr-only"
        >
          {copied ? 'Page link copied to clipboard.' : ''}
        </span>
      </div>

      {/* Circular profile avatar / logo */}
      <div className="relative mb-5 h-24 w-24 overflow-hidden rounded-full border border-border-strong/80 bg-surface-subtle p-0.5 shadow-[0_2px_10px_rgba(36,36,36,0.06)] sm:h-[104px] sm:w-[104px]">
        {!imageError && profile.image ? (
          <img
            src={profile.image}
            alt={profile.imageAlt}
            onError={() => setImageError(true)}
            className="h-full w-full scale-[1.28] rounded-full object-cover"
          />
        ) : (
          <div
            aria-label={profile.imageAlt}
            className="flex h-full w-full items-center justify-center rounded-full bg-surface text-2xl font-semibold tracking-tight text-ink"
          >
            {profile.initials}
          </div>
        )}
      </div>

      {/* Profile Name */}
      <h1 className="text-[1.75rem] leading-[1.15] font-bold tracking-[-0.025em] text-ink sm:text-[2rem]">
        {profile.name}
      </h1>

      {/* Profile Bio / Description */}
      <p className="mt-2.5 max-w-[34ch] text-[0.95rem] leading-[1.55] font-normal text-ink-muted sm:text-[1rem]">
        {profile.description}
      </p>

      {/* Social Links Row */}
      <div className="mt-6 w-full">
        <SocialLinks links={socialLinks} variant="header" ariaLabel="Primary social links" />
      </div>
    </header>
  );
}
