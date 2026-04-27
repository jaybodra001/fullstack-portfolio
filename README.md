# Jay Bodra — Portfolio (React.js)

A modern, animated portfolio built with React.js, Framer Motion, and GSAP.

## 🗂 Project Structure

```
jay-portfolio/
├── public/
│   ├── index.html
│   └── with-u-jay-resume.pdf      ← Your resume (auto-linked)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             ← Fixed nav with hide-on-scroll + mobile menu
│   │   ├── Hero.jsx               ← GSAP counter + floating glow + social icons
│   │   ├── About.jsx              ← Bio, education, info card
│   │   ├── Experience.jsx         ← GSAP ScrollTrigger timeline
│   │   ├── Skills.jsx             ← Animated skill grid with Lucide icons
│   │   ├── Projects.jsx           ← Project cards with live/source status
│   │   ├── Certifications.jsx     ← Certification badges
│   │   ├── Footer.jsx             ← Social links + nav + resume download
│   │   └── ScrollToTop.jsx        ← Animated scroll-to-top button
│   ├── data/
│   │   └── portfolio.js           ← ✅ All content lives here — edit this!
│   ├── App.jsx
│   ├── index.js
│   └── index.css                  ← Design tokens + global styles
└── package.json
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm start

# Build for production
npm run build
```

## ✏️ Updating Your Content

All portfolio data is in **`src/data/portfolio.js`**. Edit that single file to:
- Update your personal info, stats, bio
- Add/remove projects
- Update skills, certifications, experience

## 🎨 Tech Stack

- **React 18** — Component architecture
- **Framer Motion** — Page animations, hover effects, stagger reveals
- **GSAP + ScrollTrigger** — Counter animations, timeline line draw, floating glow
- **Lucide React** — Clean icon set throughout
- **CSS Variables** — Design tokens for easy theming

## 🖋 Fonts

- **Syne** — Display/heading font (bold, modern)
- **Space Mono** — Monospace accents (code tags, labels)

## 🎨 Color Palette

| Token | Value | Usage |
|---|---|---|
| `--accent` | `#f2e000` | Yellow — CTAs, highlights |
| `--bg-main` | `#0a0a0a` | Page background |
| `--bg-card` | `#141414` | Card backgrounds |
| `--text-main` | `#f0f0f0` | Primary text |
| `--text-muted` | `#6b7280` | Secondary text |

## 📌 Sections

1. **Hero** — Name, title, stats, social links, CTAs
2. **About** — Bio, education, info card
3. **Experience** — Work timeline (ITCode Infotech, RightOne)
4. **Skills** — 6 skill categories with icons
5. **Projects** — 5 projects with live links
6. **Certifications** — 4 certifications
7. **Footer** — Social links, nav, resume download

> Contact form removed as per request. Social links (GitHub, LinkedIn, Email) are in Navbar, Hero, and Footer.
