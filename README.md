# Arvind Kumar — Portfolio

A modern, dark-themed portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Stack

- React.js + Vite
- Tailwind CSS
- Framer Motion
- React Icons
- React Router (installed, ready if you add more pages)
- EmailJS (contact form)

## Getting started

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173`.

## Add your resume

Drop your resume PDF into `public/` and name it `Arvind_Kumar_Resume.pdf` (the "Download Resume"
button in `src/sections/Hero.jsx` already points at `/Arvind_Kumar_Resume.pdf`).

## Setting up EmailJS (contact form)

The contact form in `src/sections/Contact.jsx` uses [EmailJS](https://www.emailjs.com/) so the
form can send real emails without a backend.

1. Create a free account at https://www.emailjs.com/.
2. Add an **Email Service** (e.g. Gmail) — note the **Service ID**.
3. Create an **Email Template** with variables `name`, `email`, `subject`, `message` — note the
   **Template ID**.
4. Copy your **Public Key** from Account → API Keys.
5. Open `src/sections/Contact.jsx` and replace:

   ```js
   const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID'
   const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'
   const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'
   ```

   with your real values (or move them into a `.env` file and read them via `import.meta.env`).

6. Submit the form locally to confirm you receive the test email.

## Update your links

- `src/components/Footer.jsx` and `src/sections/Contact.jsx` — replace the placeholder
  `https://github.com/` with your real GitHub profile URL.
- `src/data/projects.js` — add `githubUrl` / `liveUrl` for each project once repos are public.
- `index.html` — update `og:url` and `og:image` once the site is live.

## Deployment (Vercel)

**Option A — Vercel dashboard**

1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**.

**Option B — Vercel CLI**

```bash
npm install -g vercel
vercel login
vercel --prod
```

Vercel auto-detects the Vite config — no extra settings needed.

## Project structure

```
src/
 ├── components/   # Navbar, Footer, ScrollProgress, BackToTop, CursorGlow
 ├── sections/      # Hero, About, Skills, Experience, Projects, Education, Achievements, Contact
 ├── data/          # Content for skills, experience, projects, education, achievements
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

## License

Personal project — feel free to fork and adapt for your own portfolio.
