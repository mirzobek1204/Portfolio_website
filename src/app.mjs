import './lab.mjs?v=3.1.1';
import { setupDemos } from './demos.mjs?v=3.1.1';
const one = (s, root = document) => root.querySelector(s);
const all = (s, root = document) => [...root.querySelectorAll(s)];
const menu = one('#menu'),
  nav = one('#nav'),
  mobile = matchMedia('(max-width: 960px)');
function expand(open, restore = false) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
  if (open) one('a', nav).focus({ preventScroll: true });
  else if (restore) menu.focus({ preventScroll: true });
}
menu.onclick = () => expand(!nav.classList.contains('open'));
mobile.onchange = () => expand(false);
document.addEventListener('click', (e) => {
  if (nav.classList.contains('open') && !menu.contains(e.target))
    expand(false, true);
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) expand(false);
});
nav.onkeydown = (e) => {
  if (e.key !== 'Tab' || !mobile.matches) return;
  const items = all('a,button', nav);
  if (
    (e.shiftKey && e.target === items[0]) ||
    (!e.shiftKey && e.target === items.at(-1))
  ) {
    e.preventDefault();
    menu.focus();
  }
};
menu.onkeydown = (e) => {
  if (e.key === 'Tab' && nav.classList.contains('open')) {
    e.preventDefault();
    all('a,button', nav)
      .at(e.shiftKey ? -1 : 0)
      .focus();
  }
};
const header = one('header');
const sections = all('main>section'),
  links = all('header a:not(.brand)');
let current = '',
  settle;
// Short sections near the footer can share a scroll position. Favor the selected target there.
function track() {
  const target = sections.find((s) => '#' + s.id === location.hash);
  const end =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const headerHeight = header.offsetHeight;
  const active = end
    ? target && target.getBoundingClientRect().top >= headerHeight - 2
      ? target.id
      : 'contact'
    : sections
        .filter(
          (s) => s.getBoundingClientRect().top <= headerHeight + 42,
        )
        .at(-1)?.id || 'home';
  if (current !== active) {
    current = active;
    for (const a of links) {
      if (a.hash === '#' + current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  clearTimeout(settle);
  settle = setTimeout(() => {
    if (
      !one('dialog[open]') &&
      !location.hash.startsWith('#case-') &&
      (location.hash || current !== 'home') &&
      location.hash !== '#' + current
    )
      history.replaceState(null, '', '#' + current);
  }, 185);
}
let pending = false;
function schedule() {
  if (!pending)
    requestAnimationFrame(() => {
      pending = false;
      track();
    });
  pending = true;
}
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
addEventListener('load', schedule);
track();
const theme = one('.theme');
function mode(light) {
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  theme.setAttribute(
    'aria-label',
    'Switch to ' + (light ? 'dark' : 'light') + ' theme',
  );
  one('meta[name=theme-color]').content = light ? '#f7f9f7' : '#08090b';
}
mode(document.documentElement.dataset.theme === 'light');
theme.onclick = () => {
  mode(document.documentElement.dataset.theme !== 'light');
  try {
    localStorage.setItem('theme', document.documentElement.dataset.theme);
  } catch {}
};
const filters = all('.filters button');
filters.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      let count = 0;
      for (const b of filters) b.setAttribute('aria-pressed', b === btn);
      for (const card of all('article')) {
        card.hidden =
          !!i && !card.dataset.groups.split('|').includes(btn.textContent);
        if (!card.hidden) count++;
      }
      one('#result').textContent = count + ' projects shown';
      track();
    }),
);
const palette = one('#palette');
function modalChanged() {
  document.dispatchEvent(new Event('portfolio:modal'));
}
let trigger;
// Native dialogs provide focus trapping. History also supports deep links and Forward.
function route() {
  const target = document.getElementById(location.hash.slice(1));
  const previous = one('article dialog[open]');
  if (previous && previous !== target) {
    previous.close();
    trigger?.focus({ preventScroll: true });
  }
  if (target?.matches('article dialog') && !target.open) {
    if (target.closest('article').hidden) filters[0].click();
    target.showModal();
    one('.switches button', target).click();
    target.scrollTop = 0;
  }
  modalChanged();
}
function openCase(id, from = document.activeElement) {
  trigger = from;
  history.pushState({ study: true }, '', '#case-' + id);
  route();
}
function closeCase(d) {
  if (history.state?.study) history.back();
  else {
    history.replaceState(null, '', '#projects');
    route();
    d.closest('article').scrollIntoView({ block: 'start' });
  }
}
for (const button of all('[data-case]')) {
  button.onclick = () => openCase(button.dataset.case, button);
}
for (const d of all('dialog')) {
  const close = () => (d === palette ? d.close() : closeCase(d));
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  one('form', d).onsubmit = (e) => {
    e.preventDefault();
    close();
  };
  d.onclick = (e) => {
    const r = d.getBoundingClientRect();
    if (
      e.target === d &&
      (e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom)
    )
      close();
  };
  const tabs = all('.switches button', d);
  tabs.forEach(
    (button, index) =>
      (button.onclick = () => {
        if (index === 2) setupDemos();
        tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === index));
        all('.chapter', d).forEach(
          (chapter, i) => (chapter.hidden = i !== index),
        );
        d.scrollTop = 0;
        modalChanged();
      }),
  );
}
addEventListener('popstate', route);
addEventListener('hashchange', schedule);
route();
const copy = one('.email button'),
  email = one('.email a'),
  status = one('.email [role=status]');
