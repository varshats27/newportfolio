# Varsha T S — Portfolio

A React + Vite + Tailwind CSS + Framer Motion portfolio, built from your resume as the single source
of truth. No invented experience, numbers, or claims — everything on the site traces back to your
resume content.

## What's already done for you

- Your **real resume PDF** is already in `public/Varsha_TS_Resume.pdf` (converted from your uploaded
  `.docx`), and the "Download Resume" button on the site downloads this exact file.
- Your **photo** is already in `public/varsha-portrait.jpg` and used in the hero section.
- Your **LinkedIn URL** from the resume is already wired in.

## 1. Before you go live — 2 things to fix

Open `src/data/site.js`:

1. **GitHub URL** — currently a placeholder (`https://github.com/YOUR-USERNAME`). Replace it with your
   real GitHub profile URL. Your resume didn't include one, so this wasn't invented.
2. **LinkedIn URL** — already filled in from your resume; double-check it's still correct.

```js
// src/data/site.js
export const site = {
  ...
  linkedin: 'https://www.linkedin.com/in/varsha-t-s-49b7312a1/',
  github: 'https://github.com/YOUR-USERNAME', // <-- replace this
  ...
}
```

## 2. Install

You need [Node.js](https://nodejs.org) 18+ installed. Then, inside this folder:

```bash
npm install
```

## 3. Run it locally

```bash
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## 4. Build for production

```bash
npm run build
```

This creates a `dist/` folder with the optimized, production-ready site.

To preview the production build locally before deploying:

```bash
npm run preview
```

## 5. Deploy to Vercel

**Option A — Vercel CLI**

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite and sets the correct build command (`npm run build`)
and output directory (`dist`).

**Option B — Vercel dashboard (no CLI)**

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will detect the Vite framework automatically. Click **Deploy**.
4. Your site will be live at a `*.vercel.app` URL, with an option to add a custom domain.

## 6. Replacing images

- **Portrait**: replace `public/varsha-portrait.jpg` with a new image of the same filename, or update
  the `portraitImage` path in `src/data/site.js` if you rename it. A 4:5 aspect ratio (portrait
  orientation) works best.
- **Resume PDF**: replace `public/Varsha_TS_Resume.pdf` with an updated resume, keeping the same
  filename — or update `resumePdf` in `src/data/site.js`.

## 7. Updating content

All editable content lives in `src/data/`:

- `site.js` — name, contact info, links, resume/photo paths
- `skills.js` — skill categories and hover descriptions
- `experience.js` — role, company, achievements
- `projects.js` — project details, tech stack, workflow steps, case-study copy
- `process.js` — the "How I Build" steps

You shouldn't need to touch component code to update your info — just edit these data files.

## 8. Wiring up the contact form

The contact form (`src/sections/Contact.jsx`) is fully built and structured, but **does not currently
send real emails** — it only logs the submission to the browser console, so nothing was faked or
misrepresented. To make it actually send messages, pick one:

**Formspree** (simplest — no backend code needed):
1. Create a free form at [formspree.io](https://formspree.io).
2. In `Contact.jsx`, change the `<form>` to POST to your Formspree endpoint, or use their
   fetch-based API inside `handleSubmit`.

**EmailJS** (send straight from the browser):
1. Set up a service + template at [emailjs.com](https://www.emailjs.com).
2. Install it: `npm install @emailjs/browser`.
3. In `handleSubmit`, call `emailjs.send(...)` with your service ID, template ID, and public key,
   passing `form.name`, `form.email`, `form.message`.

Either way, only touch `handleSubmit` in `src/sections/Contact.jsx` — the UI and validation are
already done.

## Project structure

```
portfolio/
  public/
    Varsha_TS_Resume.pdf
    varsha-portrait.jpg
  src/
    animations/
      AutomationNetwork.jsx   # hero canvas node network
    components/
      Nav.jsx, Footer.jsx, Marquee.jsx, MagneticButton.jsx, SectionHeading.jsx
    sections/
      Hero.jsx, About.jsx, Skills.jsx, Experience.jsx,
      Projects.jsx, ProjectModal.jsx, HowIBuild.jsx,
      ResumeAndEducation.jsx, Contact.jsx
    data/
      site.js, skills.js, experience.js, projects.js, process.js
    App.jsx
    main.jsx
    index.css
  index.html
  tailwind.config.js
  vite.config.js
  package.json
```

## Notes on what was deliberately left out

Per your instructions, this build does **not** include: invented years of experience, fake skill
percentages, invented scraping volumes/metrics, an invented GitHub URL, or fabricated testimonials.
Where the resume didn't provide a number or fact, the site simply doesn't claim one.
