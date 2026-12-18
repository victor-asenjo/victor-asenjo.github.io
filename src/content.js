// All copy and data for the portfolio lives here. Facts come from each project's README / pubspec.
// Visible copy avoids em dashes on purpose; use a hyphen or restructure.

export const links = {
  github: "https://github.com/victor-asenjo",
  linkedin: "https://www.linkedin.com/in/victorasenjo/",
  email: "victorasenj@gmail.com",
  appsHub: "https://elpages.web.app",
  playStoreDev: "https://play.google.com/store/apps/dev?id=7628959347884936338",
  cv: "VictorAsenjoCarvajalCV.pdf",
};

const play = (id) => `https://play.google.com/store/apps/details?id=${id}`;
const img = (slug, file) => `${import.meta.env.BASE_URL}apps/${slug}/${file}`;

// kind: "game" | "tool"
export const apps = [
  {
    slug: "impostor",
    name: "Impostor",
    kind: "game",
    ads: true,
    tagline: "Social deduction for one phone and a group of friends.",
    description:
      "Everyone gets a secret word except the impostor, who has to bluff. Three modes, four difficulties, and custom word packs you can share on WhatsApp with a short code.",
    facts: ["Almost 3,000 words in 24 categories", "Classic, Mysterious and Chaos modes", "No accounts needed, plays on a single phone"],
    stack: ["Flutter", "Dart", "Firebase"],
    play: play("com.elpages.impostor"),
    icon: img("impostor", "icon.webp"),
    shots: [1, 2, 3, 4].map((n) => img("impostor", `shot-${n}.webp`)),
    fan: true,
    featured: true,
  },
  {
    slug: "skein",
    name: "Skein",
    kind: "tool",
    ads: true,
    tagline: "A second brain you chat with, backed by serverless kanban boards.",
    description:
      "Tell it a task, an idea, an update or a question. A private on-device assistant checks every project, then files, updates, completes or answers, with an undo for each change. Statements become notes, \u201cit works now\u201d closes the task it was about, and reminders arrive even with the app closed. Tell it where things go (\u201canything about apps goes in Apps\u201d) or that a topic is notes only and it follows the rule; when it can't tell a task from a note, it asks instead of guessing. It remembers the people, places and facts you mention, so a short \u201cI paid the landlord\u201d is enough, and shows that memory as a graph you can prune. Each project is a kanban board; sharing is peer to peer and end-to-end encrypted, so there is no account and no server that stores your data.",
    facts: ["On-device AI with a validated, rule-first harness", "Local notes, memory graph and reminders", "Peer to peer, end-to-end encrypted"],
    stack: ["Flutter", "Dart", "AI", "Encryption", "Firebase"],
    play: play("com.elpages.skein"),
    icon: img("skein", "icon.webp"),
    feature: img("skein", "feature.webp"),
    shots: [1, 2, 3, 4].map((n) => img("skein", `shot-${n}.webp`)),
    featured: true,
  },
  {
    slug: "glutiscan",
    name: "Glutiscan",
    kind: "tool",
    ads: true,
    tagline: "Is it gluten free? Scan any barcode or label and know, with the reasons.",
    description:
      "A gluten-free scanner for coeliacs. It reads the pack like an expert (the gluten-free claim, allergens, traces and every ingredient) and gives a clear verdict with every reason marked, strict by default. Labels are read on the phone in Latin, Japanese, Chinese, Korean, Cyrillic, Greek, Arabic, Hebrew, Thai and more, even offline. A private on-device assistant answers questions, changes settings and finds accredited places nearby by voice, and never rates anything safer than the facts allow. There is no account: history, lists and chats stay on the phone.",
    facts: ["Label reading in 11 writing systems, offline", "On-device AI assistant with a deterministic safety floor", "Accredited places map, travel guide and a visual explainer"],
    stack: ["Flutter", "Dart", "AI", "OCR", "Cloudflare"],
    play: play("com.elpages.glutiscan"),
    site: "https://glutiscan.elpagesweb.com",
    icon: img("glutiscan", "icon.webp"),
    feature: img("glutiscan", "feature.webp"),
    shots: [1, 2, 3, 4].map((n) => img("glutiscan", `shot-${n}.webp`)),
  },
  {
    slug: "sushin",
    name: "Sushin",
    kind: "tool",
    ads: true,
    tagline: "The sushi counter for the whole table.",
    description:
      "One tap per piece. Twenty sushi characters evolve as you eat, and every meal ends with statistics and a story-ready image to share.",
    facts: ["Works offline, no account", "7 languages", "Collection and per-meal statistics"],
    stack: ["Flutter", "Dart", "Firebase"],
    play: play("com.elpages.sushin"),
    site: "https://sushin-elpages.web.app",
    icon: img("sushin", "icon.webp"),
    feature: img("sushin", "feature.webp"),
    shots: [1, 2, 3, 4].map((n) => img("sushin", `shot-${n}.webp`)),
  },
  {
    slug: "altitude",
    name: "Altitude",
    kind: "game",
    ads: true,
    tagline: "A cartoon climb past real landmarks to the Sun, or down to the Earth's core.",
    description:
      "A cartoon adventure at the real scale of our world. Swipe up past the Sagrada Família, Everest and the Space Station all the way to the Sun, or swipe down through the catacombs, the Kola borehole and the mantle to the core. Every landmark comes with a fun fact, and the right suit is the only way through the death zone, space, the Sun's heat and molten rock.",
    facts: ["37 real landmarks, from 0 m to 149.6 million km", "13 worlds and five suits to survive them", "Characters and props rendered in Blender, scenery painted in code", "Offline, no account, 6 languages"],
    stack: ["Flutter", "Dart", "Blender", "Python"],
    play: play("com.elpages.altitude"),
    icon: img("altitude", "icon.webp"),
    feature: img("altitude", "feature.webp"),
    shots: [1, 2, 3, 4].map((n) => img("altitude", `shot-${n}.webp`)),
  },
  {
    slug: "vela",
    name: "Vela",
    kind: "game",
    ads: true,
    tagline: "Read a frozen candlestick chart and call the next move before the clock runs out.",
    description:
      "A chart-reading game on a simulated market. Each chart freezes at a moment of decision: call Up, Down or Skip, then twelve candles drop and the setup is marked on the chart. Practice with a demo account in virtual money, a daily challenge with the same ten charts for every player, scored by the server and ranked among friends, countries and the world, one-chart challenges sent by link, and 42 lessons in five units, each with an example that worked and one that failed. Every hit rate is measured in the game's own simulator and labelled as such.",
    facts: [
      "Market simulator in TypeScript (regime changes, GARCH volatility, fat tails) that plants 42 chart patterns and checks each one",
      "Server-authoritative daily challenge on Cloudflare Workers and D1: no future candle reaches a phone before its call",
      "iOS look and feel in Flutter on Android, 12 languages with Arabic right to left",
      "A website with every lesson and charts you can freeze and reveal, rendered by the same simulator",
    ],
    stack: ["Flutter", "Dart", "TypeScript", "Cloudflare Workers", "SQL"],
    play: play("com.elpages.vela"),
    site: "https://vela.elpagesweb.com",
    icon: img("vela", "icon.webp"),
    feature: img("vela", "feature.webp"),
    shots: [1, 2, 3, 4, 5].map((n) => img("vela", `shot-${n}.webp`)),
  },
  {
    slug: "lunar-dustup",
    name: "Lunar Dustup",
    kind: "game",
    ads: true,
    tagline: "Sweep, drive and climb the whole Moon: 288 seamless sectors, over both poles.",
    description:
      "A stylized 3D first-person cleaning game on a seamless Moon: 288 streamed sectors in 7 real regions, all the way round and over both poles with no loading screen. Grow your base module by module (a solar farm, crew quarters, a workshop, a refinery, a hangar and a deep-space dish rise round the station) and build anywhere: flags in your own design, radio masts, floodlights, crew habs and drop pads. Take a moon bike, a crew van, a sweeper rover or a cargo hauler out of the motor pool, climb real lunar mountains, fly off their tops in low gravity and land backflips, leaving tyre tracks and boot prints that a brush sweeps away. It plays like a lunar mission: a supply lander touches down with a crate, Mission Control talks on the radio and its stations hold the workbench, the motor pool and base operations. Sweep with six brushes from a toothbrush to an extra-wide broom, then a push sweeper, a ride-on sweeper and a mega vacuum, each with its own upgrades, pipe dust collectors with tiny crawlers into a solar-powered network, hire a crew that mows the ground in rows (each teammate upgraded on their own, and asleep after a shift), mine helium-3 and ice, launch dust rockets and track it all on a hexagon 3D globe. Clean all 288 hexagons and a beam from the Moon ends the Earth in a real-time cinematic. Online co-op opens your own Moon to up to 15 friends: they wake up at your base's crew bunks, share its coins and vehicles, buy their own tools and leave them in a pool for the next guests, while your save keeps it all. In 12 languages, Arabic included.",
    facts: ["3D first person in three.js inside Flutter, with spring-suspended vehicles, lunar-gravity jumps and flips", "Four quality tiers picked by a GPU test: frame cost cut up to 25x for weak phones", "Open world of 288 streamed sectors with climbable mountains and seamless pole crossings", "A base that grows on reserved sites, a build system with your own flag, A* crew path finding and co-op for 16 in the host's own world, with host-authoritative saves", "12 languages, Arabic laid out right to left"],
    stack: ["Flutter", "three.js", "WebGL", "Firebase Realtime Database"],
    play: play("com.elpages.lunar_dustup"),
    site: "https://lunar-dustup-elpages.web.app",
    icon: img("lunar-dustup", "icon.webp"),
    feature: img("lunar-dustup", "feature.webp"),
    shots: [1, 2, 3, 4, 5, 6].map((n) => img("lunar-dustup", `shot-${n}.webp`)),
  },
  {
    slug: "ball-roundup",
    name: "Ball Roundup",
    kind: "game",
    ads: true,
    tagline: "Pick up every golf ball in the yard, upgrade your tools and clear the range.",
    description:
      "A relaxing 3D first-person collect-and-upgrade game on a sunny driving range. Start with bare hands, fill your sack, burst the balls into baskets and work up through a sweeper, roller and gang picker to a golf cart that clears whole fairways. A journal of objectives, a yard map and rare balls keep the range interesting.",
    facts: ["3D first person, rendered with three.js inside the Flutter app", "Thousands of balls over six yard slices, five tools and caddies", "Offline, 3 languages, no account"],
    stack: ["Flutter", "three.js", "WebGL", "Procedural art"],
    play: play("com.elpages.ball_roundup"),
    site: "https://ball-roundup-elpages.web.app",
    icon: img("ball-roundup", "icon.webp"),
    feature: img("ball-roundup", "feature.webp"),
    shots: [1, 2, 3, 4, 5].map((n) => img("ball-roundup", `shot-${n}.webp`)),
  },
  {
    slug: "alertas",
    name: "Alertas VPO",
    kind: "tool",
    ads: true,
    tagline: "A push notification when a new protected-housing call anywhere in Spain matches you.",
    description:
      "Watches the protected-housing registries, official bulletins and public housing companies of all 19 Spanish regions through its own hourly aggregator, and tells you the moment a new call matches your filters. Built for people for whom a missed notice can mean a missed home.",
    facts: ["Own aggregator of 14 official sources, with coverage shown per region", "One free region; more with opt-in rewarded ads", "Accent-insensitive whole-word matching"],
    stack: ["Flutter", "Dart", "Python", "Cloudflare Workers", "WorkManager"],
    play: play("com.elpages.alertas_vpo"),
    icon: img("alertas", "icon.webp"),
    shots: [1, 2, 3, 4].map((n) => img("alertas", `shot-${n}.webp`)),
    fan: true,
    fanBg: "linear-gradient(160deg, #0b2f6b, #2f7fe8)",
  },
  {
    slug: "rarito",
    name: "El Rarito",
    kind: "game",
    ads: false,
    tagline: "A party game to prove who is the weirdest.",
    description: "Pass the phone around and find out which of your friends is the real rarito.",
    facts: ["Made for groups", "Single device"],
    stack: ["Flutter", "Dart"],
    play: play("com.elpages.rarito.el_rarito"),
    icon: img("rarito", "icon.webp"),
    shots: [1, 2, 3, 4].map((n) => img("rarito", `shot-${n}.webp`)),
    fan: true,
    fanBg: "linear-gradient(160deg, #3b3204, #b88a00)",
  },
  {
    slug: "lamp",
    name: "LAMP",
    kind: "game",
    ads: false,
    tagline: "Lights out, everybody taps, the closest finger wins.",
    description:
      "A quick way to decide who goes first, pays or drinks. Turn the lamp off, everyone puts a finger on the screen, turn it on again and the finger closest to the #ELPAGES signature wins.",
    facts: ["Fully offline, no ads, no accounts", "Real rope physics", "Nothing is stored: touches are discarded after each round"],
    stack: ["Flutter", "Dart"],
    play: play("com.elPages.lamp.lamp"),
    site: "https://lamp-elpages.web.app",
    icon: img("lamp", "icon.webp"),
    feature: img("lamp", "feature.webp"),
    shots: [1, 2, 3, 4].map((n) => img("lamp", `shot-${n}.webp`)),
  },
];

