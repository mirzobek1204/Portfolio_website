import { playground } from './playground.mjs';
import { notes } from '../src/notes.mjs';
import { readFileSync, writeFileSync, cpSync, mkdirSync } from 'node:fs';
import { profile as p, projects, skills } from '../src/data.mjs';
import { demos } from '../src/previews.mjs';

const icons = JSON.parse(readFileSync('src/icons.json'));
icons.github =
  '<path d="M9 22v-3.3c-3.9 1.2-4-1.8-5.6-2.3M15 22v-4.1c0-1-.2-1.5-.7-2 3.5-.4 6.8-1.7 6.8-7a5 5 0 0 0-1.4-3.5c.3-.9.3-2.8-.1-3.9-1.7-.1-3.7 1.2-4.2 1.5a14 14 0 0 0-6.8 0c-.5-.3-2.5-1.6-4.2-1.5-.4 1.1-.4 3-.1 3.9A5 5 0 0 0 3 9c0 5.2 3.2 6.5 6.7 6.9-.6.6-.7 1.5-.7 2.7"/>';
icons.linkedin =
  '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7M7 7h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" stroke-width="2.3"/>';
const icon = (name) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><use href="#i-${name}"/></svg>`;
const sprite = Object.entries(icons)
  .map(
    ([name, path]) =>
      `<symbol id="i-${name}" viewBox="0 0 24 24">${path}</symbol>`,
  )
  .join('');
const preview = demos(icon);
const ext = (url, title) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}${icon('arrow-up-right')}</a>`;
const mark = readFileSync('media/mark.svg', 'utf8').match(/<path[^>]+>/)[0];
const brand = `<a class="brand" href="#home" aria-label="${p.name}, home"><svg viewBox="0 0 40 32" aria-hidden="true">${mark}</svg><span>Mirzobek<b>.</b></span></a>`;
const socials = `<div class="socials">${[
  ['github', 'GitHub', p.github],
  ['linkedin', 'LinkedIn', p.linkedin],
  ['send', 'Telegram', p.telegram],
  ['mail', 'Email', 'mailto:' + p.email],
]
  .map(
    ([i, label, url]) =>
      `<a href="${url}" aria-label="${label}" title="${label}">${icon(i)}</a>`,
  )
  .join('')}</div>`;
const heading = (n, tag, text) =>
  `<div class="heading"><div class="eyebrow">${n} / ${tag}</div><h2>${text}<span>.</span></h2></div>`;
function tech(t) {
  return (
    {
      'C++': 'cplusplus',
      'Next.js': 'nextdotjs',
      'Tailwind CSS': 'tailwindcss',
      CSS3: 'css',
      'UI/UX Design': 'pen-tool',
      SQL: 'database',
      Playwright: 'check',
    }[t] || t.toLowerCase()
  );
}
const download = `<a class="button" href="resume/Mirzobek-Qurbanbayev.pdf" download>${icon('download')}Download Resume</a>`;
const nav = [
  'Home',
  'Playground',
  'Projects',
  'About',
  'Skills',
  'Education',
  'Resume',
];
const tags = (stack) =>
  `<ul class="tags">${stack.map((s) => `<li>${s}</li>`).join('')}</ul>`;
