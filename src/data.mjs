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
      'Live discovery page',
      'Live movie catalog',
      'Player quality controls · Local test capture',
      'Live search results',
    ],
    name: 'CINEMA',
    type: 'Streaming platform',
    status: 'Release candidate',
    groups: ['Featured', 'Full-stack', 'Python'],
    stack: [
      'Next.js',
      'FastAPI',
      'PostgreSQL',
      'TypeScript',
      'HLS.js',
      'SQLite',
      'Playwright',
    ],
    live: 'https://cinema-v4-xi.vercel.app/',
    role: 'Full-stack development',
    intro:
      'A movie discovery and streaming platform with a custom player, multilingual subtitles and saved playback progress.',
    problem:
      'Finding a film and watching it are separate problems. A search result can have rich metadata without a playable source.',
    solution:
      'The Next.js interface searches TMDB through FastAPI. A separate playback layer checks source availability. Accounts keep library items and viewing progress in server storage.',
    challenge:
      'Switching quality or subtitles should preserve the viewing position. The player exposes adaptive HLS controls and caption preferences, with tests covering the player and backend services.',
    scope:
      'The local 6.2 release candidate includes PostgreSQL and SQLite support. The public build may differ. Playback depends on available sources. This simulated player uses original artwork and a local clock and synthesized sound.',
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
    id: 'pizza',
    icon: 'pizza',
    gallery: ['Live landing page', 'Menu and ordering options'],
    name: 'Qaroqchi Pizza',
    type: 'Food ordering',
    status: 'Interactive demo',
    groups: ['Frontend', 'UI/UX'],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    repo: 'qaroqchi_pizza_menu',
    live: 'https://mirzobek1204.github.io/qaroqchi_pizza_menu/',
    role: 'Frontend development',
    intro:
      'A mobile ordering flow with a searchable menu, pizza sizes, saved favorites and a cart that updates as you order.',
    problem:
      'Customers need to see what a size change costs before moving to delivery details.',
    solution:
      'The menu filters products by category, opens a size picker and keeps the cart in local storage. A delivery form completes the demo checkout.',
    challenge:
      'Two sizes of the same pizza have different prices. Each cart line tracks the selected option and quantity so editing one line keeps the total accurate.',
    scope:
      'The public menu simulates submission. The cart here uses a separate sample size and price list in Uzbek soʻm. No order is placed.',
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
