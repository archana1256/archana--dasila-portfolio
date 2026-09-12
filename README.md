# Archana Dasila — Portfolio Website

This is my personal portfolio, built to showcase who I am as a Computer
Science Engineering student — my projects, my skills, and a bit about my
background. I built it entirely from scratch with plain HTML, CSS, and
JavaScript, no frameworks and no build step, mostly because I wanted full
control over how it looked and moved, and because I enjoy writing raw CSS
and JS more than wiring up a framework for a single-page site.

**[Live Demo](https://archanadasila.github.io/archana-portfolio/)**

---

## What it's built with

Nothing fancy on purpose — I wanted this to be a site I could open and
understand line by line, not a pile of dependencies.

- **HTML5** for the structure, using proper semantic tags (`header`,
  `main`, `section`, `footer`) instead of generic `div` soup — partly for
  accessibility, partly because it just keeps the markup easier to read.
- **CSS3** for all the styling — no framework, hand-written using CSS
  custom properties for theming, Grid and Flexbox for layout, and real
  3D transforms (`perspective`, `rotateX/Y`, `translateZ`) for the
  tilt-on-hover effect on the cards.
- **Vanilla JavaScript (ES6+)** for everything interactive — no jQuery,
  no UI libraries. The scroll-reveal animations use the native
  `IntersectionObserver` API, the animated background in the hero section
  is drawn with the `Canvas API`, and the tilt effect is just pointer
  position math mapped onto CSS transforms.
- **Google Fonts** (Space Grotesk, IBM Plex Mono, Inter) loaded via CDN —
  no font files to manage.
- It's a static site, so it can sit on GitHub Pages, Netlify, or Vercel —
  no backend, no server needed.

A few things I'm actually proud of in here:

- The tilt-on-hover cards — tracking pointer position and mapping it to
  `rotateX`/`rotateY` in real time
- A canvas-based particle network animating in the background of the hero
- The "decrypt" effect on my name in the hero section — characters
  scramble and resolve into place on load
- Scroll-triggered reveals as you move down the page
- It respects `prefers-reduced-motion`, so the animations back off for
  anyone who's asked their system to reduce motion
- Genuinely zero dependencies — no `npm install`, nothing to build

---

## How it's organized

\```
archana-portfolio/
├── index.html          all the page structure and content
├── css/
│   └── style.css       all the styling, with the color/type variables at the top
├── js/
│   └── script.js       all the interactivity - nav, tilt effect, particles, animations
└── README.md
\```

---

## About me

**Archana Dasila**
Computer Science Engineering student at Graphic Era Hill University

archanadasila10@gmail.com

Pithoragarh, Uttarakhand, India
