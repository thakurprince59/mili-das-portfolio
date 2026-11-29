# Mili Das — Professional Educator Portfolio

A responsive academic and teaching portfolio for Mili Das, a final-year B.A. B.Ed. Geography honours student and aspiring educator at the Regional Institute of Education, Bhubaneswar.

**Live website:** <https://mili-das-portfolio.vercel.app/>  
**GitHub repository:** <https://github.com/thakurprince59/mili-das-portfolio>

## Features

- Personal photographs supplied by Mili, with optimized display sizes and lazy loading for the secondary image.
- Responsive layouts, a mobile-friendly navigation menu, accessible skip link, and keyboard-visible focus.
- Animated page introduction and scroll-triggered section reveals, with support for reduced-motion preferences.
- Portfolio sections for education, CTET Paper II, classroom experience, skills, interests, future goals, and contact.
- Search-friendly metadata, a custom favicon, and Vercel-ready Vite production settings.
- Email and LinkedIn remain clearly identified placeholders: no unverified personal contact details or links are invented.
- No CV download button is shown because no CV file has been supplied.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Develop locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

Vite writes the ready-to-deploy website to `dist/`. `npm run build` first performs a strict TypeScript check.

## Update personal information

- Replace `public/assets/mili-das-profile.jpg` and `public/assets/mili-das-academic-portrait.jpg` to update the photographs.
- Add verified contact information in `src/components/sections.tsx` when it is available; the current email and LinkedIn entries are non-clickable placeholders.
- Add a real CV before creating a download link.
- Edit portfolio copy in `src/components/Hero.tsx` and `src/components/sections.tsx`.

## Vercel deployment

Import the Git repository into a Vercel project or run `vercel` from the project directory. Project settings are also provided in `vercel.json`:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Connect the Vercel project to the `main` branch in its project settings to enable automatic deployments on push. The final project domain is assigned by Vercel and must be confirmed in the Vercel dashboard.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React.
