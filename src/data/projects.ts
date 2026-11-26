export interface CaseStudy {
  challenge: string
  approach: string
  solution: string
  result: string
}

export interface Project {
  id: string
  name: string
  category: string
  /** Short line shown on the card, under the category tag. */
  summary: string
  description: string
  technologies: string[]
  features: string[]
  /** Leave empty to hide the "Live Website" button. */
  liveUrl: string
  /** Button text for liveUrl (defaults to "Live Website"), e.g. "Google Play". */
  liveLabel?: string
  /** Optional logo / app icon shown in the preview panel. */
  image?: string
  /** Leave empty to hide the "GitHub" button. */
  githubUrl: string
  caseStudy: CaseStudy
}

export const projects: Project[] = [
  {
    id: 'match-rush',
    name: 'Match Rush',
    category: 'Android Game',
    summary: 'A fast matching-pairs arcade game — chain combos, clear the board and beat your best.',
    description:
      'Match Rush is a matching-pairs arcade game for Android: find pairs fast to build combo chains, break through ice and stone obstacles, and clear the board before time runs out. It plays fully offline, with all-original art, sound and music, and is live on Google Play.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Google AdMob'],
    features: [
      'Classic campaign of 100 levels, then endlessly generated levels',
      'Time Rush, Endless and Daily Challenge modes',
      'Combo chains, 5 power-ups, golden and gift pairs',
      'Ice and stone obstacles, stars, coins and streaks',
      'Fully offline with original art, sound and music',
      'Ads with consent management (UMP), privacy policy and app-ads.txt',
    ],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.matchrush.game',
    liveLabel: 'Google Play',
    image: '/images/projects/match-rush.png',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Turn a simple matching-pairs idea into an arcade game with enough depth to keep players coming back, with zero running cost.',
      approach:
        'Native Kotlin with Jetpack Compose for smooth UI-driven gameplay, a combo and power-up system for depth, and several modes for variety, with everything stored locally.',
      solution:
        'Shipped a 100-level campaign with endless generated levels, Time Rush, Endless and Daily Challenge modes, obstacles and power-ups, plus AdMob with GDPR consent and no backend.',
      result: 'Live on Google Play in 178 countries after a closed test with real testers.',
    },
  },
  {
    id: 'sneaky-props',
    name: 'Sneaky Props: Hide and Seek',
    category: 'Android Game',
    summary: 'A prop-hunt hide-and-seek game for Android — disguise as everyday objects and survive the seeker for 60 seconds.',
    description:
      'Sneaky Props is a hide-and-seek game where you disguise yourself as a box, plant, barrel or other everyday object and try to survive a seeker for 60 seconds — or play the seeker and find everyone before time runs out. It is live on Google Play, plays fully offline against AI, and supports local and online multiplayer with friends.',
    technologies: ['Godot 4', 'GDScript', 'Cloudflare Workers', 'Google AdMob'],
    features: [
      'Play as hider or seeker against AI opponents',
      '3 maps (house, office, warehouse) and 35+ props to disguise as',
      'Stage mode with chapters, twists, boss stages and 1-3 star ratings',
      'Powers for both roles: freeze, smoke bomb, decoy, radar and more',
      'LAN multiplayer (up to 8 players) and online rooms via a WebSocket relay',
      'Ads with consent management (UMP), privacy policy and app-ads.txt',
    ],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.sneakyprops.game',
    liveLabel: 'Google Play',
    image: '/images/projects/sneaky-props.png',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Build a commercial-quality hide-and-seek game for Android that is fun solo (offline, against AI) and with friends, with no recurring server cost beyond ads.',
      approach:
        'Godot 4 for a lightweight mobile build, AI hiders and seekers tuned with automated balance simulations, and a progression loop (stages, powers, unlocks) that keeps players coming back.',
      solution:
        'Shipped a full game: 3 maps, 35+ props, stage chapters with twists and bosses, powers for both roles, LAN multiplayer and online rooms through a small Cloudflare Worker relay, plus AdMob with GDPR/US-state consent.',
      result:
        'Live on Google Play in 178 countries, promoted with gameplay reels on Instagram and YouTube Shorts.',
    },
  },
  {
    id: 'survive-60-seconds',
    name: 'Survive 60 Seconds',
    category: 'Android Game',
    summary: 'A fast arcade survival game — dodge lasers, meteors and seekers for 60 seconds.',
    description:
      'Survive 60 Seconds is a one-rule arcade game: drag to move and stay alive for 60 seconds while lasers, meteors, walls and seekers ramp up around you. Built natively for Android with a custom rendering engine for smooth play.',
    technologies: ['Kotlin', 'Android SurfaceView', 'Custom Game Engine', 'Google AdMob'],
    features: [
      'Simple drag-to-move controls with escalating difficulty',
      'Hazards: warning-line lasers, meteors, walls and homing seekers',
      'Power-ups, achievements and daily challenges',
      'Best-time tracking with a "seconds short of your best" retry hook',
      'Custom native engine — no game framework',
      'Rewarded ads with consent management',
    ],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.bhushan.survive60seconds',
    liveLabel: 'Google Play',
    image: '/images/projects/survive-60-seconds.png',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Make a tiny, instantly understandable game that still feels smooth and polished on everyday Android phones.',
      approach:
        'Skip heavy engines: write a small custom game loop on SurfaceView in Kotlin, and tune the difficulty curve from tester feedback.',
      solution:
        'A native Kotlin game with its own rendering and update loop, staged hazards, power-ups, achievements and daily challenges, shipped through closed testing with several feedback-driven updates.',
      result: 'Published on Google Play, with smooth performance confirmed on real devices.',
    },
  },
  {
    id: 'sprout-squad',
    name: 'Sprout Squad: Garden Defense',
    category: 'Android Game',
    summary: 'A lane-defense strategy game — plant a squad of defenders to protect your tree from pests and bosses.',
    description:
      'Sprout Squad is a lane-defense game: place plants with different abilities to protect your tree from waves of pests, then survive boss fights with signature attacks. It features many stages, upgrades and powers, and is live on Google Play.',
    technologies: ['Godot 4', 'GDScript', 'Google AdMob'],
    features: [
      'Lane-defense gameplay with a squad of plant defenders',
      'Waves of pests and boss fights with unique attacks',
      'Generated stages with modifiers and rising difficulty',
      'Powers, upgrades and an unlockable roster',
      'Bright cartoon art style and animations',
    ],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.bhushan.sproutsquad',
    liveLabel: 'Google Play',
    image: '/images/projects/sprout-squad.png',
    githubUrl: '',
    caseStudy: {
      challenge: 'Create a strategy game that is easy to pick up but keeps players planning across many stages.',
      approach:
        'A familiar lane-defense loop, a stage generator with modifiers for variety, and balance checked with automated simulations.',
      solution:
        'Built in Godot 4 with a defender roster, powers, upgrades and boss encounters, plus automated test scenes that play through stages to verify balance.',
      result: 'Live on Google Play as Sprout Squad: Garden Defense.',
    },
  },
  {
    id: 'voicecraft-studio',
    name: 'VoiceCraft Studio',
    category: 'Web App',
    summary: 'Clean up and restyle the voice in your videos — privately, right in the browser.',
    description:
      'VoiceCraft Studio is a browser-based voice editor for videos. Import a video and it can remove noise, shorten long pauses, flag filler words, and apply 60 voice-effect presets or a fully custom effect chain — all processed on your own device, with nothing uploaded to a server.',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Web Workers', 'WebCodecs', 'Cloudflare Pages'],
    features: [
      'Enhance: noise reduction, clarity EQ, de-esser, compression, loudness normalisation',
      'Pause shortening and filler-word ("um/uh") detection with undo',
      '60 voice-effect presets in 7 categories, including Indian character voices',
      'Custom studio: pitch, formant, speed, EQ, echo, reverb and more',
      'Before/after preview and fast export (video copied without re-encoding when possible)',
      '100% on-device processing — no uploads',
    ],
    liveUrl: 'https://voicecraftonline.com',
    image: '/images/projects/voicecraft.svg',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Voice-editing tools usually need uploads to a server, which is slow and raises privacy concerns for personal videos.',
      approach:
        'Do all audio analysis and effects in the browser: a TypeScript DSP engine running in Web Workers, with WebCodecs for decoding and exporting video.',
      solution:
        'A full in-browser studio — enhance, pause/filler cleanup, 60 presets and a custom effect chain — built on one shared effect catalog designed to also power an Android version.',
      result: 'Live at voicecraftonline.com, with processing that never leaves the user’s device.',
    },
  },
  {
    id: 'freetoolsdaily',
    name: 'FreeToolsDaily',
    category: 'Web App',
    summary: '96 free online tools — PDF, image, video, text and calculators — that run entirely in your browser.',
    description:
      'FreeToolsDaily is an all-in-one collection of 96 free everyday tools: PDF utilities, image and video converters, text tools, calculators, a UPI QR generator and more. Every tool runs in the browser, so files stay on the user’s device, with no sign-ups or paid tiers.',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Playwright'],
    features: [
      '96 tools across PDF, image, video, text and calculator categories',
      'Browser-only processing — files are never uploaded',
      'In-browser FFmpeg for video and audio conversions',
      'SEO-friendly page for every tool',
      'Mobile layouts tested at 320, 360 and 390px wide',
      'Covered by unit tests and Playwright end-to-end tests',
    ],
    liveUrl: 'https://freetoolsdaily.com',
    image: '/images/projects/freetoolsdaily.svg',
    githubUrl: '',
    caseStudy: {
      challenge: 'Most free tool sites are slow, cluttered and upload private files to their servers.',
      approach:
        'Make every tool work client-side, keep the UI premium and fast on phones, and build each tool with tests that verify its actual output.',
      solution:
        'A Next.js site with 96 browser-only tools, a shared tool catalog and registry, in-browser FFmpeg and PDF libraries, and automated mobile-layout checks for every page.',
      result: 'Live at freetoolsdaily.com — free for everyone, with privacy by design.',
    },
  },
  {
    id: 'aarogyanova-healthcare',
    name: 'AarogyaNova Multispeciality Clinic',
    category: 'Healthcare Website',
    summary: 'A feature-rich healthcare website concept — doctor profiles, appointment booking UI and a patient content library.',
    description:
      'AarogyaNova is a front-end concept build for a multispeciality clinic, designed to demonstrate how a full healthcare website experience — doctor listings, service departments, an appointment flow, galleries and patient resources — comes together in a single, cohesive interface. It is a front-end demonstration only: there is no backend, and all clinic details (doctors, testimonials, stats, address, contact numbers) are placeholder content rather than a real, operating clinic.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    features: [
      'Doctor directory (6 profiles) with a detailed profile modal — specialty, experience, qualifications, availability',
      '10-department service directory in a bento-style grid',
      'Multi-step appointment booking flow with client-side validation (front-end only — no backend or real booking)',
      'Filterable clinic/facilities gallery with a lightbox viewer',
      'FAQ accordion and tabbed patient-resource content',
      'Testimonial carousel and animated stats counters (demo content, not real patient data)',
      'Floating WhatsApp, call and book-appointment shortcuts',
    ],
    liveUrl: 'https://aarogyanova-healthcare-website.vercel.app/',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Healthcare websites need to earn trust quickly while organizing a lot of information — doctors, departments, booking, resources — without overwhelming a visitor who may be anxious or in a hurry.',
      approach:
        'Treat it as a full-scope front-end build: design each piece (doctor cards, department grid, booking flow, galleries, FAQs) as its own clear, focused interaction, then bring them together into one consistent visual system.',
      solution:
        'Built a fully interactive React/TypeScript front end — working modals, multi-step form validation, filterable/lightbox galleries, carousels and scroll-triggered animations — all running on local component state with placeholder clinic data, since no backend or real clinic was involved.',
      result:
        'A complete, polished healthcare website interface that demonstrates end-to-end front-end execution across a large, varied feature set. It is a portfolio/demo build, not a live business — real deployment would mean swapping in verified clinic data and wiring up an actual backend.',
    },
  },
  {
    id: 'mercury-restaurant',
    name: 'Mercury Restaurant Website',
    category: 'Restaurant Website',
    summary: 'A modern restaurant website concept built around premium presentation.',
    description:
      'Mercury is a modern restaurant website project focused on presenting a restaurant’s brand, menu and atmosphere through a clean, premium interface. The layout is built to make the food and dining experience feel inviting from the very first screen, while keeping navigation and information easy to find on any device.',
    technologies: ['React', 'TypeScript', 'Modern Frontend Tooling', 'Responsive CSS'],
    features: [
      'Premium restaurant presentation and visual storytelling',
      'Responsive design across mobile, tablet and desktop',
      'Structured menu presentation',
      'Restaurant information, contact and location sections',
      'Mobile-friendly navigation and layout',
      'Modern, polished UI',
    ],
    liveUrl: 'https://mercury-restaurant-website.vercel.app/',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Restaurants need a website that reflects the quality of their food and atmosphere at a glance — most restaurant sites feel outdated, cluttered or hard to browse on a phone.',
      approach:
        'Design the interface around clear visual hierarchy: a strong first impression, an easy-to-scan menu layout, and restaurant information that visitors actually look for — location, contact and hours — without unnecessary friction.',
      solution:
        'Built a responsive, component-based React interface with a premium visual style, a structured menu presentation and dedicated sections for restaurant information, so the site works equally well as a showcase and as a practical reference for visitors.',
      result:
        'A cohesive, mobile-friendly restaurant website concept that demonstrates how a modern frontend stack can be used to present a hospitality business professionally.',
    },
  },
  {
    id: 'hotel-website-template',
    name: 'Hotel Website Template',
    category: 'Hotel Website',
    summary: 'A professional hotel website template with rooms, amenities and gallery.',
    description:
      'A hotel website template designed to give hotels and stays a professional, modern web presence. The layout highlights rooms and amenities visually, with a gallery and contact section, built as a responsive template that adapts cleanly across devices.',
    technologies: ['React', 'Responsive CSS', 'Modern Frontend Tooling'],
    features: [
      'Hotel-focused visual design and layout',
      'Responsive layout for mobile, tablet and desktop',
      'Rooms and accommodation presentation',
      'Amenities section',
      'Photo gallery',
      'Contact information section',
    ],
    liveUrl: 'https://hotel-website-template-two.vercel.app/',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Hotels rely on their website to set expectations before a guest ever arrives — the site needs to visually communicate comfort, quality and amenities clearly across every device.',
      approach:
        'Structure the template around the information guests look for first: rooms, amenities and visuals, presented in a clean, responsive layout with a clear path to contact information.',
      solution:
        'Developed a responsive hotel website template with dedicated sections for rooms/accommodation, amenities, a gallery and contact details, so it can be adapted as a starting point for a real hotel’s website.',
      result:
        'A complete, ready-to-adapt hotel website template with a modern, responsive interface suitable for showcasing a hotel’s rooms and amenities.',
    },
  },
  {
    id: 'public-facing-website-concept',
    name: 'Public-Facing Website Concept',
    category: 'Web Application',
    summary: 'A multilingual, public-facing website development project.',
    description:
      'A public-facing website development project focused on presenting structured, multilingual content — Marathi, Hindi and English — through an accessible, modern interface. This project is shown here purely as a development and UI/UX case study; it does not represent an official affiliation, endorsement or commission from any individual or organization.',
    technologies: ['React', 'TypeScript', 'Responsive CSS'],
    features: [
      'Modern, responsive UI',
      'Multilingual content presentation (Marathi, Hindi, English)',
      'Structured, organized content sections',
      'Accessible navigation',
      'Mobile-friendly design',
    ],
    liveUrl: 'https://eknath-shinde-website.vercel.app/hi',
    githubUrl: '',
    caseStudy: {
      challenge:
        'Public-facing informational websites often need to present structured content in multiple languages while remaining simple to navigate for a broad audience.',
      approach:
        'Focus on clear information architecture and accessible navigation, with a responsive layout that presents multilingual content without overwhelming the visitor.',
      solution:
        'Implemented a modern, responsive frontend capable of presenting structured content across Marathi, Hindi and English, with accessible navigation patterns and a mobile-first layout.',
      result:
        'A structured, multilingual, mobile-friendly public-facing website concept demonstrating frontend development for content-heavy, accessibility-conscious projects.',
    },
  },
  {
    id: 'akshay-chavan-website',
    name: 'Akshay Chavan — Digital Creator Website',
    category: 'Personal Brand Website',
    summary: 'A personal brand website for an Instagram reel creator — bio, stats, reel showcase and brand collaborations.',
    description:
      'A personal brand website built for Akshay Chavan, a digital creator known for his Instagram reels, designed to give him a professional web presence beyond social media for brands and followers to discover his work. The site introduces him with a bio and creator stats, showcases his reels in a video gallery, highlights past brand collaborations, and makes it easy for brands and followers to get in touch or follow him on social media.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    features: [
      'Creator bio section with stats (followers, views, reels)',
      'Reel/video showcase gallery embedding his Instagram content',
      'Brand collaboration section highlighting past partnerships',
      'Contact/inquiry section for brand outreach',
      'Social media links to Instagram and other platforms',
      'Responsive, mobile-first layout suited to a social-first audience',
    ],
    liveUrl: 'https://akshay-chavan-website.vercel.app/',
    githubUrl: '',
    caseStudy: {
      challenge:
        'A social media creator’s work lives on platforms he doesn’t own — he needed a single, professional home that presents his reach and past collaborations credibly to brands, without depending on any one app.',
      approach:
        'Design the site around what brands actually look for first — audience stats and proof of past collaborations — while keeping the reel content itself front and center, and make the path to contact effortless.',
      solution:
        'Built a responsive React/TypeScript site with a stats-led bio, an embedded reel showcase gallery, a dedicated brand-collaboration section and clear contact/social links, all styled for a social-first, mobile-heavy audience.',
      result:
        'A polished, self-owned digital presence that lets Akshay Chavan present his content, reach and brand history in one place, independent of any single social platform.',
    },
  },
]

export const projectCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))]
