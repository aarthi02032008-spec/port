# Aarthi Anantharasu — Personal Portfolio (`aarthi.me`)

A modern, responsive, accessible personal portfolio website for **Aarthi Anantharasu**, a second-year **B.E. Computer Science Engineering (AI & ML)** student at **KGiSL Institute of Technology**.

Designed with an Apple / Vercel / GitHub-inspired aesthetic, the portfolio highlights storytelling, hands-on engineering projects, academic consistency, continuous learning, and career vision without exaggeration.

---

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (Dark/Light mode via `class` strategy, glassmorphic surfaces, custom typography)
- **Animations:** Framer Motion (scroll reveals, layout transitions, `prefers-reduced-motion` support)
- **Icons:** React Icons (`react-icons/fi`, `react-icons/si`, `react-icons/fa6`, `react-icons/vsc`)
- **Contact Form:** EmailJS (`@emailjs/browser`) with automatic `mailto:` fallback
- **GitHub Integration:** Live profile & repository cards fetched from the GitHub REST API with graceful offline fallback

---

## Folder Structure

```text
Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # GitHub Pages CI/CD deployment
├── public/
│   ├── Aarthi_Anantharasu_Resume.html  # Printable / Save-as-PDF resume
│   ├── CNAME                           # Custom domain (aarthi.me)
│   ├── favicon.svg                     # Brand monogram SVG favicon
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   └── MotionPrimitives.jsx    # SectionWrapper & SectionHeader
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── modals/
│   │   │   ├── ProjectModal.jsx        # Interactive case-study modal
│   │   │   └── ResumeModal.jsx         # Resume preview + download/print modal
│   │   └── sections/
│   │       ├── HeroSection.jsx
│   │       ├── AboutSection.jsx
│   │       ├── EducationSection.jsx
│   │       ├── SkillsSection.jsx
│   │       ├── ProjectsSection.jsx
│   │       ├── AchievementsSection.jsx
│   │       ├── LearningAndGoalsSection.jsx
│   │       └── ContactSection.jsx
│   ├── data/
│   │   ├── achievements.js             # Achievements, certifications, currently learning
│   │   ├── education.js                # Academic timeline data
│   │   ├── profile.js                  # Bio, contact details, strengths, career roadmap
│   │   ├── projects.js                 # 7 featured & domain projects
│   │   └── skills.js                   # Categorized skill levels & tech stack
│   ├── hooks/
│   │   ├── useGitHubData.js            # Live GitHub API hook
│   │   ├── useTheme.js                 # Persistent Dark/Light theme hook
│   │   └── useTypingEffect.js          # Accessible typing animation hook
│   ├── styles/
│   │   └── index.css                   # Tailwind entry + custom utility styles
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── eslint.config.js
├── index.html                          # SEO meta tags, Open Graph & JSON-LD schema
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Run ESLint check
npm run lint

# 4. Build production bundle
npm run build

# 5. Preview production build locally
npm run preview
```

---

## EmailJS Setup (Optional)

The contact form works immediately using a `mailto:` fallback. To enable direct in-browser email delivery via EmailJS:

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Connect an email service and create a template with fields `from_name`, `reply_to`, `subject`, and `message`.
3. Copy `.env.example` to `.env` and fill in your credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Deployment

### Option 1: Vercel (Recommended)

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel detects `vite` automatically (`vercel.json` is pre-configured).
4. Add your `VITE_EMAILJS_*` environment variables in Vercel Project Settings (optional).
5. Attach custom domain **`aarthi.me`** in Vercel Domains and update DNS records.

### Option 2: GitHub Pages

1. Push the repository to the `main` branch on GitHub.
2. In **Repository Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` builds and publishes `dist/` automatically.
4. `public/CNAME` is pre-configured for `aarthi.me`. If deploying to a subpath without a custom domain (e.g., `username.github.io/Portfolio/`), set `VITE_BASE_PATH=/Portfolio/` during build.
