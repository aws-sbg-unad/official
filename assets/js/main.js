// assets/js/main.js
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // queda el estado final
  const $ = s => document.querySelector(s);

  // 1. Corazón: se escribe y luego late
  const pre = $('#heart'), text = pre.textContent;
  let i = 0;
  pre.textContent = '';
  (function type() {
    pre.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(type, 9);
    else pre.classList.add('beat');
  })();

  // 2. Barra: se llena una vez hasta 99%
  const t0 = performance.now();
  (function load(t) {
    const p = Math.round(99 * Math.min(Math.max((t - t0) / 2800, 0), 1));
    $('#fill').style.width = p + '%';
    $('#pct').textContent = p + '%';
    if (p < 99) requestAnimationFrame(load);
  })(t0);

  // 3. Marca: un tile cambia de color cada 2 s y vuelve
  const tiles = [...document.querySelectorAll('.mark rect')];
  const colors = ['#FF6200', '#6EE852', '#0777FF', '#B052FF', '#FF4D8B'];
  const rand = a => a[Math.floor(Math.random() * a.length)];
  setInterval(() => {
    const r = rand(tiles), original = r.getAttribute('fill');
    r.style.fill = rand(colors);
    setTimeout(() => (r.style.fill = original), 1500);
  }, 2000);

  // 4. Píxeles flotantes
  const cv = $('#pixels'), ctx = cv.getContext('2d');
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
  size();
  addEventListener('resize', size);
  const px = Array.from({ length: 30 }, () => ({
    x: Math.random(), y: Math.random(), s: 3 + Math.random() * 6,
    v: 0.0001 + Math.random() * 0.0003, c: rand(colors)
  }));
  (function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.globalAlpha = 0.4;
    for (const p of px) {
      p.y = (p.y - p.v + 1) % 1;
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x * cv.width, p.y * cv.height, p.s, p.s);
    }
    requestAnimationFrame(draw);
  })();

  // 5. Entrada escalonada de las redes
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const links = document.querySelectorAll('#redes a');
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      links.forEach((a, n) => setTimeout(() => a.classList.add('in'), n * 120));
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe($('#redes'));
  }
})();
