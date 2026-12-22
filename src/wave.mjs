const $ = (s) => document.querySelector(s);
const stat = $('.availability span'),
  rotate = $('#rotate');
const reduce = matchMedia('(prefers-reduced-motion:reduce)');
const messages = JSON.parse(stat.dataset.messages);
let paused = reduce.matches,
  visible = false,
  timer,
  index = 0;
function update() {
  clearInterval(timer);
  if (frame && (!visible || document.hidden || reduce.matches || document.querySelector("dialog[open]"))) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  const inactive =
    document.hidden || !visible || !!document.querySelector('dialog[open]');
  rotate.setAttribute('aria-label', paused ? 'Resume status' : 'Pause status');
  $('.availability').classList.toggle('paused', inactive || paused);
  if (!inactive && !paused)
    timer = setInterval(async () => {
      if (!reduce.matches)
        await stat.animate(
          [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-5px)' }],
          180,
        ).finished;
      if (paused || document.hidden) return;
      index = (index + 1) % messages.length;
      stat.textContent = messages[index];
      if (!reduce.matches)
        stat.animate(
          [{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1 }],
          240,
        );
    }, 3800);
}
rotate.onclick = () => {
  paused = !paused;
  update();
};
reduce.onchange = () => {
  paused = reduce.matches;
  update();
};
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  update();
}).observe($('#home'));
document.addEventListener('visibilitychange', update);
document.addEventListener('portfolio:modal', update);

// Project a family of phase-shifted curves onto a gently tilted surface.
const wave = $('#wave'),
  ctx = wave.getContext('2d');
const light = () => document.documentElement.dataset.theme === 'light';
let phase = 0,
  target = 0,
  frame;
let previousSize;
function draw() {
  const w = wave.clientWidth,
    h = wave.clientHeight,
    ratio = Math.min(devicePixelRatio, 2);
  if (!w || !h) return;
  const size = [w, h, ratio].join(':');
  if (previousSize !== size) {
    previousSize = size;
    wave.width = w * ratio;
    wave.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  } else {
    ctx.clearRect(0, 0, w, h);
  }
  const day = light();
  const gradient = ctx.createLinearGradient(0, 0, w, 0);
  for (const [x, color] of [
    [0, 'transparent'],
    [0.2, day ? '#13804b' : '#a8ff64'],
    [0.52, day ? '#088451' : '#46ffab'],
    [0.83, day ? '#087d89' : '#33d8df'],
    [1, 'transparent'],
  ])
    gradient.addColorStop(x, color);
  ctx.strokeStyle = ctx.fillStyle = gradient;
  const y = (x, t) =>
    h *
    (0.55 +
      (t - 0.5) * 0.45 +
      0.195 * Math.sin(7 * x + 3 * t + phase) * Math.sin(3.14 * x) +
      0.12 * Math.sin(11 * x - 4 * t + phase * 0.6));
  const samples = Math.min(220, Math.max(72, Math.ceil(w / 5)));
  for (let i = 0; i <= 65; i++) {
    const t = i / 65;
    ctx.globalAlpha =
      (day ? 0.45 : 0.64) * (0.33 + 0.67 * Math.pow(Math.cos(6 * t), 2));
    ctx.lineWidth = i % 13 === 0 ? 1.4 : 0.8;
    ctx.beginPath();
    for (let j = 0; j <= samples; j++) ctx.lineTo((w * j) / samples, y(j / samples, t));
    ctx.stroke();
  }
  // Sparse samples mark points along the wireframe.
  ctx.globalAlpha = 0.85;
  for (let i = 1; i < 40; i++) {
    const x = ((i * 37) % 101) / 101,
      t = ((i * 13) % 65) / 65;
    ctx.beginPath();
    ctx.arc(w * x, y(x, t), i % 4 ? 1.35 : 2.7, 0, 2 * Math.PI);
    ctx.fill();
  }
}
function ease() {
  phase += (target - phase) * 0.13;
  draw();
  frame = Math.abs(target - phase) > 0.002 ? requestAnimationFrame(ease) : 0;
}
function move(value) {
  if (!visible || document.hidden || reduce.matches || document.querySelector('dialog[open]')) return;
  target = value;
  if (!frame && Math.abs(target - phase) > 0.002) frame = requestAnimationFrame(ease);
}
// Scrolling a touch screen should never drive the decorative canvas.
const hero = $('#home');
hero.onpointermove = (e) => {
  if (e.pointerType !== 'mouse' || reduce.matches || !visible) return;
  const rect = hero.getBoundingClientRect();
  move((e.clientX / innerWidth - 0.5) * 0.68 + ((e.clientY - rect.top) / rect.height) * 0.38);
};
hero.onpointerleave = hero.onpointercancel = (e) => {
  if (e.pointerType === 'mouse') move(0);
};
reduce.addEventListener('change', () => {
  phase = target = 0;
  draw();
});
new ResizeObserver(draw).observe(wave);
new MutationObserver(draw).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});
