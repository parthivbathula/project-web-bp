import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { ProfileHeader } from './components/ProfileHeader';
import { ResourceList } from './components/ResourceList';
import { siteConfig } from './data/siteConfig';

export function App() {
  useEffect(() => {
    document.title = `${siteConfig.profile.name} — ${siteConfig.profile.description}`;
  }, []);

  return (
    <div className="min-h-svh w-full bg-canvas text-ink">
      {/* Keyboard accessibility skip link */}
      <a
        href="#resources-main"
        className="sr-only fixed top-3 left-3 z-50 rounded-full bg-ink px-4 py-2 text-sm font-medium text-surface shadow-md focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-ink/40"
      >
        Skip to resources
      </a>

      {/* Centered mobile-first layout shell (~90% width on mobile, capped cleanly on tablet/desktop) */}
      <div className="mx-auto w-[90%] max-w-[560px] sm:w-full sm:px-6 md:max-w-[580px]">
        <ProfileHeader
          profile={siteConfig.profile}
          socialLinks={siteConfig.socialLinks}
        />

        <main id="resources-main" tabIndex={-1} className="focus:outline-none">
          <ResourceList resources={siteConfig.resources} />
        </main>

        <Footer
          footer={siteConfig.footer}
          socialLinks={siteConfig.socialLinks}
        />
      </div>
    </div>
  );
}

export default App;
