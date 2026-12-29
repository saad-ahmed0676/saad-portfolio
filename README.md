# Saad Ahmed

[Live portfolio](https://saad-ahmed-dev-portfolio.vercel.app/) · [GitHub](https://github.com/saad-ahmed0676)

This is my personal portfolio and coursework showcase. It includes a filterable project gallery, an interactive RISC-V pipeline and network packet walkthrough, and light and dark themes.

## Local development

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the production version, run `npm run lint`, then `npm run build` and `npm start`.

## Updating the site

- `lib/data.ts` contains my contact details, work history and education.
- `lib/projects.ts` contains the public project list. Use the repository name for `repo` and put matching 16:10 WebP illustrations in `public/projects/`. Only Sonic Classic Heroes links to the profile README.
- `components/About.tsx` and `components/Experience.tsx` contain my areas of work and the coursework examples.
- `public/resume.pdf` is the downloadable CV. The portrait uses `public/profile.jpg` and a matching SVG outline in `components/Portrait.tsx`.
- `app/globals.css` sets the theme colors and shared layouts. Each section has its own CSS module.

## Architecture

The site uses Next.js 16 App Router, React 19 and TypeScript. Geist fonts are served locally. The page is statically rendered, with client components for interactions. The site honors reduced motion and saves the selected color theme in local storage.

Vercel deploys the production site from the main branch.
