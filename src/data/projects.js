const STACK_GROUPS = [
  { id: 'languages', title: 'Languages', items: ['Python', 'TypeScript', 'C++17', 'JavaScript', 'SQL', 'Kotlin'] },
  { id: 'frontend', title: 'Frontend', items: ['React 19', 'React DOM', 'Next.js 15', 'Next.js 16', 'Vite 8', 'Vite 6', 'Tailwind CSS 4', 'React Router', 'Leaflet', 'Three.js', 'OGL', 'OGL/WebGL', 'GSAP', 'Motion', 'Streamlit', 'Folium', 'Streamlit-Folium', 'Vanilla HTML/CSS/JavaScript', 'lucide-react', 'React Icons', 'Hugeicons', 'canvas-confetti', 'PDF.js', 'jsQR', 'Tesseract.js', 'WebLLM', 'Jetpack Compose'] },
  { id: 'backend', title: 'Backend', items: ['FastAPI', 'Starlette', 'Uvicorn', 'Boost.Beast', 'Supabase JS', 'Supabase SSR', 'Ollama', 'Vosk', 'Exotel AgentStream', 'Tesseract OCR', 'eSpeak NG', 'FFmpeg', 'Pydantic', 'Pydantic Settings', 'HTTPX', 'WebSockets', 'python-dotenv', 'python-multipart', 'PyJWT', 'Supabase Auth', 'Supabase Edge Functions', 'Neon Auth', 'Zod'] },
  { id: 'data', title: 'Data & Systems', items: ['PostgreSQL', 'PostgreSQL 17', 'PostgreSQL/libpq', 'PostGIS', 'SQLAlchemy', 'Prisma 6', 'Psycopg 3', 'Alembic', 'OR-Tools', 'OSRM', 'Nominatim', 'pandas', 'NumPy', 'scikit-learn', 'Random Forest', 'joblib', 'OpenCV'] },
  { id: 'tools', title: 'Tools & Quality', items: ['PWA / Service Worker', 'Vercel Functions', 'pytest', 'Ruff', 'Docker', 'Docker Compose', 'GitHub Actions', 'Playwright', '@playwright/test', 'axe-core', 'CMake', 'libcurl', 'OpenSSL', 'nlohmann/json', 'Sharp', 'Oxlint', 'Hatchling', 'Node.js', 'CodeQL', 'npm audit', 'ESLint', 'ReportLab', 'Android ADB', 'Android Emulator', 'Appium'] },
];

/** Group project technologies by evidence-backed role; keep the core skills list intentionally curated. */
export const getProjectStackGroups = (stack = []) => STACK_GROUPS
  .map((group) => ({ ...group, items: stack.filter((technology) => group.items.includes(technology)) }))
  .filter((group) => group.items.length > 0);

/**
 * Featured projects. Every statement is taken from the project's public README or
 * GitHub page. Limits are listed honestly, and any measured result is quoted with
 * the exact setup it came from. Only the selected flagship projects are listed.
 */

export const biomes = {
  crimson: { name: 'Crimson Forest', dayName: 'Sunny Meadow', note: 'Full-stack platforms' },
  basalt: { name: 'Basalt Deltas', dayName: 'Stone Highlands', note: 'Data and optimisation' },
  wastes: { name: 'Nether Wastes', dayName: 'Golden Hour', note: 'Applied AI' },
  soul: { name: 'Soul Sand Valley', dayName: 'Pine Woods', note: 'Security and trust' },
};

/** Biome label for the current world (Nether names at night, Overworld names by day). */
export const biomeName = (id, world) => (world === 'overworld' ? biomes[id].dayName : biomes[id].name);

/** Day-mode card art lives next to the night art, under img/projects/day/. */
export const projectImage = (project, world) =>
  world === 'overworld' ? project.image.replace('img/projects/', 'img/projects/day/') : project.image;

