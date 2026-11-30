# Nabeel Ahmad — Portfolio

Personal portfolio built with Next.js 15, TypeScript, Tailwind CSS v4, and Lucide icons.
It exports to a fully static site (no server needed).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content

All text lives in **`src/content/site.ts`**: experience, projects, skills, links, and the About copy.
Change it there; the components read from it.

To replace the resume, overwrite **`public/Nabeel_Ahmad_Resume.pdf`** (keep the same file name).

## Build

```bash
npm run build      # writes the static site to out/
```

Before building for the live site, set your domain so SEO tags, the sitemap, and the
social share image use the right URL:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
```

## Deploy

- **Vercel (easiest):** import the repo at vercel.com, add `NEXT_PUBLIC_SITE_URL` under
  Environment Variables, deploy. Vercel detects Next.js automatically.
- **Netlify:** build command `npm run build`, publish directory `out`.
- **GitHub Pages / any static host:** upload the contents of `out/`.

## Structure

```
src/
  app/          layout (SEO metadata, fonts), page, icon, sitemap, robots, share image
  components/   Header, Hero, About, Experience, Projects, Skills, Education, Contact, Footer
  content/      site.ts — all portfolio content
public/         resume PDF
```
