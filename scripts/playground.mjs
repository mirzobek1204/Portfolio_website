import { profile, projects } from '../src/data.mjs';
import { forward } from '../src/network.mjs';

const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
// Project square circuit boards into a common isometric coordinate system.
export function model(mark) {
  const diamond = 'M0 -91 175 0 0 91 -175 0Z';
  const via = (x, y, r = 2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  function board(y, i) {
    const color = ['#57caff', '#4bffd0', '#acff70'][i];
    const points = repeat(
      2,
      (n) =>
        `<path stroke="currentColor" stroke-width="${n ? 3.3 : 1.7}" stroke-linecap="round" d="${repeat(11, (a) => repeat(11, (b) => (Number((a + 2 * b) % 5 === 0) === n ? `M${(a - b) * 15} ${((a + b - 10) * 7.8).toFixed(1)}h.01` : '')))}"/>`,
    );
    const traces = repeat(
      4,
      (k) => `<g transform="scale(${k % 2 ? -1 : 1} ${k > 1 ? -1 : 1})">
    <path d="M28 21l28 14.56h23l19 -9.88M0 42l26 13.52v8.4M44 12l18 9.36h12l29 -15.08h32M54 6h22l14 -7.28M34 28l21 11v6l9 4.68" fill="none"/>
    ${via(98, 25.68)}${via(26, 64)}${via(135, 6.28)}${via(90, -1.28)}${via(64, 49.68)}
  </g>`,
    );
    const connectors = repeat(
      4,
      (k) =>
        `<g transform="scale(${k % 2 ? -1 : 1} ${k > 1 ? -1 : 1})">${repeat(8, (j) => `<path d="M${j * 15 + 32} ${(143 - j * 15) * 0.52}v-73" opacity="${j % 3 ? '.2' : '.54'}" stroke-dasharray="${j % 3 ? '2 4' : '2 1'}"/>`)}</g>`,
    );
    return `<g transform="translate(280 ${y})" color="${color}" stroke="currentColor">
   <path d="${diamond}" fill="none" stroke-width="7" opacity=".32" filter="url(#glow)"/>
   <path d="M-175 0v9L0 100l175 -91V0L0 91Z" fill="#0a1922" stroke-opacity=".7"/>
   <path d="M-168 7 0 94.5 168 7" opacity=".5" stroke-dasharray="2 3"/>
   <path d="${diamond}" fill="url(#plate)" stroke-width="1.4"/>
   <g stroke="none" opacity=".7">${points}</g>
   <g stroke-width=".85" opacity=".85">${traces}</g>
   <g opacity=".72" stroke="none">${repeat(8, (k) => `<g transform="translate(${((k % 4) - 1.5) * 45} ${k > 3 ? 22 : -22})">${via(0, 0, 7).replace('/>', ' filter="url(#glow)"/>')}${via(0, 0, 2.6)}</g>`)}</g>
   ${
     i === 2
       ? `<path d="M-53 -6 0 -34 53 -6V4L0 32 -53 4Z" fill="#457736"/>
    <path d="M-53 -6 0 -34 53 -6 0 22Z" fill="#0c1b15" stroke-width="2"/>
    <g transform="translate(0 -6) matrix(1 .52 -1 .52 0 0) translate(-20 -16)" stroke="none" fill="currentColor">${mark}</g>`
       : connectors
   }
   <path d="M-175 0 -151 12.5M175 0 151 12.5M-18 82 0 91 18 82" fill="none" stroke="#eefff7" stroke-width="2"/>
  </g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="380" font-family="monospace" viewBox="0 0 560 380" role="img" aria-label="Exploded circuit diagram, from the blue input layer through four hidden activations to the green output">
 <defs><filter id="glow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="5"/></filter>
 <linearGradient id="plate" x2="0" y2="1"><stop stop-color="#0d2425" stop-opacity=".72"/><stop offset="1" stop-color="#10212a" stop-opacity=".86"/></linearGradient></defs>
 <g fill="none" stroke="#649589" opacity=".52" stroke-dasharray="3 5"><path d="M280 0V380M105 26V340M455 26V340M0 335 560 44M0 44 560 335M0 117 494 374M66 374 560 117M0 262 494 5M66 5 560 262"/></g>
 <g id="boards">${board(258, 0)}${board(185, 1)}${board(112, 2)}</g>
 <g fill="none" stroke="#88a89c"><path d="M328 48h32l20 -20h54M443 192l23 -12h34M202 309l-42 23H96"/><path d="M21 24h10m-5 -5v10M529 355h10m-5 -5v10M21 355h10m-5 -5v10M529 24h10m-5 -5v10"/></g>
 <g font-size="14" letter-spacing="1"><text x="442" y="32" fill="#acff70">OUTPUT</text><text x="465" y="173" fill="#62ffd0">HIDDEN</text><text x="50" y="336" fill="#69dfff">INPUT</text></g>
 </svg>`;
}
export function playground(icon) {
  const signals = repeat(
    2,
    (k) =>
      `<g transform="translate(280 ${258 - 73 * k})" stroke="${k ? '#7dffd3' : '#62d5ff'}">${repeat(2, (i) => `<path transform="scale(${i ? -1 : 1} 1)" d="M77 51v-31M122 27v-53" stroke-width="2.2" stroke-dasharray="6 55"/>`)}</g>`,
  );
  const code = (lines) =>
    lines
      .map(
        (line, i) =>
          `<div><span aria-hidden="true">${i + 1}</span>${line}</div>`,
      )
      .join('');
  return `<div class="lab">
 <div class="toolbar"><div class="tabs" role="group" aria-label="Playground view">
 ${['Network', 'profile.py', 'projects.ts'].map((t, i) => `<button aria-pressed="${!i}" data-view="${i}">${i === 0 ? icon('network') : ''}${t}</button>`).join('')}</div>
 <button id="run">${icon('play')} Run</button></div>
 <div class="workspace">
 <div class="view visual"><div class="boards"><img src="media/network.svg" fetchpriority="high" width="560" height="380" alt="Circuit boards showing the input, hidden and output layers of a neural network"><svg aria-hidden="true" class="pulse" viewBox="0 0 560 380">${signals}</svg></div></div>
 <div class="view code" hidden>${code(['<em>class</em> <b>Developer</b>:', `    name = <i>"${profile.name}"</i>`, '    university = <i>"AKHU"</i>', '    field = <i>"AI"</i>', '    languages = [', '        <i>"Python", "C++", "JavaScript"</i>', '    ]', '    learning = [<i>"Django", "SQL"</i>]', '', '<b>print</b>(Developer.name)'])}<s></s></div>
 <div class="view code" hidden>${code(['<em>const</em> projects: <b>string[]</b> = [', ...projects.map((p) => `  <button data-case="${p.id}">"${p.name}"</button>,`), ']'])}<s></s></div>
 <div class="result" hidden><button aria-label="Close output">${icon('x')}</button><strong>Local output</strong><div role="status"></div></div>
 </div>
 <div class="labfoot"><label>Input <input aria-label="Network input" type="range" min="0" max="100" value="60"><output>0.60</output></label><span class="output">y = ${forward(0.6).outputs[0].toFixed(3)}</span><span class="hint" hidden></span><button id="motion" aria-label="Pause network">${icon('pause')}${icon('play')}</button><button id="reset" aria-label="Reset playground">${icon('rotate-ccw')}</button></div>
 </div>`;
}
