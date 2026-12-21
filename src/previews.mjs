// All previews are offline illustrations. The owner supplied this sample menu.
export const prices = { 25: 45000, 35: 80000, 40: 100000, 48: 120000 };
export const cash = (n) => n.toLocaleString('en-US') + ' UZS';
export const rentals = [
  ['Chilonzor', 'Student room', '1.4m / room'],
  ['Yunusobod', 'Family flat', '5.2m / home'],
  ['Chilonzor', 'Family flat', '4.6m / home'],
  ['Yunusobod', 'Student room', '1.7m / room'],
];
export const salaries = {
  Junior: [6, 8, 7],
  Mid: [12, 16, 14],
  Senior: [21, 24, 22],
};
const select = (name, options, active = options[0]) =>
  `<select aria-label="${name}">${options.map((v) => `<option ${v === active ? 'selected' : ''}>${v}</option>`).join('')}</select>`;
export function listings(filter) {
  return rentals
    .filter(([area]) => area === filter)
    .map(
      ([, name, rent], i) =>
        `<div class="rental"><div class="building b${i}"></div><span>${name}<strong>${rent}</strong></span></div>`,
    )
    .join('');
}
export const bars = (level) =>
  salaries[level]
    .map(
      (v, i) =>
        `<div><span>${['Web', 'Data', 'Mobile'][i]}</span><i style="width:${v * 2.3}%"></i><strong>${v}m</strong></div>`,
    )
    .join('');
export function demos(icon) {
  const top = (name, mark, extra = '') =>
    `<div class="appbar">${icon(mark)}${name}${extra}</div>`;
  const count = (label, value) =>
    `<div class="step"><button aria-label="Decrease ${label}">${icon('minus')}</button><b>${value}</b><button aria-label="Increase ${label}">${icon('plus')}</button></div>`;
  const choices = (values) =>
    values.map((v) => `<button aria-pressed="false">${v}</button>`).join('');
  return {
    cinema: `<img src="media/orbital.webp" alt="" loading="lazy" width="1160" height="653">
 <div class="cinema-title"><small>ORIGINAL ARTWORK</small><strong>ORBITAL</strong></div>
 <div class="controls">
 <input type="range" aria-label="Player position in seconds" value="24" min="0" max="120" step="0.125">
 <div><button aria-label="Play simulation" class="play">${icon('play')}${icon('pause')}</button><time>0:24 / 2:00</time>
 <label class="sound">${icon('volume-2')}<input type="range" class="volume" min="0" max="100" value="20" aria-label="Sound volume"></label><span class="speed">${select('Playback speed', ['0.5×', '1×', '1.5×', '2×'], '1×')}</span>
 <button aria-pressed="false" aria-label="CC captions" class="cc">CC</button><span class="quality">${select('Simulated quality', ['Auto', '1080p', '720p', '480p'])}</span></div>
 </div><span class="caption" hidden></span>`,
    med: `${top('MedUZ', 'heart-pulse', '<small>Clinic queue</small>')}<div class="tickets"><span>Now serving<b>12</b></span><span>Your ticket<b>15</b></span></div><div class="progress"><i></i></div><output>3 patients ahead including current visit</output><div class="options"><button class="next">Next patient</button><button class="restart">Reset</button></div>`,
    edu: `${top('EduSphere', 'book-open', select('Study dashboard', ['Python', 'Campus']))}<div class="session" hidden><strong>Campus events</strong><p>Data science study circle · Friday at 16:00</p><button aria-pressed="false">Save event</button><small>Sample student community event</small></div><div class="quiz"><small>My courses / Python · Lesson 2</small><strong>What does this return?</strong><code>len(set([2, 2, 4, 6]))</code><div class="options">${choices([2, 3, 4])}</div><output>Pick an answer to check your reasoning.</output></div>`,
    home: `${top('UzHome', 'map-pin', select('Rental district', ['Chilonzor', 'Yunusobod']))}<div class="rentals" aria-live="polite">${listings('Chilonzor')}</div><small>Monthly rent in UZS · Sample listings</small>`,
    pizza: `<div class="pie" aria-hidden="true">${Array.from({ length: 15 }, (_, i) => `<i style="transform:rotate(${i * 137}deg) translateY(${6 + Math.sqrt(i) * 7.9}cqi)"></i>`).join('')}</div>
 <div class="order"><strong>Pepperoni</strong>${select(
   'Pizza diameter',
   Object.keys(prices).map((n) => n + ' cm'),
   '35 cm',
 )}${count('pizza quantity', 1)}<small class="cart">Cart · 1 × 35 cm</small><output>${cash(prices[35])}</output></div>`,
    market: `${top('MarketLens', 'chart-no-axes-column', select('Experience level', Object.keys(salaries)))}<strong>Monthly salary</strong><div aria-live="polite" class="bars">${bars('Junior')}</div><small>Simulated · Millions of UZS</small>`,
    money: `${top('PulPulse', 'wallet', '<small>Budget</small>')}<small>Spent this month</small><output>${cash(400000)}</output><progress aria-label="Monthly budget used" max="1000000" value="400000"></progress><div class="budget">${count('spending by 100,000 UZS', '100k')}<span>of 1m UZS</span></div>`,
    bot: `${top('Test Bot', 'bot')}<span>Which Python type stores unique values?</span><div class="options">${choices(['list', 'set', 'tuple'])}</div><output>Choose a reply to check your answer.</output>`,
  };
}
