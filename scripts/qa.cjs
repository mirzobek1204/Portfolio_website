const { chromium } = require(process.env.PW || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const site = process.env.URL_BASE || 'http://127.0.0.1:4173/';
const sizes = [
  [320, 640],
  [360, 800],
  [375, 812],
  [390, 844],
  [393, 852],
  [412, 915],
  [430, 932],
  [480, 950],
  [640, 960],
  [820, 1180],
  [1280, 800],
  [1536, 864],
  [2560, 1440],
  [932, 430],
  [812, 375],
  [768, 1024],
  [1024, 768],
  [1440, 960],
  [1920, 1080],
  [844, 390],
  [568, 320],
];
const issues = [];
const log = (message) => console.log(message);
async function checkAxe(page, label) {
  if (!(await page.evaluate(() => !!window.axe)))
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const violations = await page.evaluate(async () =>
    (await axe.run()).violations.map((v) => [
      v.id,
      v.nodes.slice(0, 3).map((n) => n.target + ' ' + n.failureSummary),
    ]),
  );
  log([label, violations.length + ' axe violations']);
  if (violations.length) issues.push([label, violations]);
}
async function checkPage(browser, width, height) {
  const mobile = width <= 960;
  const ctx = await browser.newContext({
    viewport: { width, height },
    colorScheme: 'dark',
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: 'reduce',
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  page.on('console', (msg) => {
    if (msg.type() === 'error') issues.push(msg.text());
  });
  page.on('pageerror', (err) => issues.push(err.message));
  page.on('response', (res) => {
    if (res.status() >= 400) issues.push([res.status(), res.url()]);
  });
  const by = (s) => page.locator(s);
  const click = (s) => by(s).first().click();
  const key = (s) => page.keyboard.press(s);
  const value = (s) => by(s).first().textContent();
  await page.goto(site);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () => document.querySelector('.time time').textContent,
  );
  const bad = await page.evaluate(() => {
    const bad = [];
    const localTime = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tashkent',
      hourCycle: 'h23',
      hour: '2-digit',
      minute: '2-digit',
    });
    if (
      ![-1000, 0, 1000]
        .map((diff) => localTime.format(Date.now() + diff))
        .includes(document.querySelector('.time time').textContent)
    )
      bad.push('Clock mismatch');
    if (document.documentElement.scrollWidth > innerWidth)
      bad.push('page overflow');
    for (const item of document.querySelectorAll(
      'header a,main button,select,article,.stage,.app,.summary,.panel,h1,.email,.intro',
    )) {
      const r = item.getBoundingClientRect();
      if (!r.width) continue;
      if (
        r.left < -1 ||
        r.right > innerWidth + 1 ||
        (!item.matches('.cinema .app,.stage.cinema,.cover') &&
          item.scrollWidth > item.clientWidth + 2)
      )
        bad.push(item.outerHTML.slice(0, 72));
      if (item.matches('.stage') && r.height < 190) bad.push('collapsed stage');
    }
    for (const a of document.querySelectorAll('a[href^="#"]'))
      if (!document.getElementById(a.hash.slice(1))) bad.push(a.hash);
    return bad;
  });
  await page.evaluate(() => document.querySelector('.theme').click());
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.evaluate(() => document.querySelector('.theme').click());
  if (bad.length) issues.push([width, bad]);
  log(`${width}x${height} geometry ${bad.length || 'ok'}`);
  if ([390, 1440, 768, 320].includes(width)) {
    const name =
      width === 390 ? 'mobile' : width === 1440 ? 'desktop' : String(width);
    await page.screenshot({ path: 'docs/' + name + '.png' });
    await page.evaluate(() =>
      Promise.all(
        [...document.images].map((img) => {
          img.loading = 'eager';
          return img.decode();
        }),
      ),
    );
    await page.screenshot({
      path: 'docs/' + name + '-full.jpg',
      quality: 90,
      fullPage: true,
    });
  }
  if ([320, 390, 1440].includes(width)) {
    await key('Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement.className),
      'skip',
    );
    await key('Enter');
    if (mobile) {
      await click('#menu');
      assert(await by('nav').isVisible());
      if (width === 390) await checkAxe(page, 'mobile menu');
      if (width === 390) await page.screenshot({ path: 'docs/menu.png' });
      await key('Escape');
      assert(!(await by('nav').isVisible()));
    }
    for (const id of [
      'playground',
      'about',
      'skills',
      'education',
      'resume',
      'contact',
      'home',
      'projects',
    ]) {
      if (mobile && id !== 'contact') await click('#menu');
      await click('header a[href="#' + id + '"]:visible');
      await page.waitForFunction(
        (id) =>
          document.querySelector('header [aria-current]')?.hash === '#' + id,
        id,
      );
      assert(page.url().endsWith('#' + id), page.url() + ' ' + id);
      if (width === 1440 && id !== 'home')
        await page.screenshot({ path: 'docs/' + id + '.jpg', quality: 88 });
      if (mobile) assert(!(await by('nav').isVisible()));
    }
    if (width === 390)
      await page.screenshot({ path: 'docs/projects-mobile.jpg', quality: 90 });
    for (const button of await by('.filters button').all()) {
      await button.click();
      const filter = await button.textContent();
      const shown = await by('article:visible').evaluateAll((els) =>
        els.map((el) => el.dataset.groups),
      );
      assert(
        shown.length &&
          shown.every(
            (tags) => filter === 'All' || tags.split('|').includes(filter),
          ),
      );
    }
    await click('.filters button');
    for (const button of await by('.read').all()) {
      await button.click();
      const dlg = by('dialog[open]');
      assert(await dlg.isVisible());
      assert(
        await dlg.evaluate(
          (d) =>
            d.scrollWidth <= d.clientWidth + 1 &&
            d.contains(document.activeElement),
        ),
      );
      for (const tab of await dlg.locator('.switches button').all()) {
        await tab.click();
        assert(
          await dlg.evaluate((d) => d.scrollWidth <= d.clientWidth + 1),
          (await dlg.getAttribute('id')) + ' ' + (await tab.textContent()),
        );
      }
      await dlg.locator('.switches button').first().click();
      if (width === 390 && (await dlg.getAttribute('id')) === 'case-med')
        await checkAxe(page, 'mobile dialog');
      if ((await dlg.getAttribute('id')) === 'case-cinema') {
        if (width === 1440) await page.screenshot({ path: 'docs/case.jpg' });
        await page.goBack();
        await dlg.waitFor({ state: 'hidden' });
        await page.goForward();
        await dlg.waitFor({ state: 'visible' });
      }
      await key('Escape');
      await dlg.waitFor({ state: 'hidden' });
      assert(await button.evaluate((b) => document.activeElement === b));
    }
    log('Cases OK');
    await click('.brand');
    const experiments = by('.lab>.switches button');
    const networks = by('.editor .switches button');
    // Record exact outgoing URLs without contacting third parties.
    await page.evaluate(() => {
      window.originalOpen = window.open;
      window.open = () => ({
        location: { replace: (url) => (window.openedUrl = url) },
      });
    });
    for (let i = 0; i < 4; i++) {
      await networks.nth(i).click();
      const url = await by('.bio .socials a').nth(i).getAttribute('href');
      assert.equal(await by('#destination').getAttribute('href'), url);
      await click('#copy-code');
      await page.waitForFunction(() =>
        document
          .querySelector('.editor [role=status]')
          .textContent.includes('copied'),
      );
      const text = await page.evaluate(() => navigator.clipboard.readText());
      assert.equal(
        text.replaceAll('\r', ''),
        await by('.editor code>span')
          .allTextContents()
          .then((lines) => lines.join('\n')),
      );
      if (i !== 3) {
        await click('#run');
        assert.equal(await page.evaluate(() => window.openedUrl), url);
      }
    }
    await networks.first().click();
    await page.evaluate(() => (window.open = () => null));
    await click('#run');
    assert.match(await value('.editor [role=status]'), /blocked/);
    await page.evaluate(() => (window.open = window.originalOpen));
    if (width === 1440 || width === 390) {
      await page.locator('#playground').evaluate((el) => el.scrollIntoView());
      await networks.first().click();
      await page.screenshot({
        path: 'docs/playground-' + width + '.jpg',
        quality: 90,
      });
    }
    log('Social links OK');
    await experiments.nth(1).click();
    await click('#path .random');
    await click('#path .reset');
    const firstCell = by('#maze button').first();
    if (mobile) await firstCell.tap();
    else await firstCell.click();
    assert.equal(await firstCell.getAttribute('class'), 'wall');
    await firstCell.press('s');
    await key('ArrowRight');
    await key('f');
    for (const algo of ['BFS', 'A*', 'Dijkstra']) {
      await by('#path select').selectOption(algo);
      await click('#path .primary');
      assert.match(await value('#path output'), /1 steps?/);
    }
    await experiments.nth(2).click();
    await click('#sort .random');
    await click('#sort .primary');
    await click('#sort .primary');
    await click('#sort .reset');
    await by('#sort input').first().press('Home');
    await by('#sort input').last().press('End');
    for (const algo of ['Bubble', 'Selection', 'Insertion', 'Quick', 'Merge']) {
      await by('#sort select').selectOption(algo + ' Sort');
      await click('.step-sort');
      assert.match(await value('#sort .settings output'), /1 comparisons?/);
      await click('#sort .primary');
      await page.waitForFunction(
        () => document.querySelectorAll('#array .sorted').length === 5,
      );
      const nums = (await by('#array').getAttribute('aria-label'))
        .split(', ')
        .map(Number);
      assert.deepEqual(
        nums,
        nums.slice().sort((a, b) => a - b),
      );
      await click('#sort summary');
      assert.match(await value('#sort code'), new RegExp(algo.toLowerCase()));
      await click('#sort summary');
    }
    await experiments.nth(3).click();
    const output = '#neural .settings output';
    const initial = await value(output);
    assert.equal(await by('#neural > svg circle').count(), 14);
    await by('#neural input').first().press('Home');
    assert.notEqual(await value(output), initial);
    await by('#neural input').last().press('End');
    await by('#neural select').selectOption('ReLU');
    await click('#neural .primary');
    assert.match(await value(output), /Pass complete/);
    await click('#neural .reset');
    assert.equal(await value(output), initial);
    await experiments.first().click();
    log('Playground OK');
    await click('.tools button');
    await by('#case-cinema').waitFor();
    await key('Escape');
    await by('#case-cinema').waitFor({ state: 'hidden' });
    await key('Control+k');
    await by('#palette input').fill('case study');
    await key('ArrowDown');
    await key('Enter');
    await by('#case-pizza').waitFor();
    await key('Escape');
    await by('#case-pizza').waitFor({ state: 'hidden' });
    if (mobile) {
      await click('#menu');
      await click('nav .search');
    } else await click('.shortcut');
    await checkAxe(page, 'palette');
    await key('Escape');
    async function demo(id) {
      if (await by('dialog[open]').count()) {
        await key('Escape');
        await by('dialog[open]').waitFor({ state: 'hidden' });
      }
      await click('#project-' + id + ' .cover');
      await click('#case-' + id + ' .switches button:nth-child(3)');
    }
    await demo('cinema');
    await click('.play');
    await page.waitForFunction(
      () => document.querySelector('.controls input').value > 24,
    );
    await click('.play');
    await click('.cc');
    assert(await by('.caption').isVisible());
    await by('.quality select').selectOption('720p');
    await by('.speed select').selectOption('2×');
    await by('.volume').press('Home');
    await by('.controls > input').press('End');
    assert.equal(await value('.controls time'), '2:00 / 2:00');
    await demo('med');
    for (let i = 0; i < 3; i++) await click('.med .next');
    assert.match(await value('.med output'), /Your turn/);
    await click('.med .restart');
    await demo('edu');
    await by('.edu select').selectOption('Campus');
    await click('.session button');
    assert.match(await value('.session'), /Saved/);
    await by('.edu select').selectOption('Python');
    await click('.edu .options button:nth-child(2)');
    assert.match(await value('.edu output'), /Correct/);
    await demo('home');
    await by('.home select').selectOption('Yunusobod');
    assert.match(await value('.home .rentals'), /5.2m/);
    await demo('pizza');
    for (const [size, cost] of [
      [25, '45,000'],
      [35, '80,000'],
      [40, '100,000'],
      [48, '120,000'],
    ]) {
      await by('.pizza select').selectOption(size + ' cm');
      assert.equal(await value('.pizza output'), cost + ' UZS');
    }
    await click('.pizza .step button:last-child');
    assert.equal(await value('.pizza output'), '240,000 UZS');
    await click('.pizza .step button:first-child');
    assert(await by('.pizza .step button:first-child').isDisabled());
    await demo('market');
    await by('.market select').selectOption('Senior');
    assert.match(await value('.bars'), /24m/);
    await demo('money');
    await click('.money .step button:last-child');
    assert.equal(await value('.money output'), '500,000 UZS');
    await demo('bot');
    await click('.bot button:nth-child(2)');
    assert.match(await value('.bot output'), /Correct/);
    await key('Escape');
    await by('dialog[open]').waitFor({ state: 'hidden' });
    await click('.email button');
    await page.waitForFunction(
      () =>
        document.querySelector('.email [role=status]').textContent === 'Copied',
    );
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      await value('.email a'),
    );
    for (const link of await by('a[download]').all()) {
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        link.click(),
      ]);
      assert(fs.statSync(await download.path()).size > 10000);
    }
    await click('footer a[href="#home"]');
    await page.goto(site);
    await checkAxe(page, width + ' dark');
    await click('.theme');
    await page.reload();
    assert.equal(await by('html').getAttribute('data-theme'), 'light');
    await checkAxe(page, width + ' light');
    if (width === 1440) await page.screenshot({ path: 'docs/light.png' });
    await page.goto(site + 'resume/');
    await checkAxe(page, width + ' resume');
    assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
    log('Interactions passed at ' + width);
  }
  await ctx.close();
}
(async () => {
  fs.mkdirSync('docs', { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    log('Chrome ' + browser.version());
    for (const [w, h] of sizes.sort(
      ([a], [b]) =>
        Number([320, 390, 1440].includes(b)) -
        Number([320, 390, 1440].includes(a)),
    )) {
      try {
        await checkPage(browser, w, h);
      } catch (err) {
        log(err.stack);
        issues.push([w, err.stack]);
      }
    }
  } finally {
    await browser.close();
  }
  if (issues.length) {
    console.error(JSON.stringify(issues, null, 2));
    process.exitCode = 1;
  } else log('All checks passed');
})();
