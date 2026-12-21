// Capture a standalone share card using the same mark, type and model as the homepage.
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({
      viewport: { width: 1200, height: 630 },
      colorScheme: 'dark',
      reducedMotion: 'reduce',
    });
    await p.goto(pathToFileURL('index.html').href);
    await p.addStyleTag({
      content: `
 header, .availability, .intro, .buttons, .socials, .hi, .toolbar,.labfoot, .block,footer, #contact, .skip{display:none}
 .hero{height:630px;width:1090px;gap:10px;padding:0;grid-template-columns:1fr 520px}
 .lab{border:0;box-shadow:none;background:none}
 .workspace{aspect-ratio:1.1}
 .brand{font-size:28px;margin-bottom:35px}
 .brand svg{width:51px;height:42px}
 h1{font-size:86px}
 .role{font-size:28px}
 `,
    });
    await p.evaluate(() => {
      document
        .querySelector('.bio')
        .prepend(document.querySelector('header .brand'));
      return document.fonts.ready;
    });
    await p.screenshot({ path: 'media/social.jpg', quality: 93 });
  } finally {
    await b.close();
  }
})();
