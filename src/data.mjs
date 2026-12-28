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
    gallery: ['V2 storefront · Local preview', 'V2 categories and captain’s picks · Local preview'],
    name: 'Qaroqchi Pizza',
    type: 'Food ordering',
    status: 'V2 preview',
    groups: ['Featured', 'Full-stack', 'Frontend', 'UI/UX'],
    stack: ['Node.js', 'Express', 'SQLite', 'JavaScript', 'Server-Sent Events', 'PWA'],
    repo: 'qaroqchi_pizza_menu',
    branch: 'release/qaroqchi-pizza-v2',
    live: 'https://mirzobek1204.github.io/qaroqchi_pizza_menu/',
    liveLabel: 'V1 menu',
    codeLabel: 'V2 code',
    highlight: '32 menu items · Real-time order alerts',
    previewNote: 'V2 runs locally. The public menu shows the earlier V1 demo.',
    role: 'Full-stack development',
    intro:
      'Customers browse 32 menu items and track their orders. Staff manage the menu and get new order alerts in a live dashboard.',
    problem:
      'A restaurant needs to update prices and availability throughout the day while making sure staff notice each incoming order.',
    solution:
      'The storefront and admin dashboard share an Express API and a SQLite database. The mobile menu includes personalized picks and shows an offline message when the connection drops. Customers can pick a size, apply a promo code and choose delivery or pickup. Staff can pause a dish and update order status.',
    challenge:
      'Server-sent events deliver new orders to the dashboard. A periodic check catches missed updates after a disconnect. Open tabs coordinate so staff hear a single alert on the same browser profile.',
    scope:
      'V2 is available for local review on the release branch. The public V1 menu simulates checkout. This cart demo uses the four sizes of Qaroqchi Mix Pizza and sends no orders.',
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