// Ad-funded web tools (static sites, shared Python kit). Images are cropped product shots of each site's data views.
const web = (slug) => `${import.meta.env.BASE_URL}web/${slug}.webp`;
export const websites = [
  {
    slug: "mapa-vpo",
    name: "Mapa VPO",
    url: "https://vpo.elpagesweb.com",
    tagline: "Protected housing in Spain, region by region: how many homes are started and finished since 1991, what they are appraised at, where they sell and where to apply.",
    facts: ["Ministry of Housing bulletin and INE API, refreshed by one script", "Hand-built SVG map with a year slider, 19 region pages, a price calculator", "Municipality search, CSV downloads and Dataset structured data", "Funnels Catalan users to Alertas VPO"],
    stack: ["JavaScript", "Data visualization", "Open data", "Python", "SEO"],
    image: web("mapa-vpo"),
  },
  {
    slug: "casa-en-cifras",
    name: "Casa en Cifras",
    url: "https://casa.elpagesweb.com",
    tagline: "Mortgage, purchase taxes and what homes really cost: price per square metre in all 52 provinces, the INE price index and the mortgages signed.",
    facts: ["Province price map from official appraisals", "Tax map that recolours as the price changes", "Animated amortization chart", "Regional tax scales, tested engine"],
    stack: ["JavaScript", "Data visualization", "Open data", "GSAP", "Python", "SEO"],
    image: web("casa-en-cifras"),
  },
  {
    slug: "nomina-clara",
    name: "Nómina Clara",
    url: "https://nomina.elpagesweb.com",
    tagline: "Spanish net salary and severance calculators on the tax agency's 2026 algorithm, and where your salary stands against the INE's percentiles in every region.",
    facts: ["Every step of the calculation shown", "Tested on the official example", "Effective tax curve drawn by the same engine", "Salary map and percentile ladder from the INE API"],
    stack: ["JavaScript", "Data visualization", "Open data", "Python", "SEO"],
    image: web("nomina-clara"),
  },
  {
    slug: "vales-imprimibles",
    name: "Vale por",
    url: "https://vales.elpagesweb.com",
    tagline: "Printable gift vouchers, invitations, tickets and cards whose backs line up when printed double-sided.",
    facts: ["PDF built in the browser", "Duplex imposition and calibration sheet", "Wedding, birthday and Halloween invitations", "16 canvas-drawn voucher styles with live previews"],
    stack: ["JavaScript", "Canvas", "GSAP", "PDF", "SEO"],
    image: web("vales-imprimibles"),
  },
  {
    slug: "oraculo",
    name: "Oráculo",
    url: "https://oraculo.elpagesweb.com",
    tagline: "Guardian animal and magic house personality quizzes, with a particle reveal and a shareable story image.",
    facts: ["Exhaustively balanced: every result between 4 and 6 percent", "Canvas particle morphing"],
    stack: ["JavaScript", "Canvas", "GSAP", "SEO"],
    image: web("oraculo"),
  },
  {
    slug: "almanaque",
    name: "Almanaque",
    url: "https://calendario.elpagesweb.com",
    tagline: "Spanish work calendar 2027 with every region's official holidays, long weekends, a vacation optimiser and a business days calculator.",
    facts: ["Holidays imported from the BOE by script", "Exact vacation optimiser (dynamic programming)", "Printable PDF calendars built in the browser"],
    stack: ["JavaScript", "GSAP", "Python", "PDF", "SEO"],
    image: web("almanaque"),
  },
  {
    slug: "guia-pes",
    name: "Guia PES",
    url: "https://pes.elpagesweb.com",
    tagline: "A trilingual companion site for the FIB software engineering project course: an elegant studio design with CSS 3D renders on every page, a course timeline, deliverables, sprints, UML models and grading.",
    facts: ["Hosted Mock API: a json-server compatible REST API per click on Cloudflare Workers and D1, with validation, access keys, export and abuse reports", "virtech setup generator: NAT ports, SSH, systemd units and setup.sh from a machine's IP", "Mockups guide with a draggable CSS 3D product box that unboxes the example app, plus sketch to mockup and screen-state showcases", "Catalan, Spanish and English at translated URLs, calendar feed with reminders, zero axe violations"],
    stack: ["JavaScript", "Cloudflare Workers", "SQL", "GSAP", "three.js", "Python", "i18n"],
    image: web("guia-pes"),
  },
];