let reset;
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(email.textContent);
    copy.classList.add('copied');
    status.textContent = 'Copied';
  } catch {
    location.hash = 'contact';
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Email selected. Use your device’s Copy command.';
  }
  clearTimeout(reset);
  reset = setTimeout(() => {
    status.textContent = '';
    copy.classList.remove('copied');
  }, 3500);
};
const field = one('input', palette),
  list = one('#commands');
const actions = [
  ...links.map((a) => ['Go to ' + a.textContent.trim(), () => a.click()]),
  ['Download Resume', () => one('.bio a[download]').click()],
  ...all('.bio .socials a').map((a) => ['Open ' + a.title, () => a.click()]),
  [
    'Copy Email',
    () => {
      location.hash = 'contact';
      copy.click();
    },
  ],
  ['Toggle Theme', () => theme.click()],
  ...all('article').map((a) => [
    'Case study · ' + one('h3', a).textContent,
    () => openCase(a.id.slice(8)),
  ]),
];
let selected = 0,
  results = [];
function select(i) {
  const options = all('[role=option]', list);
  selected = (i + options.length) % options.length || 0;
  options.forEach((b, j) => b.setAttribute('aria-selected', j === selected));
  if (options.length) {
    field.setAttribute('aria-activedescendant', options[selected].id);
    options[selected].scrollIntoView({ block: 'nearest' });
  } else field.removeAttribute('aria-activedescendant');
}
function run(i) {
  if (!results[i]) return;
  palette.close();
  results[i][1]();
}
function search() {
  results = actions.filter(([name]) =>
    name.toLowerCase().includes(field.value.trim().toLowerCase()),
  );
  list.replaceChildren(
    ...results.map(([name], i) => {
      const el = document.createElement('div');
      el.setAttribute('role', 'option');
      el.id = 'command-' + i;
      el.textContent = name;
      el.onclick = () => run(i);
      return el;
    }),
  );
  one('p', palette).textContent = results.length
    ? '↑ ↓ Navigate     ↵ Select     Esc Close'
    : 'No matching commands';
  select(0);
}
field.oninput = search;
field.onkeydown = (e) => {
  if (['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
    e.preventDefault();
    if (e.key === 'Enter') run(selected);
    else select(selected + (e.key === 'ArrowDown' ? 1 : -1));
  }
};
function showCommands() {
  if (one('article dialog[open]')) return;
  if (palette.open) return palette.close();
  expand(false, nav.classList.contains('open'));
  field.value = '';
  palette.showModal();
  search();
  modalChanged();
}
palette.onclose = modalChanged;
all('.search').forEach((b) => (b.onclick = showCommands));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) expand(false, true);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    showCommands();
  }
});
if (/Mac|iPhone|iPad/.test(navigator.platform)) one('kbd').textContent = '⌘ K';
one('.shortcut').setAttribute(
  'aria-label',
  'Search commands, ' + one('kbd').textContent,
);
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tashkent',
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
});
const time = one('.time time');
let reference;
function tick() {
  if (document.hidden) return;
  // A suspended device may stop its monotonic clock while asleep.
  if (reference && Math.abs(Date.now() - reference.wall - (performance.now() - reference.at)) > 3000) {
    reference = undefined;
    queueMicrotask(syncClock);
  }
  const now = reference
    ? reference.utc + (performance.now() - reference.at)
    : Date.now();
  const label = clock.format(now);
  if (time.textContent !== label) time.textContent = label;
}

// Anchor UTC to a fresh Pages response so a misconfigured device clock
// cannot shift the display. Intl alone applies the Urgench time zone.
let syncing = false;
async function syncClock() {
  tick();
  if (document.hidden || !navigator.onLine || syncing) return;
  syncing = true;
  const abort = new AbortController();
  const timeout = setTimeout(() => abort.abort(), 4500);
  const start = performance.now();
  try {
    const response = await fetch('media/mark.svg?clock=' + Date.now(), {
      method: 'GET',
      signal: abort.signal,
      cache: 'no-store',
    });
    const end = performance.now();
    await response.arrayBuffer();
    const utc = Date.parse(response.headers.get('Date'));
    if (
      !response.ok ||
      !Number.isFinite(utc) ||
      end - start > 10000 ||
      Number(response.headers.get('Age')) > 0 ||
      start < reference?.at
    )
      return;
    // HTTP dates have one-second precision. Estimate the middle of that second.
    reference = { utc: utc + 500 + (end - start) / 2, at: end, wall: Date.now() };
    tick();
  } catch {
    // Offline, continue from the last successful sync or the device clock.
  } finally {
    clearTimeout(timeout);
    syncing = false;
  }
}
syncClock();
setInterval(tick, 1000);
setInterval(syncClock, 15 * 60 * 1000);
document.addEventListener('visibilitychange', syncClock);
window.addEventListener('online', syncClock);
window.addEventListener('pageshow', (e) => { if (e.persisted) syncClock(); });
