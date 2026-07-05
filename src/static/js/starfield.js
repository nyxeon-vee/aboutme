(function () {
  /* ── STARFIELD WITH SCROLL PARALLAX ── */
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [], W, H;
  let scrollY = 0;

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  }, { passive: true });

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function seed() {
    stars = [];
    const n = Math.floor((W * H) / 3200);
    for (let i = 0; i < n; i++) {
      const r = Math.random() * 1.5 + 0.2;
      const blue = Math.random() < 0.12;
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.5 + 0.15,
        r_col: blue ? 160 : 210,
        g_col: blue ? 200 : 228,
        b_col: 255,
        // parallax factor: small stars = far away = barely move
        pFactor: r < 0.7 ? 0.06 : r < 1.2 ? 0.18 : 0.36,
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const ts = t * 0.001;
    for (const s of stars) {
      const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(ts * s.speed + s.phase));
      // parallax: stars drift upward (negative) as user scrolls down
      const dy = scrollY * s.pFactor;
      const drawY = ((s.y - dy % H) + H * 2) % H;
      ctx.beginPath();
      ctx.arc(s.x, drawY, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.r_col},${s.g_col},${s.b_col},${a.toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  seed();
  window.addEventListener('resize', () => { resize(); seed(); });
  requestAnimationFrame(draw);

  /* ── LOGO LETTER DROP ANIMATION ── */
  document.querySelectorAll('.hero h1 .typed-name').forEach(logo => {
    const text = logo.textContent;
    logo.textContent = '';
    logo.setAttribute('aria-label', text);
    [...text].forEach((char, i) => {
      if (char === ' ') {
        const space = document.createElement('span');
        space.setAttribute('aria-hidden', 'true');
        space.style.cssText = 'display:inline-block;width:0.35em';
        logo.appendChild(space);
      } else {
        const span = document.createElement('span');
        span.className = 'logo-letter';
        span.setAttribute('aria-hidden', 'true');
        span.style.setProperty('--i', i);
        span.textContent = char;
        logo.appendChild(span);
      }
    });
  });
})();
