import puppeteer from 'puppeteer-core';
import lighthouse from 'lighthouse';
import desktop from 'lighthouse/core/config/desktop-config.js';
import { writeFileSync } from 'node:fs';

const scores = [];
for (const mode of ['mobile', 'desktop']) {
  const browser = await puppeteer.launch({
    channel: 'chrome',
    headless: true,
    pipe: true,
    timeout: 60000,
  });
  try {
    const page = await browser.newPage();
    const { lhr } = await lighthouse(
      'http://127.0.0.1:4173/',
      {
        logLevel: 'error',
        onlyCategories: [
          'performance',
          'accessibility',
          'best-practices',
          'seo',
        ],
      },
      mode === 'mobile' ? undefined : desktop,
      page,
    );
    const result = {
      mode,
      version: lhr.lighthouseVersion,
      userAgent: lhr.userAgent,
      fetchTime: lhr.fetchTime,
      scores: Object.fromEntries(
        Object.values(lhr.categories).map((c) => [
          c.title,
          Math.round(c.score * 100),
        ]),
      ),
      metrics: Object.fromEntries(
        [
          'first-contentful-paint',
          'largest-contentful-paint',
          'total-blocking-time',
          'cumulative-layout-shift',
          'speed-index',
          'total-byte-weight',
        ].map((k) => [k, lhr.audits[k].displayValue]),
      ),
      warnings: lhr.runWarnings,
      checks: Object.values(lhr.audits)
        .filter((a) => a.score !== null && a.score < 0.95)
        .map((a) => a.id),
    };
    console.log(result);
    scores.push(result);
  } finally {
    await browser.close();
  }
}
writeFileSync('docs/lighthouse.json', JSON.stringify(scores, null, 2));