export const platform = {
  name: "FCBQbot",
  headline: "A Telegram bot and web platform for Catalan basketball referees.",
  intro:
    "Send the designation PDF and the bot reads every game: teams, colours, venue and refereeing team. Then it adds them to Google Calendar. It runs in production with paid plans, a user site and an admin site.",
  bot: "https://t.me/FCBQbot",
  site: "https://celia-life.com",
  shots: [1, 2, 3].map((n) => img("fcbq", `shot-${n}.webp`)),
  groups: [
    {
      title: "Bot",
      items: [
        "Layout-aware PDF parser, since the federation site blocks scrapers",
        "Calendar sync with undo, reminders and WhatsApp groups per refereeing team",
        "Season Wrapped images in three styles",
      ],
    },
    {
      title: "Web",
      items: [
        "Public landing and legal pages in Catalan and Spanish",
        "User site with history, statistics and a venue hotspot map",
        "Admin site with usage, parsing quality and audited database tools",
      ],
    },
    {
      title: "Engineering",
      items: [
        "Python, FastAPI, SQLAlchemy and Alembic migrations on PostgreSQL",
        "pytest with a coverage gate of 85 percent, plus browser tests and axe accessibility checks",
        "CI on GitHub Actions with a self-hosted runner and forced-command deploys",
      ],
    },
  ],
  stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "CI/CD", "Telegram"],
};

