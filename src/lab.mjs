import { forward } from './network.mjs';
const $ = (s) => document.querySelector(s);
const lab = $('.lab'),
  stat = $('.availability span'),
  rotate = $('#rotate'),
  motion = $('#motion');
const reduce = matchMedia('(prefers-reduced-motion:reduce)');
const messages = JSON.parse(stat.dataset.messages);
let paused = reduce.matches,
  stopped = paused,
  visible = false,
  timer,
  index = 0,
  view = 0;
function update() {
  clearInterval(timer);
  const inactive =
    document.hidden || !visible || !!document.querySelector('dialog[open]');
  rotate.setAttribute('aria-label', paused ? 'Resume status' : 'Pause status');
  motion.setAttribute(
    'aria-label',
    stopped ? 'Resume network' : 'Pause network',
  );
  $('.availability').classList.toggle('paused', inactive || paused);
  lab.classList.toggle('paused', inactive || stopped || view !== 0);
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
motion.onclick = () => {
  stopped = !stopped;
  update();
};
reduce.onchange = () => {
  stopped = paused = reduce.matches;
  update();
};
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  update();
}).observe($('#home'));
document.addEventListener('visibilitychange', update);
document.addEventListener('portfolio:modal', update);
const tabs = [...document.querySelectorAll('[data-view]')],
  result = $('.result'),
  slider = $('.labfoot input');
function show(i) {
  view = i;
  tabs.forEach((el, j) => el.setAttribute('aria-pressed', i === j));
  document.querySelectorAll('.view').forEach((el, j) => (el.hidden = i !== j));
  result.hidden = true;
  $('.labfoot label').hidden = $('.output').hidden = motion.hidden = !!i;
  $('.hint').hidden = !i;
  $('.hint').textContent =
    i === 1 ? 'Python · Local preview' : 'Select a project to explore';
  update();
}
tabs.forEach((t, i) => (t.onclick = () => show(i)));
const value = () => Number(slider.value) / 100;
slider.oninput = () => {
  slider.style.setProperty('--fill', slider.value + '%');
  $('.labfoot output').textContent = value().toFixed(2);
  $('.output').textContent = 'y = ' + forward(value()).outputs[0].toFixed(3);
  lab.style.setProperty('--speed', 2.6 - value() * 2 + 's');
  lab.style.setProperty('--strength', 0.55 + value() * 0.75);
  result.hidden = true;
};
$('#run').onclick = () => {
  const { hidden, outputs } = forward(value());
  const line = (nums) => nums.map((n) => n.toFixed(3)).join('  ');
  $('.result [role=status]').textContent = [
    `Toy neural network · fixed weights\n\nInput     ${value().toFixed(2)}\nHidden    ${line(hidden)}\nOutput    ${line(outputs)}\n\nMove the slider to change the input.`,
    `${$('h1').textContent.trim().slice(0, -1)}`,
    [...document.querySelectorAll('.code button')]
      .map((b) => b.textContent.slice(1, -1))
      .join('\n'),
  ][view];
  result.hidden = false;
  $('.result button').focus({ preventScroll: true });
};
$('.result button').onclick = () => {
  result.hidden = true;
  $('#run').focus({ preventScroll: true });
};
lab.onkeydown = (e) => {
  if (e.key === 'Escape' && !result.hidden) $('.result button').click();
};
$('#reset').onclick = () => {
  slider.value = 60;
  slider.oninput();
  stopped = reduce.matches;
  show(0);
  resetTilt();
};
const workspace = $('.visual');
let frame;
function resetTilt() {
  cancelAnimationFrame(frame);
  $('.boards').style.transform = '';
}
workspace.onpointermove = (e) => {
  if (reduce.matches || stopped) return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const r = workspace.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    $('.boards').style.transform =
      `translate(${x * 14}px,${y * 10}px) skewY(${x * 6}deg) scaleY(${1 + y * 0.1})`;
  });
};
workspace.onpointerleave = workspace.onpointercancel = resetTilt;
workspace.onpointerdown = workspace.onpointermove;
show(0);
