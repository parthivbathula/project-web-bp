# Personal Link-in-Bio Website

A minimalist, mobile-first personal Link-in-Bio and resource hub built with **React**, **Vite**, **TypeScript**, **Tailwind CSS v4**, and **Lucide React**.

## Features

- Warm minimalist palette (`#F5EEDF` background, `#FFFCF3` rounded cards, `#242424` ink, `#555555` secondary text)
- Single centralized configuration file (`src/data/siteConfig.ts`) for profile details, social links, resource cards, and footer text
- Responsive mobile-first layout (`90%` width on mobile, centered max-width container on tablet/desktop)
- Copy-link share button, external link safety (`rel="noopener noreferrer"`), keyboard accessibility, and reduced-motion support
- Automatic GitHub Pages deployment via GitHub Actions

## Project Structure

```text
src/
  components/
    ProfileHeader.tsx
    SocialLinks.tsx
    ResourceCard.tsx
    ResourceList.tsx
    Footer.tsx
  data/
    siteConfig.ts
  App.tsx
  main.tsx
  index.css
public/
  avatar.jpg
  favicon.svg
```

## Customization

Edit all placeholder personal information, social URLs, resource titles, descriptions, icons, and links in **`src/data/siteConfig.ts`**.

To update your avatar or static social preview tags, replace `public/avatar.jpg` and update the metadata in `index.html`.

## Development

```bash
npm install
npm run dev      # Start dev server
npm run lint     # Run Oxlint checks
npm run build    # Type-check and build production bundle
```

## Deployment (GitHub Pages)

- **Repository**: https://github.com/parthivbathula/project-web-bp
- **Live Site**: https://parthivbathula.github.io/project-web-bp/

Pushing to `main` triggers `.github/workflows/deploy.yml` to build and deploy the `dist/` bundle automatically to GitHub Pages.
