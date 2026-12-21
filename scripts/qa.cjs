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
  page.setDefaultTimeout(4500);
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
  const bad = await page.evaluate(() => {
    const bad = [];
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
        (!item.matches('.cinema .app,.stage.cinema') &&
          item.scrollWidth > item.clientWidth + 2)
      )
        bad.push(item.outerHTML.slice(0, 72));
      if (item.matches('.stage') && r.height < 190) bad.push('collapsed stage');
    }
    for (const a of document.querySelectorAll('a[href^="#"]'))
      if (!document.getElementById(a.hash.slice(1))) bad.push(a.hash);
    return bad;
  });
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
    await click('.brand');
    await click('[data-view="1"]');
    await click('#run');
    assert.match(await value('.result'), /Mirzobek/);
    await key('Escape');
    await click('[data-view="2"]');
    await click('.code button');
    await by('#case-cinema').waitFor();
    await key('Escape');
    await by('#case-cinema').waitFor({ state: 'hidden' });
    await click('#reset');
    await by('.labfoot input').press('End');
    assert.equal(await value('.labfoot output'), '1.00');
    await click('#run');
    assert.match(await value('.result'), /Hidden/);
    await click('#reset');
    await key('Control+k');
    await by('#palette input').fill('case study');
    await key('ArrowDown');
    await key('Enter');
    await by('#case-med').waitFor();
    await key('Escape');
    await by('#case-med').waitFor({ state: 'hidden' });
    if (mobile) {
      await click('#menu');
      await click('nav .search');
    } else await click('.shortcut');
    await checkAxe(page, 'palette');
    await key('Escape');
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
    for (let i = 0; i < 3; i++) await click('.med .next');
    assert.match(await value('.med output'), /Your turn/);
    await click('.med .restart');
    await by('.edu select').selectOption('Campus');
    await click('.session button');
    assert.match(await value('.session'), /Saved/);
    await by('.edu select').selectOption('Python');
    await click('.edu .options button:nth-child(2)');
    assert.match(await value('.edu output'), /Correct/);
    await by('.home select').selectOption('Yunusobod');
    assert.match(await value('.home .rentals'), /5.2m/);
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
    await by('.market select').selectOption('Senior');
    assert.match(await value('.bars'), /24m/);
    await click('.money .step button:last-child');
    assert.equal(await value('.money output'), '500,000 UZS');
    await click('.bot button:nth-child(2)');
    assert.match(await value('.bot output'), /Correct/);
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
    for (const [w, h] of sizes) {
      try {
        await checkPage(browser, w, h);
      } catch (err) {
        log(err.message);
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
