# Archana Dasila — Portfolio Website

A personal portfolio site showcasing my projects, skills, and background as a Computer Science Engineering student — built from scratch with vanilla HTML, CSS, and JavaScript (no frameworks, no build step).

**[Live Demo](#)** ← replace with your deployed link once published (see [Deployment](#deployment) below)

![Made with HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![Made with CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![Made with JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Structure | **HTML5** | Semantic sections (`<header>`, `<main>`, `<section>`, `<footer>`) for accessibility and clean markup |
| Styling | **CSS3** (Custom Properties, Grid, Flexbox, 3D Transforms) | No CSS framework — hand-written design system using CSS variables for theming, CSS Grid/Flexbox for layout, and native 3D transforms (`perspective`, `rotateX/Y`, `translateZ`) for the tilt effects |
| Interactivity | **Vanilla JavaScript (ES6+)** | No jQuery, no libraries. Uses the native `IntersectionObserver` API for scroll-reveal animations, the `Canvas API` for the animated particle network, and pointer-tracking math for the 3D tilt-on-hover effect |
| Typography | **Google Fonts** — Space Grotesk, IBM Plex Mono, Inter | Loaded via CDN link, no local font files needed |
| Hosting | Static site — deployable on **GitHub Pages**, Netlify, or Vercel | No backend/server required |

### Key features implemented
- Fully responsive layout (mobile nav, fluid grid breakpoints)
- Custom 3D tilt-on-hover for cards, using pointer position → CSS `rotateX`/`rotateY`
- Canvas-based animated particle/network background in the hero section
- Scroll-triggered reveal animations via `IntersectionObserver`
- "Decrypt" text-reveal animation on the hero name (scrambled characters resolving into place)
- Respects `prefers-reduced-motion` for accessibility
- Zero dependencies — no `npm install`, no build tooling required

---

## Project Structure

```
archana-portfolio/
├── index.html          # Page structure & content (all sections)
├── css/
│   └── style.css       # All styling — design tokens (colors/type) at the top
├── js/
│   └── script.js       # All interactivity (nav, tilt effect, particles, animations)
└── README.md
```

---

## Running Locally

No installation or build step needed — it's a static site.

```bash
git clone https://github.com/<your-username>/archana-portfolio.git
cd archana-portfolio
```

Then either:
- Double-click `index.html` to open it directly in your browser, **or**
- Serve it locally (recommended, avoids any file:// path quirks):
  ```bash
  python3 -m http.server 8000
  # then open http://localhost:8000
  ```

---

## Deployment

This repo is ready to deploy on **GitHub Pages** for free:

1. Push this repo to GitHub.
2. Go to **Settings → Pages** in your repository.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`.
4. Choose the `main` branch and `/ (root)` folder, then **Save**.
5. Your site will be live in a minute or two at:
   `https://<your-username>.github.io/<repo-name>/`

---

## Customizing

- **Content:** every editable block in `index.html` is marked with an `<!-- EDIT: ... -->` comment.
- **Colors:** all defined once as CSS custom properties at the top of `css/style.css` (`--ink`, `--cyan`, `--amber`, etc.) — change a value there and it updates site-wide.
- **Fonts:** swap the Google Fonts `<link>` in `index.html`'s `<head>` and update the `font-family` values in `css/style.css`.

---

## Author

**Archana Dasila**
Computer Science Engineering Student, Graphic Era Hill University
📧 archanadasila10@gmail.com
📍 Pithoragarh, Uttarakhand, India
