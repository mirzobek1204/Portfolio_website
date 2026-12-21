const { chromium } = require(process.env.PW || 'playwright');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL('resume/index.html').href);
    await page.pdf({
      path: 'resume/Mirzobek-Qurbanbayev.pdf',
      preferCSSPageSize: true,
      tagged: true,
    });
  } finally {
    await browser.close();
  }
})();