export const projects = [
{
    id: 'saathi',
    workflow: 'Intent → sourced tool → local voice → human escalation',
    flagship: true,
    stage: 'MVP',
    name: 'Saathi',
    tagline: 'Local-first Hindi/Hinglish voice assistance',
    contribution: 'Multi-contributor MVP. The case study covers the shared product and architecture; the repository history shows individual contributions.',
    evidence: [{"label":"Project README","url":"https://github.com/kaustubhdua/Saathi/blob/main/README.md"},{"label":"Evaluation methodology","url":"https://github.com/kaustubhdua/Saathi/blob/main/docs/EVALUATION.md"},{"label":"GitHub Actions","url":"https://github.com/kaustubhdua/Saathi/actions"}],
    badges: ['120-case synthetic benchmark', 'Hindi + Hinglish', 'Human escalation'],
    biome: 'crimson',
    kind: 'Multi-contributor MVP',
    image: 'img/projects/saathi.png',
    summary:
      'A Hindi/Hinglish assistance MVP combining deterministic intent routing, source-stamped tools, local speech defaults, document OCR and consent-aware human escalation.',
    stack: ['Python', 'FastAPI', 'Starlette', 'Uvicorn', 'Pydantic Settings', 'HTTPX', 'python-dotenv', 'python-multipart', 'WebSockets', 'Vosk', 'Next.js 16', 'React 19', 'React DOM', 'TypeScript', 'Motion', 'OGL', 'lucide-react', 'Supabase SSR', 'Supabase JS', 'Ollama', 'Tesseract OCR', 'eSpeak NG', 'FFmpeg', 'Streamlit', 'Exotel AgentStream', 'pytest', 'ESLint', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/kaustubhdua/Saathi',
    problem:
      'Information and service workflows are hard to reach for people who prefer speaking in their own language. Saathi aims at field-ready workflows rather than disconnected AI demos.',
    features: [
      'Responsive landing page and an operator command centre at /dashboard',
      'Deterministic Hindi and Hinglish intent routing with a 120-case synthetic benchmark',
      'Source provenance on every factual result, with demo and live data labelled',
      'Weather and government mandi-price adapters',
      'Provider-gated speech-to-text and text-to-speech, plus a phone-call WebSocket endpoint',
      'Consent and human-escalation UI; rate limiting and correlation IDs on the API',
    ],
    architecture: [
      { title: 'Front end', text: 'Next.js and React interface plus an operator control room.' },
      { title: 'Back end', text: 'FastAPI service with agent orchestration and provider boundaries.' },
      { title: 'Delivery', text: 'GitHub Actions run backend tests, front-end checks and builds, and dependency audits.' },
      { title: 'Docs', text: 'Architecture, API contracts, voice contract, evaluation and release gates are written down in the repository.' },
    ],
    decisions: [
      'Intent routing is deterministic: the language model is not the source of truth.',
      'External providers sit behind replaceable adapters, and no provider secrets are hard-coded.',
      'Every factual tool result carries its provenance and retrieval time.',
      'A capability is called live only after its real provider path has been exercised.',
      'Explicit consent is required before storing memory or making outbound calls.',
    ],
    limits: [
      'Persistent memory, durable webhook storage and human case persistence are still ahead.',
      'Low-latency real-time phone transport is not finished.',
      'Healthcare is informational and navigation support only in the MVP.',
    ],
    status:
      'MVP prototype. Its previously listed public demo URL no longer resolves, so no live demo is advertised until a working deployment is verified. The next milestone is a measured, provider-backed voice slice; no accuracy or performance numbers are claimed.',
    research: ["The strongest architecture choice is deterministic intent and tool policy around an assistant, rather than allowing an LLM to decide factual truth.","Factual answers need source provenance and retrieval time; partial provider failures and ambiguous records must be disclosed instead of guessed.","The 120-case intent and 40-field extraction suites are synthetic regression benchmarks, not real-world speech accuracy measurements.","Voice readiness is end-to-end: STT, tool execution, TTS, consent, provider failure handling and measured p50/p95 latency must all be demonstrated."],
  },
{
    id: 'rideforge',
    workflow: 'Quote → booking → driver offer → redispatch → trip',
    flagship: true,
    stage: 'Portfolio MVP',
    name: 'RideForge',
    tagline: 'Transactional bike-taxi booking and dispatch',
    contribution: 'Personal engineering project, from the original C++17 simulation to the current Supabase backend and web workspaces. It is a portfolio MVP, not an operating ride service.',
    evidence: [
      { label: 'Project README and release scope', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/README.md' },
      { label: 'Supabase backend design', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/SUPABASE_BACKEND.md' },
      { label: 'Dispatch transaction tests', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/supabase/tests/dispatch_offer_transactions.sql' },
      { label: 'Current completion status', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/COMPLETION_STATUS_2026-11-20.md' },
      { label: 'Full release-readiness workflow', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/actions/workflows/release-readiness.yml' },
    ],
    badges: ['Transactional PostgreSQL', 'Durable 45-second offers', 'Row-level security'],
    biome: 'basalt',
    kind: 'Personal project',
    image: 'img/projects/rideforge.svg',
    summary: 'A multi-role bike-taxi MVP where quotes, bookings, expiring driver offers and redispatch are PostgreSQL transactions behind a Supabase Edge Function API.',
    stack: ['TypeScript', 'PostgreSQL 17', 'React 19', 'React DOM', 'SQL', 'C++17', 'Supabase Auth', 'Supabase Edge Functions', 'Vite 6', 'Leaflet', 'Motion', 'lucide-react', 'Nominatim', 'OSRM', 'CMake', 'Docker', 'Playwright', '@playwright/test', 'axe-core', 'GitHub Actions', 'CodeQL', 'npm audit'],
    repo: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform',
    live: 'https://smart-bike-taxi-platform.vercel.app',
    liveLabel: 'Portfolio preview',
    problem: 'A ride request is more than a map pin: quotes, booking, driver eligibility, offer expiry, cancellation and status updates must remain consistent across several roles.',
    features: [
      'Server-calculated route quotes that expire after five minutes and are consumed inside the booking transaction',
      'One active offer at a time, valid for 45 seconds, sent to at most five distinct eligible drivers',
      'Passenger, driver and admin workspaces, including driver approval, ride history and support reports',
      'Ride-start OTP, ratings, saved places and driver cancellation',
      'Persisted ride events streamed to the browser, with reconnect and REST recovery',
      'A browser-only demo mode that walks through all three roles without writing to production',
    ],
    architecture: [
      { title: 'API', text: 'A Supabase Edge Function in TypeScript validates the access token, account state and role before any privileged call.' },
      { title: 'Persistence', text: 'PostgreSQL functions carry out booking, dispatch, acceptance and cancellation as transactions. Row-level security is on for every application table.' },
      { title: 'Web', text: 'React and TypeScript workspaces on Vercel, with a lazy-loaded Leaflet map.' },
      { title: 'C++ baseline', text: 'The original C++17 routing and dispatch code is kept with its sanitizer-checked tests. It is no longer the active backend.' },
    ],
    decisions: [
      'Booking and quote consumption are transactional and idempotent.',
      'Driver offers expire and redispatch in the database rather than relying on a browser timer.',
      'The browser never receives the service-role key, and has no direct write access to application tables.',
      'Accept and decline races are covered by database tests, not only by interface checks.',
    ],
    limits: [
      'No real passengers, drivers or rides. It is an academic and portfolio preview.',
      'Payments, real identity or vehicle checks and emergency response are not connected.',
      'Backup and restore, first-admin setup and the hosted three-role journey remain open release gates.',
    ],
    status: 'Deployed portfolio MVP. Database transaction tests, web checks and C++ checks run in CI; the hosted end-to-end journey with real accounts is not yet verified, and it is not a commercial service.',
    research: ["The differentiator is durable multi-role ride state, not just a map: quotes, bookings, driver offers, expiry, redispatch and cancellation share one transactional backend.","Moving from a C++ service to database functions put the concurrency rules next to the data they protect.","Driver offers are durable and time-limited, so a closed browser tab cannot leave a ride stuck.","The evidence supports a substantial portfolio MVP, not a taxi service: real two-device journeys, compliance and transport approvals remain open."],
  }
];

// Additional flagship case studies selected for demonstrated engineering depth,
// real product context, and inspectable repository evidence.
const flagshipTemplate = projects.find((project) => project.id === 'rideforge');

projects.push(
  {
    ...flagshipTemplate,
    id: 'toppers',
    workflow: 'Sign in → set up semester → see today → plan ahead',
    flagship: true,
    stage: 'Live student project',
    name: 'JIIT Toppers',
    tagline: 'One place for a JIIT student’s day',
    contribution: 'Project owner and lead developer: about four in five commits are mine, including the per-student database isolation, the browser add-on, the Android app and most of the end-to-end tests. Three other students contributed.',
    evidence: [
      { label: 'Project README', url: 'https://github.com/Jiit-toppers/web/blob/main/README.md' },
      { label: 'Security posture: who can read what', url: 'https://github.com/Jiit-toppers/web/blob/main/docs/security-posture.md' },
      { label: 'Per-student database access', url: 'https://github.com/Jiit-toppers/web/blob/main/lib/db/as-student.ts' },
      { label: 'End-to-end tests', url: 'https://github.com/Jiit-toppers/web/tree/main/e2e' },
      { label: 'CI workflow', url: 'https://github.com/Jiit-toppers/web/actions/workflows/ci.yml' },
    ],
    badges: ['Row-level security', 'On-device AI', 'Web + Android'],
    biome: 'crimson',
    kind: 'Student team product',
    image: 'img/projects/toppers.svg',
    summary: 'A student workspace for JIIT Noida: classes, attendance, timetable, mess menu, exams, a study vault, free rooms, events and placements, on the web and Android.',
    stack: ['TypeScript', 'Next.js 16', 'PostgreSQL', 'React 19', 'React DOM', 'Three.js', 'Motion', 'PDF.js', 'WebLLM', 'lucide-react', 'Neon Auth', 'Zod', 'Prisma 6', 'Playwright', '@playwright/test', 'ESLint', 'Node.js', 'GitHub Actions'],
    repo: 'https://github.com/Jiit-toppers/web',
    live: 'https://jiit-toppers.vercel.app',
    liveLabel: 'Live site',
    problem: 'A student’s day is spread across a portal, PDFs, chat groups and notice boards. JIIT Toppers brings it together without letting one student see another’s records.',
    features: [
      'Daily dashboard with classes, attendance and what is coming up',
      'Attendance forecasts, grade calculations and leave planning',
      'Study vault with subject notes, past papers and a built-in file reader',
      'Timetables that classmates in the same batch can share and reuse',
      'Mess menu, free rooms, events, hackathons, placements and a moderated community',
      'Browser add-on that brings a student’s own portal records in after they sign in themselves',
      'Optional assistant model that runs on the student’s device',
    ],
    architecture: [
      { title: 'Application', text: 'Next.js and React serve the site, the API and an installable web app. The Android app opens the same site full screen.' },
      { title: 'Data', text: 'PostgreSQL through Prisma, with versioned migrations and Zod validation at the API boundary.' },
      { title: 'Privacy', text: 'Private rows need three things to agree: a signed-in route, a query filtered by student, and a database rule that refuses anyone else’s rows.' },
      { title: 'Operations', text: 'CI, deploy checks and backup verification run as separate GitHub Actions workflows.' },
    ],
    decisions: [
      'Private queries run as a restricted database role, so a forgotten filter still cannot return someone else’s marks.',
      'Tests fail if new code reaches a private table another way.',
      'Repeated form submissions are made idempotent in PostgreSQL, so a retry does not create a second post.',
      'A moderator reviews shared files and placement experiences before they appear.',
    ],
    limits: [
      'Independent student project. It is not an official JIIT service, and nothing on it is an official record.',
      'The portal add-on still needs more testing with real accounts.',
      'No user numbers or outcomes are claimed.',
      'The source is public to read, but the licence is proprietary.',
    ],
    status: 'Live and under active development by a small student team.',
    research: [
      'Row-level rules in the database matter because application checks alone fail silently when one is forgotten.',
      'Every calculated figure is a planning aid; the university portal stays the source of truth.',
    ],
  },
  {
    ...flagshipTemplate,
    id: 'jyc',
    workflow: 'Discover campus → explore societies → follow events → connect',
    flagship: true,
    stage: 'Official platform',
    name: 'JIIT Youth Club 128',
    tagline: 'Official campus community and events platform',
    contribution: 'Co-creator. The public README credits the site to Aanya Goel and me, and the commit history shows who changed what. This is shared work, not a solo project.',
    evidence: [
      { label: 'Public README, architecture and credits', url: 'https://github.com/kaustubhdua/JYC-Website2/blob/main/README.md' },
      { label: 'Release changelog', url: 'https://github.com/kaustubhdua/JYC-Website2/blob/main/CHANGELOG.md' },
      { label: 'Supabase Edge Functions', url: 'https://github.com/kaustubhdua/JYC-Website2/tree/main/supabase/functions' },
      { label: 'Browser and quality workflows', url: 'https://github.com/kaustubhdua/JYC-Website2/tree/main/.github/workflows' },
    ],
    badges: ['React 19', 'WebGL interactions', 'PWA + accessibility'],
    biome: 'crimson',
    kind: 'Technical-team platform',
    image: 'img/projects/jyc.svg',
    summary: 'The official JIIT Youth Club 128 platform for societies, events, leadership, announcements and campus media.',
    stack: ['JavaScript', 'React 19', 'React DOM', 'Vite 8', 'React Router', 'TypeScript', 'Supabase JS', 'Supabase Edge Functions', 'PostgreSQL', 'OGL/WebGL', 'GSAP', 'Motion', 'Hugeicons', 'Sharp', 'PWA / Service Worker', 'Playwright', 'GitHub Actions', 'CodeQL'],
    repo: 'https://github.com/kaustubhdua/JYC-Website2',
    live: null,
    liveLabel: undefined,
    demoNote: 'Demo not linked',
    problem: 'Campus communities need a reliable public home for 23+ societies, major events, leadership information, announcements and a verified media archive.',
    features: [
      'Society and technical/cultural hub directory',
      'Campus events, fests and synchronized announcements/calendar',
      'Faculty advisory and student council information',
      'Responsive AVIF/WebP media pipeline',
      'Interactive WebGL canvas, particle motion and 3D tilt interactions',
      'Route-shell pre-rendering, PWA caching and semantic accessibility work',
    ],
    architecture: [
      { title: 'Application', text: 'React 19, Vite and React Router organise the public campus experience into route-level sections.' },
      { title: 'Experience', text: 'WebGL canvas effects, particle motion, 3D tilt and glass-like micro-interactions provide a distinctive visual layer.' },
      { title: 'Data and delivery', text: 'Supabase Cloud, Row Level Security and Edge Functions support managed data access; optimized media is delivered through a CDN pipeline.' },
      { title: 'Quality', text: 'Route-shell pre-rendering, PWA offline caching and semantic accessibility are part of the platform engineering scope.' },
    ],
    decisions: [
      'Treat the site as an official information surface, not a generic club landing page.',
      'Keep media derivatives optimized so high-resolution campus photography does not dominate transfer cost.',
      'Use semantic route structure and accessible interaction states alongside visual effects.',
    ],
    limits: [
      'The repository is closed to external contributions and maintained by the authorized technical team.',
      'The site was built with others; this case study does not claim sole ownership.',
      'Internal operational details and private user data are not published here.',
    ],
    status: 'Official internal campus platform. Public repository documentation describes the platform architecture; my own scope is what the commit history shows.',
    research: [
      'This is the strongest real-world product-context story in the set: a campus platform with actual organizational stakeholders and information architecture.',
      'The feature list describes the shared platform; the commit history separates individual work.',
      'Visual polish is valuable only when paired with route performance, media optimization, offline behavior and accessibility.',
    ],
  },
  {
    ...flagshipTemplate,
    id: 'bharatsim',
    workflow: 'Plan conditions → run on emulator → minimise failure → inspect evidence',
    flagship: true,
    stage: 'Controlled-beta MVP',
    name: 'BharatSim',
    tagline: 'Evidence-driven Android resilience testing',
    contribution: 'Personal engineering project: the API, dashboard, worker protocol and discovery engine. Production APK execution is intentionally gated.',
    evidence: [
      { label: 'Project README and current release status', url: 'https://github.com/kaustubhdua/Bharat-Sim/blob/main/README.md' },
      { label: 'Failure Discovery Engine', url: 'https://github.com/kaustubhdua/Bharat-Sim/blob/main/docs/DISCOVERY_ENGINE.md' },
      { label: 'Planner methodology', url: 'https://github.com/kaustubhdua/Bharat-Sim/blob/main/docs/PLANNER.md' },
      { label: 'Evidence synthesis', url: 'https://github.com/kaustubhdua/Bharat-Sim/blob/main/docs/EVIDENCE_SYNTHESIS.md' },
      { label: 'GitHub Actions', url: 'https://github.com/kaustubhdua/Bharat-Sim/actions' },
    ],
    badges: ['Failure discovery', 'Lease-based worker', 'Evidence synthesis'],
    biome: 'basalt',
    kind: 'Personal engineering project',
    image: 'img/projects/bharatsim.svg',
    summary: 'An Android resilience-testing platform that searches combinations of device conditions for failures, reduces them to minimal reproductions and ties them to logcat evidence.',
    stack: ['Python', 'FastAPI', 'React 19', 'React DOM', 'TypeScript', 'Vite 8', 'PostgreSQL 17', 'PyJWT', 'Android ADB', 'Android Emulator', 'Appium', 'Playwright', 'Docker Compose', 'pytest', 'GitHub Actions'],
    repo: 'https://github.com/kaustubhdua/Bharat-Sim',
    live: 'https://bharat-sim-81g2.vercel.app/',
    liveLabel: 'Guest preview',
    problem: 'Mobile teams need to test how apps behave under constrained device and network conditions, while distinguishing a proposed test from a test that actually ran and produced trustworthy evidence.',
    features: [
      'Failure Discovery Engine: covering-array and coverage-guided search over memory, battery, storage, network and lifecycle conditions, with a fingerprint for each failure and replayed minimal reproductions',
      'Host shaping proxy for latency, bandwidth, packet-loss stalls, resets and offline periods',
      'Connect a Laptop: a signed-in user can run the worker on their own machine with a revocable key',
      'Deterministic risk-first planner with personas and editable critical user journeys',
      'APK upload validation, size bounds and SHA-256 fingerprinting',
      'Authenticated job claims, expiring leases, heartbeats and stale-result rejection',
      'ADB smoke worker and fixture-based Android emulator CI journey',
      'Line-addressable logcat signals for crashes, ANRs, OOM, network and storage',
      'Evidence synthesis across worker steps, condition readback and diagnostic markers',
      'Single-active-job worker identity: duplicate polls cannot clear a live assignment or claim a second run',
    ],
    architecture: [
      { title: 'Planner and API', text: 'FastAPI provides risk planning, APK validation, run lifecycle and worker protocol endpoints.' },
      { title: 'Dashboard', text: 'React, TypeScript and Vite expose personas, plans, run history, capabilities and evidence reports.' },
      { title: 'Worker', text: 'A Python polling worker claims short-lived leases, verifies APK hashes, executes guarded ADB smoke steps and posts bounded results.' },
      { title: 'Persistence', text: 'SQLite supports local development; Docker Compose provisions PostgreSQL 17. Supabase-backed production persistence is separately gated.' },
    ],
    decisions: [
      'A test plan is never labelled as an executed test; the UI distinguishes planned, queued, running and completed evidence.',
      'Workers use expiring leases, heartbeat and stale-token rejection to make retries and crashes explicit.',
      'A worker-row reservation serializes concurrent claims for one worker ID; a live lease remains busy until terminal result or expiry.',
      'APK-derived inputs are bounded and validated before they reach shell-facing operations.',
      'Minimised failures are replayed, including a control run with nothing applied, so an intermittent crash is labelled as one.',
      'The emulator network fixture preserves TLS through an allowlisted CONNECT proxy instead of trusting a public speed-test endpoint.',
    ],
    limits: [
      'Public APK execution stays disabled until a separately isolated worker host is verified.',
      'The one recorded discovery campaign ran on a single Android 15 emulator against a deliberately fragile test app: 30 executions in 12 minutes, 3 distinct failures. That is not a detection rate for real apps.',
      'Network shaping affects only traffic that uses the Android system proxy.',
      'CPU throttling is not supported, and RAM limits depend on how the emulator is provisioned.',
    ],
    status: 'Controlled-beta MVP with multi-job CI and a recorded discovery campaign on a real emulator. Production worker isolation and authenticated persistent production round trips remain open release gates.',
    research: [
      'The strongest differentiator is the evidence lifecycle: APK fingerprint → authenticated job lease → worker heartbeat → ADB execution → logcat observations → correlated report.',
      'Pairwise interaction planning is a prioritization aid, not proof that every combination was executed.',
      'Network-shaping measurements are fixture diagnostics and should be presented with their exact transfer size, proxy path and limitations.',
    ],
  },
  {
    ...flagshipTemplate,
    id: 'satark',
    workflow: 'Check in browser → explain signals → build a case → human review',
    flagship: true,
    stage: 'Security prototype',
    name: 'SATARK Sentinel',
    tagline: 'Private, in-browser scam checks and evidence-first incident cases',
    contribution: 'Personal engineering project across the web app, Python API, Linux sensor and Android file scanner. Third-party code, data and licences are credited in the repository.',
    evidence: [
      { label: 'Project README and safety boundaries', url: 'https://github.com/kaustubhdua/Satark/blob/main/README.md' },
      { label: 'Architecture', url: 'https://github.com/kaustubhdua/Satark/blob/main/docs/ARCHITECTURE.md' },
      { label: 'Detection evaluation and its limits', url: 'https://github.com/kaustubhdua/Satark/blob/main/docs/DETECTION_EVALUATION.md' },
      { label: 'Native endpoint sensor guide', url: 'https://github.com/kaustubhdua/Satark/blob/main/docs/NATIVE_ENDPOINT_SENSOR.md' },
      { label: 'CI and security workflows', url: 'https://github.com/kaustubhdua/Satark/actions' },
    ],
    badges: ['Runs in the browser', 'SHA-256 evidence checks', 'Signed Linux sensor'],
    biome: 'soul',
    kind: 'Personal security engineering project',
    image: 'img/projects/satark.svg',
    summary: 'Checks messages, links, QR codes, PDFs, images and files in the browser, explains each signal, and organises evidence into cases with timelines and sealed reports.',
    stack: ['TypeScript', 'Python', 'Next.js 15', 'React 19', 'Tailwind CSS 4', 'PDF.js', 'jsQR', 'Tesseract.js', 'FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'Kotlin', 'Jetpack Compose', 'Ollama', 'Docker', 'pytest', 'Playwright', 'axe-core', 'GitHub Actions', 'CodeQL'],
    repo: 'https://github.com/kaustubhdua/Satark',
    live: 'https://satark-rose.vercel.app/',
    liveLabel: 'Web app',
    problem: 'People have to judge suspicious messages, links and files quickly, often by handing private content to another service. A bare risk score does not show what was found or what is still unknown.',
    features: [
      'Link, message and QR checks with explainable rules plus small trained models that only advise',
      'File Guard: type mismatches, macros, archives, files hidden inside images, and malicious Python pickle and model files read without loading them',
      'PDF, image and video review with optional on-device text recognition',
      'FIRSTLIGHT cases: SHA-256 evidence, findings, timeline, hash-chained audit trail and sealed reports',
      'First-party signed Linux sensor for authentication logs, process and socket snapshots and file integrity',
      'Offline Android file scanner, and an Academy with a 100-level Scam Challenge',
    ],
    architecture: [
      { title: 'Web app', text: 'Next.js runs the analysis in the browser and keeps cases in browser storage unless a server is connected.' },
      { title: 'Hosted API', text: 'FastAPI and SQLAlchemy provide accounts, workspaces, evidence and reports, with per-tenant scoping and role checks.' },
      { title: 'Linux sensor', text: 'A first-party agent sends a small set of signed observations to an enrolled server.' },
      { title: 'Android', text: 'A Kotlin and Jetpack Compose app bundles the Python file inspection engine for offline scans.' },
    ],
    decisions: [
      'Checks run locally by default. Only the optional “Open and inspect the page” action asks the server to visit a link.',
      'Trained models never produce a verdict on their own.',
      'Python model files are parsed, never loaded, because loading one can run code.',
      'Live response is off by default and needs two-person approval.',
    ],
    limits: [
      'It is a triage aid, not antivirus, certified forensics or a full EDR.',
      'Published model scores come from public datasets and author-labelled scenarios, not independent field data; the image model is experimental and weak.',
      'The hash-chained audit trail shows casual changes, but someone who controls the database could rewrite it.',
      'The endpoint sensor supports Linux only.',
    ],
    status: 'Security-awareness and incident-investigation prototype, open source under AGPL-3.0, with automated tests, CodeQL and security workflows. No claim of malware protection or certified forensics is made.',
    research: [
      'A useful incident workflow must expose what is known, what is inferred, and what evidence is missing instead of collapsing everything into one risk score.',
      'A matching SHA-256 digest proves byte integrity relative to the recorded digest, not the provenance or truthfulness of the artifact.',
      'Files can be more than one format at once, so checking only the extension or the first bytes misses hidden content.',
    ],
  },
);

const PROJECT_DISPLAY_ORDER = new Map([
  'toppers', 'rideforge', 'bharatsim', 'satark', 'jyc', 'saathi',
].map((id, index) => [id, index]));

projects.sort((left, right) =>
  (PROJECT_DISPLAY_ORDER.get(left.id) ?? Number.MAX_SAFE_INTEGER) -
  (PROJECT_DISPLAY_ORDER.get(right.id) ?? Number.MAX_SAFE_INTEGER)
);
