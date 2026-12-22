// Capture a standalone share card using the same mark, type and wave as the homepage.
const { chromium } = require('playwright');

(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({
      viewport: { width: 1200, height: 630 },
      colorScheme: 'dark',
      reducedMotion: 'reduce',
    });
    await p.goto('http://127.0.0.1:4173/');
    await p.addStyleTag({
      content: `
 header, .availability, .intro, .buttons, .socials, .hi, .toolbar,.labfoot, .block,footer, #contact, .skip{display:none}
 .hero{height:630px;width:1090px;gap:10px;padding:0;grid-template-columns:1fr 520px}
 .bio{width:60%}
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