function card(project) {
  const {
    id,
    name,
    status,
    groups,
    stack,
    repo,
    live,
    liveLabel,
    branch,
    highlight,
    previewNote,
    codeLabel,
    android,
    role,
    problem,
    solution,
    challenge,
    scope,
    gallery,
    intro,
    features,
    prioritizeLive,
    hideVersion,
  } = project;
  const source = repo && p.github + '/' + repo + (branch ? '/tree/' + branch : '');
  const release = android && android.releases + '/tag/v' + android.version;
  const apk = android && android.releases + '/download/v' + android.version + '/' + (android.apkFile || 'CINEMA.apk');
  const apkLink = apk && `<a class="apk" href="${apk}" aria-label="Download APK for ${name} on Android">${icon('download')}Download APK</a>`;
  const sourceLink = source && ext(source, codeLabel || 'Code');
  const liveLink = live && ext(live, liveLabel || 'Live demo');
  const readLink = `<button class="read" aria-haspopup="dialog" data-case="${id}">Case study ${icon('arrow-right')}</button>`;
  const orderedLinks = prioritizeLive ? [liveLink, apkLink, sourceLink] : [apkLink, sourceLink, liveLink];
  const links = orderedLinks.filter(Boolean).join('');
  const cardActions = prioritizeLive
    ? [liveLink, apkLink, readLink, sourceLink].filter(Boolean).join('')
    : readLink + links;
  const releaseInfo = android ? `<section class="release" aria-label="Android release">
    <h3>${hideVersion ? 'Android app' : `${name} ${android.version} · Build ${android.build}`}</h3>
    <p>Android ${android.minVersion}+ · ${(android.bytes / 1048576).toFixed(2)} MiB · ${android.packageLabel || 'Universal APK'}</p>
    <p>${android.installNote || 'Open CINEMA.apk to install the app. For updates, open About CINEMA. The updater can resume interrupted downloads.'}</p>
    ${ext(release, 'Release notes and SHA-256')}
  </section>` : '';
  const update = hideVersion ? highlight : android
    ? `Android v${android.version} · ${(android.bytes / 1048576).toFixed(2)} MiB`
    : highlight;
  const cover = id === 'money' ? 'money2' : id;
  const concept = ['home', 'bot'].includes(id);
  const sections = [
    [
      'Overview',
      `<p>${intro}</p>${releaseInfo}${previewNote ? `<p class="preview-note">${previewNote}</p>` : ''}${[
        ['Objective', notes[id][0]],
        ['Problem', problem],
        ['Solution', solution],
      ]
        .map(([h, t]) => `<h3>${h}</h3><p>${t}</p>`)
        .join('')}${features?.length ? `<h3>Key features</h3><ul>${features.map((feature) => `<li>${feature}</li>`).join('')}</ul>` : ''}`,
    ],
    [
      concept ? 'Preview' : 'Screenshots',
      gallery
        .map(
          (caption, i) =>
            `<figure><figcaption>${caption}</figcaption><a href="media/${id}${i ? i + 1 : ''}-1440.webp" target="_blank" rel="noopener" aria-label="Enlarge ${caption}"><img decoding="async" loading="lazy" srcset="media/${id}${i ? i + 1 : ''}-480.webp 480w, media/${id}${i ? i + 1 : ''}-720.webp 720w" sizes="(max-width: 520px) 90vw, 720px" src="media/${id}${i ? i + 1 : ''}-1440.webp" alt="${name} · ${caption}"></a></figure>`,
        )
        .join(''),
    ],
    [
      'Try demo',
      `<div class="stage ${id}"><span class="demo-label">${id === 'home' ? 'Concept demo' : 'Simulation'}</span><div class="app" role="group" aria-label="${name} interactive simulation">${preview[id]}</div></div><p>${scope}</p>`,
    ],
    [
      'Technology',
      `${tags(stack)}<h3>Architecture and features</h3><p>${solution}</p><h3>Technical challenge</h3><p>${challenge}</p><h3>Takeaway</h3><p>${notes[id][1]}</p><h3>Scope and status</h3><p>${scope}</p>`,
    ],
  ];
  return `<article data-groups="${groups.join('|')}" id="project-${id}" aria-labelledby="title-${id}">
  <button class="cover" data-case="${id}" aria-haspopup="dialog" aria-label="Explore ${name}">
    <img decoding="async" loading="lazy" src="media/${cover}-1440.webp" srcset="media/${cover}-480.webp 480w, media/${cover}-720.webp 720w, media/${cover}-1440.webp ${id === 'cinema' || id === 'med' || id === 'pizza' ? 1360 : concept ? 1200 : 1280}w" sizes="(max-width:700px) 90vw, (max-width:1440px) 44vw, 580px" alt="${gallery[id === 'money' ? 1 : 0]}">
    ${id === 'money' ? '<img decoding="async" loading="lazy" src="media/money3-1440.webp" srcset="media/money3-480.webp 480w, media/money3-720.webp 720w, media/money3-1440.webp 1280w" sizes="(max-width:700px) 80vw, 40vw" alt="Budget and insights with sample expenses">' : ''}
  </button>
  <div class="summary"><h3 id="title-${id}">${name}</h3><span>${id === 'bot' ? 'Simulation' : id === 'money' ? 'Sample data' : status}</span></div>
  <p class="tech">${id === 'home' ? 'Demo · ' : ''}${stack.slice(0, 3).join(' · ')}</p>
  ${update ? `<p class="project-update">${update}</p>` : ''}
  <div class="actions">${cardActions}</div>
  <dialog id="case-${id}" aria-labelledby="case-title-${id}"><div class="dialog-top"><small>Project case study</small><form method="dialog"><button class="circle" aria-label="Close case study" autofocus>${icon('x')}</button></form></div>
  <div class="story"><h2 id="case-title-${id}">${name}</h2><p>${status}${role ? ' · ' + role : ''}</p>
  ${links ? `<div class="actions">${links}</div>` : ''}
  <div class="switches" role="group" aria-label="Case study views">${sections.map(([title], i) => `<button aria-pressed="${!i}">${title}</button>`).join('')}</div>
  ${sections.map(([, body], i) => `<div class="chapter" ${i ? 'hidden' : ''}>${body}</div>`).join('')}</div></dialog></article>`;
}
function toolkit() {
  return `<div class="toolkit"><div><h3>Core skills</h3>${skills.map(([title, items]) => `<h4>${title}</h4><ul>${items.map((t) => `<li>${icon(tech(t))}${t}</li>`).join('')}</ul>`).join('')}<h4>Development tools</h4><ul><li>${icon('git')}Git</li><li>${icon('github')}GitHub</li><li>${icon('check')}Playwright</li></ul></div>
 <div class="tools"><h3>Tools by project</h3>${projects.map(({ name, id, stack, icon: mark }) => `<button data-case="${id}" aria-haspopup="dialog">${['home', 'bot'].includes(id) ? icon(mark) : '<img src="media/' + id + '-mark.webp" width="26" height="26" alt="">'}<span>${name}<small>${id === 'home' ? 'Demo · ' : ''}${stack.join(' · ')}</small></span>${icon('arrow-up-right')}</button>`).join('')}</div></div>`;
}
const title = p.name + ' — ' + p.headline;
const description =
  'Portfolio of ' +
  p.name +
  ', an AI student at Al-Khwarizmi University building Python applications, full-stack web products and interactive data tools.';
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: p.name,
  url: p.site,
  email: p.email,
  jobTitle: p.headline,
  sameAs: [p.github, p.linkedin, p.telegram],
  affiliation: { '@type': 'CollegeOrUniversity', name: p.university },
};
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta name="generator" content="Portfolio 3.1">
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${description}">
<link rel="canonical" href="${p.site}"><meta name="theme-color" content="#08090b">
<meta property="og:type" content="website"><meta property="og:url" content="${p.site}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:image" content="${p.site}media/social.jpg"><meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="media/mark.svg"><link rel="preload" href="media/inter.woff2" as="font" type="font/woff2" crossorigin>
<script>let theme=matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';try{theme=localStorage.getItem('theme')||theme}catch{}document.documentElement.dataset.theme=theme</script>
<link rel="stylesheet" href="style.css?v=3.1.2"><link rel="stylesheet" href="demos.css?v=3.1.1"><link rel="modulepreload" href="src/wave.mjs?v=3.1.1">
<link rel="modulepreload" href="src/lab.mjs?v=3.1.1">
<script type="module" src="src/app.mjs?v=3.1.1"></script>
<noscript><style>.filters,.search,#menu,.theme,.read,.cover,#playground,.tools,#rotate,.email button{display:none}.app{pointer-events:none}.availability i:after,.availability i:before,.pulse{animation:none} @media(max-width:960px){header{position:static}.bar{flex-wrap:wrap;height:auto}nav{display:flex;position:static;flex-wrap:wrap;order:4;width:100%;gap:0;padding:0}nav a{padding:0 9px}nav a svg{display:none}}</style></noscript>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head><body>
<a class="skip" href="#main">Skip to content</a>
<svg aria-hidden="true" style="position:absolute;width:0;height:0">${sprite}</svg>
<header><div class="wrap bar">
 ${brand}
 <nav id="nav" aria-label="Primary">${nav.map((n, i) => `<a href="#${n.toLowerCase()}">${icon(['house', 'terminal', 'folder', 'user', 'braces', 'graduation-cap', 'file-text'][i])}${n}</a>`).join('')}<button class="search narrow">${icon('search')} Commands</button></nav>
 <div class="utilities"><button class="search shortcut" aria-label="Search commands, Ctrl K" aria-keyshortcuts="Control+k Meta+k">${icon('search')}<kbd>Ctrl K</kbd></button><button class="theme" aria-label="Switch theme">${icon('sun')}${icon('moon')}</button><a href="#contact" class="button">Contact ${icon('arrow-up-right')}</a>
 <button id="menu" class="narrow" aria-label="Navigation menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button></div>
