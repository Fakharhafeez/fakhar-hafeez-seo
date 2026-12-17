# fakhar-hafeez-seo

Personal brand and professional portfolio for **Fakhar Hafeez** — SEO Team Lead, Web Developer, and Digital Marketing Specialist.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (`@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** & **Lucide React**

## Project Structure

- `src/data/portfolioData.ts` — Centralized configuration for profile details, metrics, experience timeline, projects, case studies, social media portfolio, testimonials, and contact links.
- `src/types/portfolio.ts` — TypeScript interfaces for all portfolio data structures.
- `src/components/` — Modular UI sections, case study page, lightbox modal, and 404 page.
- `public/` — Static assets (`favicon.svg`, `robots.txt`, `sitemap.xml`, and CV PDF).

## Run Locally

**Prerequisites:** Node.js (v20+ LTS recommended)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Type-check:
   ```bash
   npm run lint
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
