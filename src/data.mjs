export const profile = {
  name: 'Mirzobek Qurbanbayev',
  headline: 'AI Engineer & Full-Stack Developer',
  intro:
    'I’m a second-year Artificial Intelligence student at Al-Khwarizmi University. I build full-stack apps and explore machine learning through practical projects.',
  university: 'Al-Khwarizmi University (AKHU)',
  email: 'mirzobekqurbanbayev5@gmail.com',
  github: 'https://github.com/mirzobek1204',
  linkedin: 'https://www.linkedin.com/in/mirzobek-qurbanbayev-465a60392/',
  telegram: 'https://t.me/miracle_1204',
  site: 'https://mirzobek1204.github.io/Portfolio_website/',
  city: 'Urgench, Uzbekistan',
  availability: [
    'Available for internships',
    'Open to junior roles',
    'Building full-stack apps',
    'Exploring machine learning',
    'AI student at AKHU',
    'Open to collaboration',
    'Building real-world projects',
    'Learning Django & SQL',
  ],
};

export const skills = [
  ['Programming languages', ['Python', 'C++', 'JavaScript']],
  [
    'Frontend and design',
    ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'UI/UX Design'],
  ],
  ['Currently learning', ['Django', 'SQL']],
];

export const projects = [
  {
    id: 'cinema',
    icon: 'play',
    gallery: [
      'Web app · Movie discovery',
      'Web app · Catalog',
      'Player quality controls · Local test capture',
      'Web app · Search results',
    ],
    name: 'CINEMA',
    type: 'Streaming platform',
    status: 'Web + Android',
    groups: ['Featured', 'Full-stack', 'Python', 'Android'],
    stack: [
      'Next.js',
      'FastAPI',
      'React Native',
      'PostgreSQL',
      'TypeScript',
      'HLS.js',
      'SQLite',
      'Playwright',
    ],
    live: 'https://cinema-v4-xi.vercel.app/',
    liveLabel: 'Web app',
    android: {
      version: '1.1.6',
      build: 8,
      bytes: 32916332,
      minVersion: '7.0',
      releases: 'https://github.com/mirzobek1204/CINEMA-Releases/releases',
    },
    role: 'Full-stack and Android development',
    intro:
      'Watch films on the web or Android, save your progress and get an alert when a requested title becomes available.',
    problem:
      'A film can appear in search before it is available to watch. Viewers need a way to follow it without repeating the search.',
    solution:
      'FastAPI checks playback availability separately from catalog search. The web player supports adaptive HLS, quality controls and subtitles. Android adds Google sign-in, movie requests and availability alerts.',
    challenge:
      'The universal APK shrank from 64.04 MiB in 1.1.4 to 31.39 MiB in 1.1.6 across four CPU architectures. Users on 1.1.5 R2 can fetch a 3.42 MiB patch. If patching fails, the updater offers the full APK.',
    scope:
      'The screenshots show the web app. This player demo uses original artwork and a local timer. The Android download comes from GitHub Releases.',
  },
  {
    id: 'pizza',
    icon: 'pizza',
    gallery: ['Storefront · Earlier local capture', 'Categories and captain’s picks · Earlier local capture'],
    name: 'Qaroqchi Pizza',
    type: 'Restaurant ordering platform',
    status: 'Web + Android',
    groups: ['Featured', 'Full-stack', 'Frontend', 'UI/UX', 'Android'],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JavaScript', 'Java', 'Server-Sent Events', 'Google Maps', 'PWA', 'Neon', 'Render', 'SQLite (local)'],
    repo: 'qaroqchi_pizza_menu',
    branch: 'v2.0.3',
    live: 'https://qaroqchi-pizza-x9de.onrender.com/',
    liveLabel: 'Web app',
    codeLabel: 'Source code',
    prioritizeLive: true,
    hideVersion: true,
    android: {
      version: '2.0.3',
      build: 7,
      bytes: 2313597,
      minVersion: '7.0',
      releases: 'https://github.com/mirzobek1204/qaroqchi_pizza_menu/releases',
      apkFile: 'Qaroqchi-Pizza-v2.0.3.apk',
      packageLabel: 'APK',
      installNote: 'Download the signed APK and open it on Android. In-app updates depend on the server release settings. Older installations signed with a different key cannot be upgraded in place.',
    },
    previewNote: 'The web app is deployed on Render and the Android APK is published on GitHub. Some newer features are in a tested release candidate; Maps, profile and delivery options depend on server configuration. Screenshots are from an earlier preview.',
    role: 'Full-stack and Android development',
    intro:
      'An Uzbek-language restaurant ordering platform for Qaroqchi Pizza in Beruniy. The responsive website, Android app and staff dashboard connect customer orders with day-to-day restaurant operations.',
    problem:
      'Customers need a simple checkout and reliable order updates, while staff need one place to manage menu availability, incoming orders, promotions and business hours.',
    solution:
      'A shared Express API uses Neon PostgreSQL for the release environment and SQLite for isolated local tests. Server-sent events update customer tracking and the staff dashboard. The Java Android app bundles the storefront and uses the same backend.',
    features: [
      'Customer ordering: responsive menu, size selection, persistent cart, cash checkout, pickup or delivery, order history and reorder.',
      'Live operations: four-stage order tracking, an active-order indicator, staff sound alerts, and menu and availability controls.',
      'Business tools: promotion scheduling and usage limits, customer reviews, configurable working hours, finance and Excel reporting, and printable QR order receipts.',
      'Release candidate: required customer profile, satellite map and draggable marker, Google Routes distance-based delivery quotes, configurable free-delivery threshold, and receipt formats for 58 mm, 80 mm and A4.',
      'Android: signed APK distribution, in-app update workflow, safe-area and keyboard handling, and shared customer ordering features.',
    ],
    challenge:
      'Order creation must remain consistent across retries and concurrent sessions. Transactional checks protect active-order and promotion limits; reconnect handling and periodic checks recover missed SSE updates. Isolated SQLite and PostgreSQL tests cover ordering and reporting.',
    scope:
      'The production storefront is linked separately from the release candidate source. The portfolio cart below is a local simulation with sample prices and never submits an order.',
  },
  {
    id: 'med',
    icon: 'heart-pulse',
    gallery: [
      'Live doctor search and services',
      'Mobile search · Public prototype',
      'Doctor filters · Sample profiles',
    ],
    name: 'MedUZ',
    type: 'Digital health',
    status: 'Prototype',
    groups: ['Featured', 'Full-stack', 'UI/UX'],
    stack: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Cloudflare Workers',
      'D1',
      'SQLite',
    ],
    live: 'https://meduz-mirzo-health.mirzobek-qur-3398.chatgpt.site/',
    intro:
      'A digital health prototype that brings doctor search, appointments and a shared clinic queue into one place.',
    problem:
      'Patients waiting for an appointment need to know when to return and which room to visit.',
    solution:
      'A clinic desk opens a queue and shares a QR code or link. Patients can join on a phone and follow calls. The prototype also includes a health card, medication reminders and appointment views.',
    challenge:
      'A refresh should not create another ticket. Browser identities and room state keep visits separate, and the desk controls when the queue advances.',
    scope:
      'The prototype’s AI assistant concept uses rules to guide navigation and doctor searches. This is a software prototype with no clinical validation. The demonstration uses fictional tickets.',
  },
  {
    id: 'edu',
    icon: 'graduation-cap',
    gallery: [
      'Local landing page',
      'Student dashboard · Demo account',
      'Learning library · Demo account',
    ],
    name: 'EduSphere',
    type: 'Education',
    status: 'Frontend prototype',
    groups: ['Featured', 'Frontend', 'AI', 'UI/UX'],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'JavaScript',
      'CSS3',
      'LocalStorage',
    ],
    repo: 'EduSphere_uz',
    role: 'Frontend development',
    intro:
      'A study workspace for AKHU students to find peer tutors, check their understanding and track learning goals.',
    problem:
      'A student can know exactly what they want to learn and still struggle to find a study partner with a compatible schedule.',
    solution:
      'SkillSwap compares six factors including complementary skills, language and availability. Students can send requests, schedule sessions, join subject discussions and bookmark resources.',
    challenge:
      'A useful recommendation needs an explanation. The matching service breaks down its weights so students can see why a partner fits. Quizzes and study goals persist in local storage.',
    scope:
      'The pictured JavaScript version simulates tutor responses locally. The repository also includes a React and TypeScript implementation. The quiz and campus event planner here use sample data.',
  },
  {
    id: 'market',
    icon: 'chart-no-axes-column',
    gallery: [
      'Local team dashboard · December sample',
      'Salary comparisons · Local dashboard',
    ],
    name: 'MarketLens',
    type: 'Data science',
    status: 'Team project',
    groups: ['Data science'],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'CSV export'],
    intro:
      'An interactive study of IT vacancies in Uzbekistan, comparing roles, skill requirements and disclosed salaries.',
    problem:
      'Most vacancies in the sample omit pay. A salary comparison without a disclosure count can give students a misleading picture.',
    solution:
      'The team dashboard groups vacancies by role, location and experience. It separates published industry figures, job listings and simulated student profiles, and includes a salary model and CSV export.',
    challenge:
      'Of 373 reviewed postings in the local dataset, 85 list pay and only 71 meet the model’s criteria. The methods view explains title screening, keyword limitations and how salary ranges were handled.',
    scope:
      'Counts are from the December 2026 team dashboard. The original postings were not independently revalidated. Student profiles and the miniature salary chart here are simulated.',
  },
  {
    id: 'money',
    icon: 'wallet',
    gallery: [
      'Public PulPulse sign-in',
      'Local dashboard · Fictional expenses',
      'Local budget and insights · Fictional expenses',
    ],
    name: 'MoneyMap',
    type: 'Personal finance',
    status: 'Web app',
    groups: ['Full-stack', 'Frontend'],
    stack: ['JavaScript', 'Firebase', 'LocalStorage'],
    repo: 'MoneyMap',
    live: 'https://money-map-umber-five.vercel.app/',
    role: 'Web development',
    intro:
      'A multilingual expense tracker, published as PulPulse, with monthly budgets, spending history and category filters.',
    problem:
      'A total alone does little to show which purchases are using up a monthly budget.',
    solution:
      'A dashboard shows budget progress alongside recent purchases. A separate expenses view supports filters and deletion in Uzbek, English and Russian.',
    challenge:
      'Both pages need consistent totals. Shared functions handle expense records, currency formatting and translations, with local storage and an optional Firebase adapter.',
    scope:
      'The public page opens at sign-in. The dashboard screenshots use fictional local data. The preview uses a fictional monthly budget in soʻm and stores nothing.',
  },
  {
    id: 'home',
    icon: 'house',
    gallery: [
      'Design concept · Fictional listings and illustrative photography',
    ],
    name: 'UzHome',
    type: 'Real estate',
    status: 'Concept',
    groups: ['Frontend', 'UI/UX'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    intro:
      'A rental marketplace concept for students looking for a room and families searching for a home.',
    problem:
      'A rental search can mix shared rooms with entire homes, making prices hard to compare.',
    solution:
      'The proposed flow separates student accommodation and family rentals, then narrows listings by location. Profiles, owner messaging and listing moderation are part of the concept.',
    challenge:
      'Rent per room and rent for the whole property need distinct labels. This interactive sketch keeps the price basis next to every result.',
    scope:
      'I designed this sample search from my marketplace brief. The technologies listed here apply to the demo only. All listings and prices are fictional.',
  },
  {
    id: 'bot',
    icon: 'send',
    gallery: ['Telegram simulation · Illustrative messages and sample answers'],
    name: 'Telegram Test Bot',
    type: 'Study tools',
    status: 'Source available',
    groups: ['Python', 'AI'],
    stack: ['Python', 'Flask', 'MongoDB', 'Telegram Bot API'],
    repo: 'My_project-Test_bot',
    role: 'Python development',
    intro:
      'A Telegram study bot that distributes tests, compares submitted answers with a key and offers a separate AI question mode.',
    problem:
      'Checking a batch of multiple-choice answers by hand delays feedback for students.',
    solution:
      'Admins upload tests and answer keys. Students send a response string for a score. A separate handler forwards study questions to the Gemini API.',
    challenge:
      'An answer string and a free-form question arrive in the same chat. Per-user conversation state routes each message to the appropriate handler.',
    scope:
      'Reviewed from source. The bot and external API were not tested live. This sample checks answers locally.',
  },
];