export const desktop = {
  slug: "keymew",
  name: "Keymew",
  headline: "Keymew: a little desktop cat that types when you do.",
  intro:
    "A free, open-source desktop app for Windows, macOS and Linux. Press a key and the paw a touch typist would use presses the same key on its tiny keyboard; use the mouse and it grabs its own. Leave it alone and it daydreams, then naps; press its head and it purrs. It sees key positions, never text, keeps each key only while you hold it, and has no network code at all.",
  site: "https://victor-asenjo.github.io/keymew/",
  repo: "https://github.com/victor-asenjo/keymew",
  releases: "https://github.com/victor-asenjo/keymew/releases/latest",
  image: `${import.meta.env.BASE_URL}apps/keymew/styles.webp`,
  groups: [
    {
      title: "Native input",
      items: [
        "Own global hooks per OS in Rust: low-level hooks on Windows, a listen-only event tap on macOS, XInput2 or evdev on Linux",
        "A pure, tested hub between the hooks and the window: auto-repeat, paw assignment, stuck-key watchdog",
        "Password fields hide key names (UI Automation on Windows, Secure Event Input on macOS)",
      ],
    },
    {
      title: "Graphics",
      items: [
        "One Three.js renderer for the app and the live web demo: the cat faces you, mirrors your hands and leans into its typing",
        "15 coats, custom coats and three art styles (Minimalist, Soft and Sticker) as post-processing looks on one renderer",
        "A state machine for typing, mouse, gaze, daydreams, sleep and pats, with event-driven idle frames",
      ],
    },
    {
      title: "Privacy and shipping",
      items: [
        "No network code: a CI check inspects the crates compiled for every desktop target",
        "strace network audit on Linux and a live Windows test, both with zero connections",
        "Tauri 2 installers for Windows, macOS and Linux (x86-64 and ARM64) built by GitHub Actions",
      ],
    },
  ],
  stack: ["Rust", "Tauri", "TypeScript", "Three.js", "CI/CD"],
};

