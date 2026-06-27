(function () {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [], W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function seed() {
    stars = [];
    const n = Math.floor((W * H) / 3200);
    for (let i = 0; i < n; i++) {
      const blue = Math.random() < 0.12;
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.5 + 0.15,
        r_col: blue ? 160 : 210,
        g_col: blue ? 200 : 228,
        b_col: 255,
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const ts = t * 0.001;
    for (const s of stars) {
      const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(ts * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.r_col},${s.g_col},${s.b_col},${a.toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  seed();
  window.addEventListener('resize', () => { resize(); seed(); });
  requestAnimationFrame(draw);
})();
