import type { SiteConfig } from '../data/siteConfig';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  footer: SiteConfig['footer'];
  socialLinks: SiteConfig['socialLinks'];
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ footer, socialLinks }: FooterProps) {

  return (
    <footer className="mt-12 flex flex-col items-center pb-12 text-center sm:mt-14 sm:pb-16">
      {/* Subtle hairline divider */}
      <div
        aria-hidden="true"
        className="mb-8 h-px w-12 rounded-full bg-border-strong/80"
      />

      {/* Short placeholder tagline */}
      <p className="max-w-[46ch] text-balance text-[0.875rem] leading-[1.6] text-ink-muted">
        {footer.tagline}
      </p>

      {/* Secondary social media links */}
      <div className="mt-5 w-full">
        <SocialLinks
          links={socialLinks}
          variant="footer"
          ariaLabel="Footer social links"
        />
      </div>

      {/* Copyright & subtle personal branding mark */}
      <div className="mt-7 flex flex-col items-center gap-2 text-[0.78rem] text-ink-subtle">
        <p>
          &copy; {CURRENT_YEAR} {footer.copyrightName}. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5 font-medium tracking-[0.01em] text-ink-subtle">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 fill-current text-accent"
          >
            <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
          </svg>
          <span>{footer.brandLabel}</span>
        </p>
      </div>
    </footer>
  );
}