export const experience = [
  {
    id: "clarivate",
    role: "Lead Software Engineer",
    company: "Clarivate",
    team: "AI Innovation, Life Sciences & Healthcare",
    period: "Mar 2026 - Present",
    current: true,
    description:
      "Leading engineering in the AI innovation team of Clarivate's Life Sciences & Healthcare division. The stack is AI end to end: AWS and Azure provisioned with Terraform, IAM configuration, MCP servers for LLM agents, and Python, Java, React and SQL services.",
    tags: ["AI", "MCP", "AWS", "Azure", "Terraform", "IAM", "Python", "Java", "React", "SQL"],
  },
  {
    id: "upc",
    role: "Associate University Professor",
    company: "UPC, Faculty of Informatics",
    team: "Universitat Politècnica de Catalunya",
    period: "Sep 2023 - Present",
    current: true,
    description:
      "Teaching Project of Software Engineering: real project management, systems architecture and modern computing, to the next generation of engineers.",
    tags: ["Teaching", "Software Engineering"],
  },
  {
    id: "oracle",
    role: "Software Engineer",
    company: "Oracle Health",
    team: "International Support",
    period: "Dec 2023 - Feb 2026",
    description:
      "Custom code development and maintenance for enterprise software, code quality oversight, architecture decisions, technical roadmap and software risk analysis.",
    tags: ["Java", "Python", "SQL", "Oracle Cloud", "AI"],
  },
  {
    id: "dtim",
    role: "R&D Support Staff",
    company: "UPC DTIM Group",
    team: "Research and Development",
    period: "Jan 2023 - Nov 2023",
    description: "Supported applied research projects in computing within the DTIM research group.",
    tags: ["Research"],
  },
  {
    id: "sdg",
    role: "Data Analyst Intern",
    company: "SDG Group",
    team: "",
    period: "2022 - 2023",
    description: "Data pipelines, reporting and business intelligence projects for enterprise clients.",
    tags: ["SQL", "Business Intelligence"],
  },
];