</div></header>
<main id="main" tabindex="-1">
<section id="home" aria-label="Introduction"><div class="wrap hero">
 <div class="bio"><div class="availability"><i></i><span data-messages='${JSON.stringify(p.availability)}'>${p.availability[0]}</span><button id="rotate" aria-label="Pause status">${icon('pause')}${icon('play')}</button></div>
 <div class="hi">Hi, I’m</div>
 <h1>${p.name.split(' ').join(' <br>')}<span>.</span></h1>
 <p class="role"><span>AI Engineer</span> &amp; Full-Stack Developer</p><p class="intro">${p.intro.replace('Al-Khwarizmi', 'Al&#8209;Khwarizmi')}</p>
 <div class="buttons"><a class="button primary" href="#projects">Explore Projects ${icon('arrow-down')}</a>${download.replace('Download Resume', 'Download CV')}</div>
 ${socials}</div>
</div><canvas id="wave" aria-hidden="true"></canvas></section>
<section class="wrap block" id="playground">${heading('01', 'Playground', 'Try it yourself')}${playground(icon)}</section>
<section class="wrap block" id="projects">${heading('02', 'Portfolio', 'Selected projects')}
<div class="filters" role="group" aria-label="Filter projects">${['All', ...new Set(projects.flatMap((x) => x.groups))].map((g, i) => `<button aria-pressed="${!i}">${g}</button>`).join('')}</div>
<div id="result" role="status" class="sr"></div><div class="grid">${projects.map(card).join('\n')}</div>
<div class="activity"><div><h3>${icon('github')} On GitHub</h3>${ext(p.github + '?tab=repositories', 'Public repositories')}</div>
<div>${[
  ['edu', 'JavaScript', 'Dec 2026'],
  ['pizza', 'JavaScript', 'Dec 2026'],
  ['money', 'JavaScript', 'May 2026'],
  ['bot', 'Python', 'Apr 2026'],
]
  .map(
    ([id, lang, date]) => {
      const { repo, branch } = projects.find((x) => x.id === id);
      const path = branch ? repo + '/tree/' + branch : repo;
      return `<a href="${p.github}/${path}">${repo}<span>${lang}</span><time>${date}</time>${icon('arrow-up-right')}</a>`;
    },
  )
  .join(
    '',
  )}<small>Reviewed source refs · December 2026</small></div></div>
