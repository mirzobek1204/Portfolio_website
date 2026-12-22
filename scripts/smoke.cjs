// Run against the preview server or the public Pages subpath.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.URL_BASE || 'http://127.0.0.1:4173/';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  try {
    for (const width of [390, 1440]) {
      const mobile = width === 390;
      const page = await browser.newPage({
        viewport: { width, height: mobile ? 844 : 920 },
        colorScheme: mobile ? 'dark' : 'light',
        hasTouch: mobile,
        isMobile: mobile,
      });
      page.setDefaultTimeout(9000);
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push([r.status(), r.url()]);
      });
      page.on('requestfailed', (r) => errors.push(r.url()));
      const url = new URL(base);
      if (process.env.REVISION) url.searchParams.set('v', process.env.REVISION);
      const response = await page.goto(url.href);
      assert.equal(response.status(), 200);
      assert.equal(
        await page.locator('meta[name=generator]').getAttribute('content'),
        'Portfolio 3.1',
      );
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.locator('html').getAttribute('data-theme'),
        mobile ? 'dark' : 'light',
      );
      assert(
        await page.evaluate(
          () =>
            document.body.scrollWidth <= innerWidth &&
            document.querySelector('#wave').width > 300,
        ),
      );
      await page.evaluate(async () => {
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = 'eager';
            return img.decode();
          }),
        );
        const clock = document.querySelector('.time time').textContent;
        if (!/^\d{2}:\d{2}$/.test(clock)) throw Error('Clock missing');
      });
      if (mobile) {
        const message = page.locator('.availability span');
        const messages = JSON.parse(await message.getAttribute('data-messages'));
        const first = await message.textContent();
        const next = messages[(messages.indexOf(first) + 1) % messages.length];
        const position = await page.locator('h1').boundingBox();
        await page.waitForFunction(
          (text) =>
            document.querySelector('.availability span').textContent !== text,
          first,
        );
        assert.equal(await message.textContent(), next);
        await page.click('#rotate');
        await page.waitForTimeout(4100);
        assert.equal(await message.textContent(), next);
        assert.deepEqual(await page.locator('h1').boundingBox(), position);
        await page.locator('h1').tap();
        await page.click('#menu');
        await page.mouse.click(8, 500);
        assert.equal(
          await page.locator('#menu').getAttribute('aria-expanded'),
          'false',
        );
        await page.click('#menu');
      }
      await page.click('#nav a[href="#projects"]');
      await page.waitForFunction(
        () =>
          document.querySelector('header [aria-current]')?.hash === '#projects',
      );
      await page.waitForTimeout(450);
      assert.equal(new URL(page.url()).hash, '#projects');
      await page.click('#project-cinema .read');
      await page.waitForSelector('#case-cinema[open]');
      await page.keyboard.press('Escape');
      await page.waitForSelector('#case-cinema[open]', { state: 'hidden' });
      await page.keyboard.press('Meta+k');
      await page.waitForSelector('#palette[open]');
      await page.keyboard.press('Escape');
      await page.click('footer .brand');
      await page.waitForFunction(() => scrollY === 0);
      await page.click('.theme');
      await page.reload();
      assert.equal(
        await page.locator('html').getAttribute('data-theme'),
        mobile ? 'light' : 'dark',
      );
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.click('.bio [download]'),
      ]);
      assert.equal(await download.failure(), null);
      assert.equal(
        require('node:fs')
          .readFileSync(await download.path())
          .subarray(0, 5)
          .toString(),
        '%PDF-',
      );
      if (mobile) {
        await page.evaluate(() =>
          Object.defineProperty(navigator, 'clipboard', { value: null }),
        );
        await page.click('.email button');
        await page.waitForFunction(
          () =>
            getSelection().toString() ===
            document.querySelector('.email a').textContent,
        );
      }
      console.log(width, await page.title(), 'navigation, themes, PDF OK');
      await page.close();
    }
    const client = await browser.newContext();
    for (const path of [
      'style.css',
      'demos.css',
      'src/app.mjs',
      'media/mark.svg',
      'media/social.jpg',
      'src/wave.mjs',
      'src/lab.mjs',
      'src/algorithms.mjs',
      'resume/',
      'resume/Mirzobek-Qurbanbayev.docx',
    ]) {
      const r = await client.request.get(new URL(path, base).href);
      assert.equal(r.status(), 200, path);
      if (path.endsWith('.svg')) assert((await r.text()).includes('<svg'));
      console.log(path, r.status(), r.headers()['content-type']);
    }
    assert.deepEqual(errors, []);
    console.log('No console errors or failed requests');
  } finally {
    await browser.close();
  }
})();
