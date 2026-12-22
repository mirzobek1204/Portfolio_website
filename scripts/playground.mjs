import { sorts } from '../src/algorithms.mjs';

export function playground(icon) {
  const experiments = [
    ['Social links', 'code-xml'],
    ['Pathfinder', 'map-pin'],
    ['Sorting', 'chart-no-axes-column'],
    ['Neural network', 'brain-circuit'],
  ];
  const group = (name, items) =>
    `<div role="group" aria-label="${name}" class="switches">${items.map(([title, mark], i) => `<button aria-pressed="${!i}">${icon(mark)}${title}</button>`).join('')}</div>`;
  const select = (name, list) =>
    `<select aria-label="${name}">${list.map((text) => `<option>${text}</option>`).join('')}</select>`;
  const range = (name, min, max, value, step = 1) =>
    `<label>${name} <output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  const code =
    '<details><summary>View code</summary><pre tabindex="0"><code></code></pre></details>';
  const reset = `<button class="reset">${icon('rotate-ccw')}Reset</button>`;
  return `<div class="lab">
 ${group('Experiments', experiments)}
 <div class="experiment editor">
 <div class="file">${icon('javascript')}connect.js<button id="copy-code">${icon('copy')}Copy code</button></div>
 ${group('Run my links', [
   ['GitHub', 'github'],
   ['LinkedIn', 'linkedin'],
   ['Telegram', 'send'],
   ['Email', 'mail'],
 ])}
 <pre><code></code></pre>
 <div class="execute"><a id="destination" target="_blank" rel="noopener noreferrer"><span></span>${icon('external-link')}</a><button id="run">${icon('play')}Run</button></div>
 <p role="status">Run opens the selected profile in a new tab.</p>
 </div>
 <div class="experiment" id="path" hidden>
 <div class="settings">${select('Pathfinding algorithm', ['BFS', 'Dijkstra', 'A*'])}<button class="random">Random walls</button>${reset}</div>
 <p>Draw or erase walls. Drag the green start or the flag. Each move costs one step.</p>
 <div id="maze" role="group" aria-label="Grid. Use arrow keys to move, Space to toggle a wall, S for start and F for finish."></div>
 <div class="settings"><button class="primary">${icon('play')}Find path</button><output></output></div>
 ${code}</div>
 <div class="experiment" id="sort" hidden>
 <div class="settings">${select(
   'Sorting algorithm',
   Object.keys(sorts).map((k) => k + ' Sort'),
 )}<button class="random">Randomize</button>${reset}</div>
 <p class="complexity"></p><div id="array" role="img"></div>
 <div class="sliders">${range('Size', 5, 48, 22)}${range('Speed', 1, 100, 25)}</div>
 <div class="settings"><button class="primary">${icon('play')}<span>Start</span></button><button class="step-sort">Step</button><output></output></div>
 ${code}</div>
 <div class="experiment" id="neural" hidden>
 <div class="settings">${select('Hidden activation', ['Sigmoid', 'ReLU', 'Tanh'])}${reset}</div>
 <p>Explore a small, untrained network. Each hidden neuron adds a bias to its weighted inputs and applies the selected function. The output uses a sigmoid.</p>
 <svg viewBox="0 0 380 242" role="img" aria-label="Two inputs, four hidden neurons and one output"></svg>
 <div class="sliders">${range('Input A', -1, 1, 0.6, 0.05)}${range('Input B', -1, 1, 0.2, 0.05)}${range('A → H1', -5, 5, 4, 0.1)}${range('H1 → Y', -5, 5, 3, 0.1)}</div>
 <div class="settings"><button class="primary">${icon('play')}Forward pass</button><output></output></div>
 ${code}</div></div>`;
}
