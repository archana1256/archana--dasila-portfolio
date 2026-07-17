/* ===================== mobile nav toggle ===================== */
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===================== decrypt-style hero name reveal ===================== */
  const heroName = document.getElementById('heroName');
  const finalText = "ARCHANA DASILA";
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&01";
  function decryptReveal(el, text, duration) {
    if (prefersReduced) { el.innerHTML = text + '<span class="cursor">_</span>'; return; }
    let frame = 0;
    const totalFrames = 28;
    const revealAt = Array.from({length: text.length}, (_, i) => Math.floor((i / text.length) * totalFrames * 0.7));
    const interval = setInterval(() => {
      let out = "";
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " ") { out += " "; continue; }
        out += frame >= revealAt[i] ? text[i] : glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      el.innerHTML = out + '<span class="cursor">_</span>';
      frame++;
      if (frame > totalFrames) { clearInterval(interval); el.innerHTML = text + '<span class="cursor">_</span>'; }
    }, duration);
  }
  decryptReveal(heroName, finalText, 45);

  /* ===================== scroll reveal ===================== */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ===================== ambient mesh follows cursor (subtle parallax) ===================== */
  const bgMesh = document.getElementById('bgMesh');
  if (!prefersReduced) {
    window.addEventListener('mousemove', (e) => {
      const xPct = (e.clientX / window.innerWidth) * 100;
      const yPct = (e.clientY / window.innerHeight) * 100;
      bgMesh.style.setProperty('--mx', xPct + '%');
      bgMesh.style.setProperty('--my', yPct + '%');
    }, { passive: true });
  }

  /* ===================== 3D tilt on hover: terminal + cards ===================== */
  function applyTilt(el, { max = 10, glow = false } = {}) {
    if (prefersReduced) return;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * max;
      const ry = (px - 0.5) * max;
      el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      if (glow) { el.style.setProperty('--px', (px * 100) + '%'); el.style.setProperty('--py', (py * 100) + '%'); }
    });
    el.addEventListener('mouseleave', () => { el.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
  }
  applyTilt(document.getElementById('tiltCard'), { max: 8 });
  document.querySelectorAll('.tilt-el').forEach(el => applyTilt(el, { max: 6, glow: true }));

  /* ===================== hero particle network (canvas) ===================== */
  (function particles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let w, h, nodes;
    const NODE_COUNT = 46;
    const LINK_DIST = 130;

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function init() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35
      }));
    }
    function step() {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            ctx.strokeStyle = `rgba(94,234,212,${(1 - dist / LINK_DIST) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = 'rgba(94,234,212,0.55)';
        ctx.beginPath(); ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(step);
    }
    if (!prefersReduced && canvas) {
      resize(); init(); step();
      window.addEventListener('resize', () => { resize(); init(); });
    }
  })();
