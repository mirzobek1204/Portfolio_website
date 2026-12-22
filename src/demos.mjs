import { prices, cash, listings, bars } from './previews.mjs';
const one = (s, root = document) => root.querySelector(s);
const all = (s, root = document) => [...root.querySelectorAll(s)];
function player() {
  const app = one('.cinema .app');
  if (!app) return;
  const play = one('.play', app),
    pos = one('input', app),
    cc = one('.cc', app),
    caption = one('.caption', app);
  let timer, audio, tone, gain;
  const volume = one('.volume', app),
    speed = one('.speed select', app);
  function sound() {
    if (!window.AudioContext) return;
    if (!audio) {
      audio = new AudioContext();
      tone = audio.createOscillator();
      gain = audio.createGain();
      tone.connect(gain).connect(audio.destination);
      tone.start();
    }
    audio.resume();
    gain.gain.value = Number(volume.value) * 0.00065;
  }
  volume.oninput = () => {
    if (gain) gain.gain.value = Number(volume.value) * 0.00065;
  };
  function render() {
    const n = Number(pos.value);
    if (tone)
      tone.frequency.value = [110, 146.83, 164.81, 130.81][
        Math.floor(n / 5) % 4
      ];
    one('img', app).style.transform = `scale(${1 + n * 0.001})`;
    one('time', app).textContent =
      Math.floor(n / 60) +
      ':' +
      String(Math.floor(n % 60)).padStart(2, '0') +
      ' / 2:00';
    caption.textContent = [
      'Signal received.',
      'The horizon is moving.',
      'We have one more orbit.',
      'Welcome home.',
    ][Math.min(3, Math.floor(n / 30))];
    pos.style.setProperty('--pos', n / 1.2 + '%');
    if (n === 120) stop();
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    if (audio) audio.suspend();
    play.setAttribute('aria-label', 'Play simulation');
  }
  play.onclick = () => {
    if (timer) return stop();
    if (pos.value === '120') pos.value = 0;
    render();
    play.setAttribute('aria-label', 'Pause simulation');
    sound();
    timer = setInterval(() => {
      pos.value = Number(pos.value) + 0.25 * parseFloat(speed.value);
      render();
    }, 250);
  };
  cc.onclick = () => {
    caption.hidden = !caption.hidden;
    cc.setAttribute('aria-pressed', !caption.hidden);
  };
  pos.oninput = render;
  one('.quality select', app).onchange = (e) =>
    (one('img', app).style.filter = {
      Auto: '',
      '1080p': '',
      '720p': 'blur(.55px)',
      '480p': 'blur(1.2px)',
    }[e.target.value]);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  document.addEventListener('portfolio:modal', stop);
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) stop();
  }).observe(app);
  render();
}

let initialized = false;
export function setupDemos() {
  if (initialized) return;
  initialized = true;
  player();
  const med = one('.med .app');
  if (med) {
    let ticket = 12;
    const next = one('.next', med);
    function update(n) {
      ticket = n;
      one('b', med).textContent = n;
      one('output', med).textContent =
        n === 15
          ? 'Your turn · Room 3'
          : `${15 - n} patient${n === 14 ? '' : 's'} ahead including current visit`;
      next.disabled = n === 15;
      one('.progress i', med).style.width = ((n - 12) * 100) / 3 + '%';
    }
    next.onclick = () => update(ticket + 1);
    one('.restart', med).onclick = () => update(12);
  }
  const course = one('.edu select');
  course.onchange = () => {
    const quiz = course.value === 'Python';
    one('.quiz').hidden = !quiz;
    one('.session').hidden = quiz;
  };
  one('.session button').onclick = (e) => {
    const joined = e.target.getAttribute('aria-pressed') !== 'true';
    e.target.setAttribute('aria-pressed', joined);
    e.target.textContent = joined ? 'Saved · Remove event' : 'Save event';
  };
  for (const k of ['edu', 'bot']) {
    const demo = one('.' + k + ' .app');
    if (!demo) continue;
    const buttons = all('.options button', demo);
    buttons.forEach(
      (btn, i) =>
        (btn.onclick = () => {
          for (const b of buttons) b.setAttribute('aria-pressed', b === btn);
          one('output', demo).textContent =
            i !== 1
              ? 'Try again. Think about duplicates.'
              : k === 'edu'
                ? 'Correct! The set contains 2, 4 and 6.'
                : 'Correct! A set removes duplicates.';
        }),
    );
  }
  for (const [key, target, render] of [
    ['home', '.rentals', listings],
    ['market', '.bars', bars],
  ]) {
    const select = one('.' + key + ' select');
    if (select)
      select.onchange = () =>
        (one('.' + key + ' ' + target).innerHTML = render(select.value));
  }
  function stepper(key, initial, min, max, update) {
    const demo = one('.' + key + ' .app');
    if (!demo) return;
    const buttons = all('.step button', demo);
    let n = initial;
    function refresh() {
      buttons[0].disabled = n <= min;
      buttons[1].disabled = n >= max;
      update(n, demo);
    }
    buttons.forEach(
      (btn, i) =>
        (btn.onclick = () => {
          n += i ? 1 : -1;
          refresh();
        }),
    );
    const select = one('select', demo);
    if (select) select.onchange = refresh;
    refresh();
  }
  stepper('pizza', 1, 1, 99, (n, app) => {
    const size = parseInt(one('select', app).value);
    one('.pie', app).style.scale = 0.63 + size / 124;
    one('b', app).textContent = n;
    one('output', app).textContent = cash(n * prices[size]);
    one('.cart', app).textContent = `Cart · ${n} × ${size} cm`;
  });
  stepper('money', 4, 0, 10, (n, app) => {
    one('output', app).textContent = cash(n * 100000);
    one('progress', app).value = n * 100000;
  });
}
