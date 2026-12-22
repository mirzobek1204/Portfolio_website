import './wave.mjs?v=3.1.1';
import { forward } from './network.mjs?v=3.1.0';
import { sorts, search } from './algorithms.mjs';

const $ = (s, root = document) => root.querySelector(s);
const all = (s, root = document) => [...root.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function switcher(group, select) {
  const buttons = all('button', group);
  buttons.forEach((button, i) => {
    button.onclick = () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', b === button));
      select(i);
    };
    button.onkeydown = (e) => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const next =
        buttons[
          (i + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) %
            buttons.length
        ];
      next.focus();
      next.click();
    };
  });
  buttons[0].click();
}
function social() {
  // The four links are authored in the static site. Neither the highlighted
  // text nor the clickable preview can change the action taken by Run.
  const links = all('.bio .socials a').map((a) => a.href);
  const names = ['developer', 'profile', 'username', 'email'];
  const preview = $('#destination'),
    status = $('.editor [role=status]'),
    code = $('.editor code');
  let url, snippet;
  switcher($('.editor .switches'), (i) => {
    url = links[i];
    const email = i === 3;
    const prefix = [
      'https://github.com/',
      'https://www.linkedin.com/in/',
      'https://t.me/',
      'mailto:',
    ][i];
    const key = names[i];
    snippet =
      'const ' +
      key +
      ' = "' +
      url.slice(prefix.length) +
      '";\n\nconst url =\n  "' +
      prefix +
      '" + ' +
      key +
      ';\n\n' +
      (email ? 'window.location.href = url;' : 'window.open(url, "_blank");');
    code.replaceChildren();
    for (const line of snippet.split('\n')) {
      const row = document.createElement('span');
      for (const token of line.split(
        /("[^"]*"|\b(?:const|window|open|location|href|url)\b)/g,
      )) {
        const part = document.createElement('span');
        part.className = token.startsWith('"')
          ? 'string'
          : token === 'const'
            ? 'keyword'
            : token === 'open'
              ? 'method'
              : /^\w+$/.test(token)
                ? 'variable'
                : '';
        part.textContent = token;
        row.append(part);
      }
      code.append(row);
    }
    if (!reduced.matches)
      code.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 200 });
    preview.href = url;
    preview.target = email ? '_self' : '_blank';
    $('span', preview).textContent = url.replace(
      /^(https:\/\/(www\.)?|mailto:)/,
      '',
    );
    status.textContent = email
      ? 'Run asks your email app to compose a message.'
      : 'Run opens the selected profile in a new tab.';
  });
  $('#copy-code').onclick = async () => {
    const value = snippet;
    try {
      await navigator.clipboard.writeText(value);
      if (value === snippet) status.textContent = 'Code copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      status.textContent = 'Code selected. Use your device’s Copy command.';
    }
  };
  $('#run').onclick = () => {
    if (url.startsWith('mailto:')) {
      status.textContent =
        'Email app requested. You can also copy the address above.';
      location.href = url;
      return;
    }
    const tab = window.open('about:blank', '_blank');
    if (!tab || tab.closed) {
      status.textContent =
        'Pop-up blocked. Follow the link above to open the profile.';
      return;
    }
    tab.opener = null;
    tab.location.replace(url);
    status.textContent =
      'Opened a new tab for ' +
      $('.editor [aria-pressed=true]').textContent +
      '.';
  };
}

