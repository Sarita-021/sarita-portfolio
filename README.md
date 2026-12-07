# Sarita — Portfolio Website

A responsive, dark editorial portfolio for Sarita, an AI Engineer. Built with React, TypeScript, Vite, Tailwind CSS v4, React Router, Framer Motion and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Personal assets

Replace these placeholders with your own files:

- `public/images/photo.jpg` — profile photograph
- `public/resume/resume.pdf` — updated resume

The site gracefully displays an initials fallback if `photo.jpg` is not present. Keep the resume file path unchanged or update the Resume links in `src/components/Navbar.tsx` and `src/pages/Home.tsx`.

## Content updates

Most portfolio content is centralized in `src/data/portfolio.ts`:

- `projects` — project cards and case-study content
- `skillGroups` — skill categories
- `experiences` — experience timeline
- `achievements` — achievement cards

## Routes

- `/` — Home
- `/about` — About and skills
- `/projects` — Project collection
- `/projects/:slug` — Project case study
- `/experience` — Experience timeline
- `/achievements` — Achievements and community
- `/contact` — Contact links

## Before publishing

1. Add your photo and updated resume to the public asset paths above.
2. Verify all project descriptions, metrics and links.
3. Review MediAuth content for employer confidentiality before publishing.
4. Confirm contact details and social links.
5. Run `npm run build` and test all routes on mobile and desktop.

Project details that have not yet been verified are intentionally described conservatively. No proprietary MediAuth architecture or internal Infosys information is included.