</section>
<section class="wrap block split" id="about"><div>${heading('03', 'Profile', 'About me')}<div class="location">${icon('map-pin')} ${p.city}</div></div>
<div><p class="lead">I’m a second-year Artificial Intelligence student at ${p.university} with two years of hands-on programming experience.</p>
<p>My projects often start with a question. How can I find a study partner between classes? How do I know when it’s my turn at a clinic? Those questions led me to peer matching in EduSphere and digital queues in MedUZ.</p>
<p>I like taking a feature from a UI/UX sketch through the Python API to the tests that catch the edge cases.</p>
<dl><div><dt>Building</dt><dd>Full-stack apps and interactive interfaces</dd></div><div><dt>Learning</dt><dd>Django and SQL</dd></div><div><dt>Looking for</dt><dd>Internships and junior roles in AI, machine learning or software engineering</dd></div></dl></div></section>
<section class="wrap block" id="skills">${heading('04', 'Toolkit', 'Skills & tools')}
${toolkit()}</section>
<section class="wrap block split" id="education">${heading('05', 'Academic background', 'Education')}<div class="academic"><div class="eyebrow">${icon('graduation-cap')} Artificial Intelligence · Year 2</div><h3>${p.university}</h3><p>Urgench, Uzbekistan</p><p>AKHU teaches its technology and engineering programs in English. Alongside my AI coursework, the university offers opportunities to explore startup development and attend GDG Urgench events.</p>
<h4>Coursework</h4>${tags(['Algorithms and Data Structures', 'Data Science', 'Digital Logic Design', 'Physics II', 'Programming'])}<p>I’ve completed both the IELTS and SAT examinations.</p>
<div class="actions">${ext('https://akhu.uz/', 'University website')}${ext('https://akhu.uz/about', 'About AKHU')}</div></div></section>
<section class="wrap block split" id="resume"><div>${heading('06', 'Download', 'Resume')}<p>My technical skills, education and selected projects on one A4 page.</p><div class="buttons">${download}<a href="resume/Mirzobek-Qurbanbayev.docx" download>DOCX ${icon('download')}</a></div></div><a class="paper" href="resume/"><img src="media/resume.webp" width="595" height="842" alt="Preview of Mirzobek’s one-page resume" loading="lazy"><span class="button">Open print version ${icon('arrow-up-right')}</span></a></section>
<section id="contact"><div class="wrap block"><div class="eyebrow">07 / Contact</div><h2>Let’s build something<br>together<span>.</span></h2>
<p>I’m open to internships, junior developer roles and collaborations.</p>
<div class="email"><a href="mailto:${p.email}">${p.email}</a><button class="circle" aria-label="Copy email address">${icon('copy')}${icon('check')}</button><span role="status"></span></div>
<div class="buttons">${socials}${download}</div></div></section>
</main>
<footer class="wrap">${brand}<span>© ${new Date().getFullYear()} ${p.name}</span><span class="time">Urgench <time></time></span><a href="#projects">Projects</a>${socials}<a href="#home">Back to top ${icon('arrow-up')}</a></footer>
<dialog id="palette" aria-label="Command palette"><div class="query">${icon('search')}<input type="search" role="combobox" aria-controls="commands" aria-expanded="true" aria-autocomplete="list" aria-label="Search commands" placeholder="Search commands or projects…" autofocus><form method="dialog"><button aria-label="Close commands">${icon('x')}</button></form></div><div id="commands" role="listbox" aria-label="Commands"></div><p role="status"></p></dialog>
</body></html>`;

writeFileSync('index.html', html.replace(/[ \t]+$/gm, '') + '\n');
mkdirSync('dist/src', { recursive: true });
for (const file of [
  'index.html',
  'style.css',
  'src/app.mjs',
  'src/network.mjs',
  'src/algorithms.mjs',
  'src/wave.mjs',
  'src/lab.mjs',
  'src/demos.mjs',
  'demos.css',
  'src/previews.mjs',
  'resume',
  'media',
])
  cpSync(file, 'dist/' + file, { recursive: true });
console.log('Built ' + projects.length + ' projects in dist/');