function pathfinder() {
  const root = $('#path'),
    grid = $('#maze'),
    status = $('output', root),
    select = $('select', root);
  const cols = matchMedia('(max-width:430px)').matches ? 11 : 15,
    rows = 9,
    count = cols * rows;
  grid.style.setProperty('--cols', cols);
  const walls = new Set(),
    cells = [];
  let start,
    goal,
    drag,
    frame,
    cursor = 0;
  $('code', root).textContent = search.toString();
  function paint(i) {
    const cell = cells[i];
    const state =
      i === start
        ? 'start'
        : i === goal
          ? 'finish'
          : walls.has(i)
            ? 'wall'
            : 'empty';
    cell.className = state;
    cell.textContent = i === goal ? '⚑' : i === start ? '●' : '';
    cell.setAttribute(
      'aria-label',
      'Row ' +
        (1 + Math.floor(i / cols)) +
        ', column ' +
        (1 + (i % cols)) +
        ', ' +
        state,
    );
  }
  function clear() {
    cancelAnimationFrame(frame);
    cells.forEach((cell, i) => paint(i));
    status.textContent = '';
  }
  function reset() {
    start = 4 * cols + 2;
    goal = 5 * cols - 3;
    walls.clear();
    clear();
  }
  function change(i, action) {
    if (action === 'start' && i !== goal) start = i;
    if (action === 'finish' && i !== start) goal = i;
    if (action === 'draw' && i !== start && i !== goal) walls.add(i);
    else walls.delete(i);
    clear();
  }
  for (let i = 0; i < count; i++) {
    const cell = document.createElement('button');
    cell.tabIndex = i === 0 ? 0 : -1;
    cell.onfocus = () => {
      cells[cursor].tabIndex = -1;
      cursor = i;
      cell.tabIndex = 0;
    };
    cell.onclick = (e) => {
      if (!e.detail) change(i, walls.has(i) ? 'erase' : 'draw');
    };
    cell.onkeydown = (e) => {
      const key = e.key.toLowerCase();
      if (key === 's' || key === 'f')
        return change(i, key === 's' ? 'start' : 'finish');
      const next = {
        ArrowLeft: i % cols ? i - 1 : i,
        ArrowRight: i % cols < cols - 1 ? i + 1 : i,
        ArrowUp: i - cols,
        ArrowDown: i + cols,
      }[e.key];
      if (next !== undefined) {
        e.preventDefault();
        cells[next]?.focus();
      }
    };
    cells.push(cell);
    grid.append(cell);
  }
  function at(e) {
    const box = grid.getBoundingClientRect(),
      x = Math.floor(((e.clientX - box.left) * cols) / box.width),
      y = Math.floor(((e.clientY - box.top) * rows) / box.height);
    return x >= 0 && x < cols && y >= 0 && y < rows ? y * cols + x : -1;
  }
  grid.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    const i = at(e);
    if (i < 0) return;
    grid.setPointerCapture(e.pointerId);
    drag = {
      id: e.pointerId,
      mode:
        i === start
          ? 'start'
          : i === goal
            ? 'finish'
            : walls.has(i)
              ? 'erase'
              : 'draw',
      last: i,
    };
    change(i, drag.mode);
  };
  grid.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    const i = at(e);
    if (i < 0 || drag.last === i) return;
    const dx = (i % cols) - (drag.last % cols),
      dy = Math.floor(i / cols) - Math.floor(drag.last / cols);
    const steps = ['draw', 'erase'].includes(drag.mode)
      ? Math.max(Math.abs(dx), Math.abs(dy))
      : 1;
    for (let j = 1; j <= steps; j++)
      change(
        drag.last +
          Math.round((dx * j) / steps) +
          cols * Math.round((dy * j) / steps),
        drag.mode,
      );
    drag.last = i;
  };
  grid.onlostpointercapture = () => (drag = null);
  $('.reset', root).onclick = reset;
  $('.random', root).onclick = () => {
    walls.clear();
    cells.forEach((_, i) => {
      if (i !== start && i !== goal && Math.random() < 0.23) walls.add(i);
    });
    clear();
  };
  select.onchange = clear;
  $('.primary', root).onclick = () => {
    clear();
    const method = select.value;
    const t = performance.now();
    const { visited, path } = search(method, cols, rows, walls, start, goal);
    const elapsed = performance.now() - t;
    let n = 0;
    function animate() {
      const limit = reduced.matches ? Infinity : n + 2;
      while (n < visited.length + path.length && n < limit) {
        const exploring = n < visited.length;
        const i = exploring ? visited[n] : path[n - visited.length];
        if (i !== start && i !== goal)
          cells[i].classList.add(exploring ? 'visited' : 'route');
        n++;
      }
      if (n < visited.length + path.length)
        frame = requestAnimationFrame(animate);
      else
        status.textContent = [
          method,
          visited.length + ' visited',
          path.length
            ? path.length - 1 + (path.length === 2 ? ' step' : ' steps')
            : 'No path',
          elapsed < 0.1 ? '<0.1 ms' : elapsed.toFixed(1) + ' ms',
        ].join(' · ');
    }
    status.textContent = 'Searching…';
    animate();
  };
  reset();
  for (let row = 1; row < 7; row++)
    walls.add(row * cols + Math.floor(cols / 2));
  clear();
}
function sorting() {
  const root = $('#sort'),
    array = $('#array'),
    select = $('select', root);
  const [size, speed] = all('input', root),
    start = $('.primary', root),
    step = $('.step-sort', root),
    status = $('.settings output', root);
  let original, values, iterator, timer, counts, done;
  function draw(operation, ...indices) {
    const writes = select.value === 'Merge Sort';
    status.textContent =
      counts.compare +
      (counts.compare === 1 ? ' comparison · ' : ' comparisons · ') +
      (writes ? counts.write + ' writes' : counts.swap + ' swaps') +
      (done ? ' · Sorted' : '');
    array.setAttribute('aria-label', values.join(', '));
    values.forEach((value, i) => {
      const bar = array.children[i];
      bar.style.height = value + '%';
      bar.className = done ? 'sorted' : indices.includes(i) ? operation : '';
    });
  }
  function pause() {
    clearTimeout(timer);
    timer = null;
    $('span', start).textContent = done ? 'Replay' : 'Start';
    $('use', start).setAttribute('href', '#i-play');
  }
  function advance() {
    const next = iterator.next();
    if (next.done) {
      done = true;
      pause();
      step.disabled = true;
      draw();
      return;
    }
    counts[next.value[0]]++;
    draw(...next.value);
  }
  function reset() {
    done = false;
    pause();
    step.disabled = false;
    const name = select.value.split(' ')[0];
    const avg = ['Merge', 'Quick'].includes(name) ? 'O(n log n)' : 'O(n²)';
    $('.complexity', root).textContent =
      'Average ' +
      avg +
      ' · Worst ' +
      (name === 'Merge' ? avg : 'O(n²)') +
      ' · Yellow bars show comparisons.';
    values = original.slice();
    iterator = sorts[name](values);
    counts = { compare: 0, write: 0, swap: 0 };
    $('code', root).textContent = sorts[name].toString();
    array.replaceChildren(...values.map(() => document.createElement('i')));
    draw();
  }
  function random() {
    original = Array.from(
      { length: +size.value },
      () => Math.floor(Math.random() * 91) + 10,
    );
    reset();
  }
  function run() {
    advance();
    if (!done) timer = setTimeout(run, 1000 / speed.value);
  }
  start.onclick = () => {
    if (timer) return pause();
    if (done) reset();
    $('span', start).textContent = 'Pause';
    $('use', start).setAttribute('href', '#i-pause');
    run();
  };
  step.onclick = () => {
    pause();
    advance();
  };
  speed.oninput = () =>
    (speed.previousElementSibling.textContent = speed.value + ' ops/s');
  size.oninput = () => {
    size.previousElementSibling.textContent = size.value;
    random();
  };
  select.onchange = $('.reset', root).onclick = reset;
  $('.random', root).onclick = random;
  size.oninput();
  speed.oninput();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  return pause;
}
function neural() {
  const root = $('#neural'),
    select = $('select', root),
    svg = $(':scope > svg', root),
    inputs = all('input', root);
  $('code', root).textContent = forward.toString();
  function render(run = false) {
    const [x, z, w, v] = inputs.map((input) => {
      input.previousElementSibling.textContent = (+input.value).toFixed(2);
      return +input.value;
    });
    const {
      hidden,
      outputs: [y],
    } = forward(x, z, w, v, select.value);
    let wires = '',
      nodes = '';
    function neuron(cx, cy, n, label) {
      nodes += `<g transform="translate(${cx} ${cy})"><circle r="23" fill="var(--panel)" stroke="var(--edge)"/><circle r="23" fill="${n < 0 ? '#20bfe9' : '#48dc91'}" opacity="${Math.min(0.32, Math.abs(n) * 0.28)}"/><text y="4">${n.toFixed(2)}</text><text x="-34" y="4">${label}</text></g>`;
    }
    function wire(x1, y1, x2, y2, value) {
      wires += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${value < 0 ? '#30acd0' : 'var(--green)'}" stroke-width="${Math.abs(value) * 0.82}" opacity=".72"><title>Weight ${value}</title></path>`;
    }
    hidden.forEach((h, i) => {
      const cy = 50 + i * 55;
      wire(54, 93, 190, cy, [w, -3, 2, -1][i]);
      wire(54, 171, 190, cy, [1, -2, 1, 3][i]);
      wire(190, cy, 332, 132, [v, -2, 1, -1][i]);
      neuron(190, cy, h, 'H' + (i + 1));
    });
    neuron(54, 93, x, 'A');
    neuron(54, 171, z, 'B');
    neuron(332, 132, y, 'Y');
    svg.innerHTML =
      '<text x="54" y="14">Inputs</text><text x="190" y="14">Hidden</text><text x="332" y="14">Output</text>' +
      wires +
      nodes;
    $('.settings output', root).textContent =
      (run ? 'Pass complete · ' : '') + 'Y = ' + y.toFixed(5);
    if (run && !reduced.matches)
      svg
        .querySelectorAll('g')
        .forEach((g, i) =>
          g.animate([{ opacity: 0.2 }, { opacity: 1 }], {
            duration: 360,
            delay: i < 4 ? 140 : i === 6 ? 280 : 0,
          }),
        );
  }
  inputs.forEach((input) => (input.oninput = () => render()));
  select.onchange = () => render();
  $('.primary', root).onclick = () => render(true);
  $('.reset', root).onclick = () => {
    inputs.forEach((i) => (i.value = i.defaultValue));
    select.selectedIndex = 0;
    render();
  };
  render();
}
const initialize = [social, pathfinder, sorting, neural];
const panels = all('.experiment');
let pauseSort;
switcher($('.lab > .switches'), (i) => {
  pauseSort?.();
  panels.forEach((panel, j) => (panel.hidden = i !== j));
  if (initialize[i]) {
    const pause = initialize[i]();
    if (initialize[i] === sorting) pauseSort = pause;
    initialize[i] = null;
  }
});