export const manifesto =
  "I build software where AI, cloud and people meet. Drug discovery tooling at work, a classroom of future engineers at UPC, and games that make a whole table laugh.";
export const manifestoAccent = ["AI,", "cloud", "people", "laugh."];

export const marqueeWords = ["Flutter", "Python", "AWS", "Terraform", "MCP", "Azure", "Java", "React", "SQL", "Docker", "Dart", "Firebase"];

export const beyond = [
  "Basketball referee for FCBQ (2019 to Aug 2025) and table scorer (2017 to Aug 2025)",
  "Wheelchair basketball national referee for FEDDF (2022 to Aug 2025)",
  "Youth camp monitor with Fundesplai, Cellnex and Xanascat (summers 2021 and 2022)",
];

export const education = [
  {
    title: "B.Tech in Software Engineering",
    place: "UPC, FIB",
    period: "2019 - 2023",
    note: "OAS Scholarship recipient.",
  },
  {
    title: "Science & Technology Baccalaureate",
    place: "INS Mercè Rodoreda",
    period: "2017 - 2019",
    note: "",
  },
];

export const certifications = [
  { name: "Oracle Certified Professional, Java SE 21 Developer", issuer: "Oracle", date: "Feb 2026" },
  { name: "OCI 2025 Generative AI Professional", issuer: "Oracle", date: "Jan 2026" },
];

// Skills double as filters for the project explorer. Names must match `stack` entries to link up.
export const skills = [
  { group: "Mobile", items: ["Flutter", "Dart", "Firebase", "Encryption", "WorkManager"] },
  { group: "AI", items: ["AI", "MCP"] },
  { group: "Cloud & DevOps", items: ["AWS", "Azure", "Cloudflare Workers", "Terraform", "IAM", "Docker", "CI/CD", "Oracle Cloud", "Kubernetes", "Linux"] },
  { group: "Backend & Web", items: ["Python", "Java", "FastAPI", "PostgreSQL", "SQL", "React", "GSAP", "three.js", "Telegram", "Web scraping", "SEO", "Data visualization", "Open data"] },
  { group: "Other languages", items: ["JavaScript", "TypeScript", "C++"] },
];

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"];

// "nine": the number of apps listed above, spelled out. Used by the hero and the showcase headings.
export const appCountWord = NUMBER_WORDS[apps.length] ?? String(apps.length);
export const appCountTitle = appCountWord.charAt(0).toUpperCase() + appCountWord.slice(1);
export const websiteCountWord = NUMBER_WORDS[websites.length] ?? String(websites.length);
