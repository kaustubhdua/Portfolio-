# Project research and case-study evidence

Last reviewed: 30 December 2026

This index translates the public repository documentation into recruiter-facing project stories. It deliberately separates implemented behavior from prototypes, synthetic evaluation, external integrations and production claims. The linked repository README and release documents remain the source of truth; re-check them before quoting any metric or deployment status.

## The six featured case studies

The featured set covers six different engineering problems: a live student product, a transactional booking backend, an Android testing platform, a security investigation tool, an official campus website and a local-first voice assistant. The profile repository features the same six.

### JIIT Toppers — one place for a JIIT student's day
**Core story:** a live product where privacy between students is enforced by the database, not only by application code.

- **Problem:** classes, attendance, exams, notes and campus updates are spread across a portal, PDFs and chat groups.
- **Engineering:** Next.js 16, React 19, TypeScript, Prisma/PostgreSQL, Row Level Security through a restricted role, Neon Auth, Zod, idempotent writes, browser add-on, Android app and an optional on-device model.
- **Evidence:** [README](https://github.com/Jiit-toppers/web/blob/main/README.md) · [security posture](https://github.com/Jiit-toppers/web/blob/main/docs/security-posture.md) · [per-student access](https://github.com/Jiit-toppers/web/blob/main/lib/db/as-student.ts) · [end-to-end tests](https://github.com/Jiit-toppers/web/tree/main/e2e)
- **Status boundary:** independent student project, not an official JIIT service. No user numbers are published. Three other students contributed; the source is readable but proprietary.
- **Best recruiter angle:** full-stack ownership of a live product, database access control and release operations.

### 1. JIIT Youth Club 128 — official campus platform
**Core story:** a real stakeholder-facing platform with public information architecture, rich interaction and performance/accessibility constraints.

- **Problem:** students need a dependable official surface for 23+ societies, campus events, leadership, announcements and media.
- **Engineering:** React 19, Vite, React Router, Supabase Cloud, PostgreSQL/RLS, Edge Functions, WebGL/OGL interactions, GSAP/Motion, Sharp image derivatives, route-shell pre-rendering and PWA caching.
- **Evidence:** [repository README](https://github.com/kaustubhdua/JYC-Website2/blob/main/README.md) · [changelog](https://github.com/kaustubhdua/JYC-Website2/blob/main/CHANGELOG.md)
- **Status boundary:** official internal campus platform. Repository is closed to outside contributions. The README credits Aanya Goel and Kaustubh Dua; resume bullets must be limited to the modules and changes attributable to your own commits. Do not imply sole ownership.
- **Best recruiter angle:** shipping and maintaining a stakeholder-facing React platform; media optimization, interaction engineering, route performance and accessibility.

### 2. RideForge — transactional bike-taxi booking and dispatch
**Core story:** a multi-role backend whose booking and driver-offer state lives in database transactions.

- **Problem:** quotes, bookings, driver eligibility, offer expiry, cancellation, redispatch and support need consistent state across several actors.
- **Engineering:** Supabase Auth, a TypeScript Edge Function API, PostgreSQL 17 transactional functions, Row Level Security, durable 45-second driver offers with up to five sequential attempts, React/TypeScript workspaces, Leaflet and Nominatim/OSRM integrations. The original C++17 engine is kept as a tested baseline and is no longer the active backend.
- **Evidence:** [README](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/README.md) · [backend design](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/SUPABASE_BACKEND.md) · [completion status](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/COMPLETION_STATUS_2026-11-20.md) · [release workflow](https://github.com/kaustubhdua/Smart_bike_taxi_platform/actions/workflows/release-readiness.yml)
- **Status boundary:** deployed portfolio MVP with no real passengers, drivers or rides. Payments, real identity/vehicle checks and transport operations are outside current scope.
- **Best recruiter angle:** transactional workflows, concurrency in PostgreSQL, access control, and a documented migration from a C++ service.

### 3. BharatSim — Android resilience testing
**Core story:** a test orchestration and evidence pipeline that distinguishes a proposed plan from an executed device test.

- **Problem:** mobile teams need risk-focused test planning and trustworthy execution evidence under constrained Android device/network conditions.
- **Engineering:** FastAPI, React/TypeScript/Vite, PostgreSQL, APK validation and SHA-256 fingerprints, lease-based worker queue, heartbeats, guarded ADB runner, Android Emulator/Appium fixture workflow, logcat signal analysis and cross-source evidence synthesis. The Failure Discovery Engine searches combinations of device conditions and minimises what it finds. Worker IDs have a concurrency-safe single active slot: duplicate claims cannot clear a live lease or claim a second run.
- **Evidence:** [README and current release status](https://github.com/kaustubhdua/Bharat-Sim/blob/main/README.md) · [planner methodology](https://github.com/kaustubhdua/Bharat-Sim/blob/main/docs/PLANNER.md) · [evidence synthesis](https://github.com/kaustubhdua/Bharat-Sim/blob/main/docs/EVIDENCE_SYNTHESIS.md) · [CI](https://github.com/kaustubhdua/Bharat-Sim/actions)
- **Status boundary:** controlled-beta MVP. The one recorded discovery campaign (30 executions, 3 distinct failures) ran on a single Android 15 emulator against a deliberately fragile test app, so it is not a detection rate for real apps. Production APK execution remains gated on an independently verified isolated worker host; live Vercel database/storage round trips are not yet accepted.
- **Best recruiter angle:** backend job orchestration, worker leases, Android tooling, test automation, artifact integrity and fail-closed production boundaries.

### 4. SATARK Sentinel — private scam checks and incident cases
**Core story:** analysis that runs in the browser, explains each signal and keeps evidence separate from interpretation.

- **Problem:** people judge suspicious messages, links and files quickly, often by giving private content to another service; an unexplained score can encourage unsafe conclusions.
- **Engineering:** Next.js/TypeScript in-browser checks, File Guard for hidden and malicious files, small advisory models, FIRSTLIGHT cases with SHA-256 evidence and sealed reports, Python/FastAPI hosted mode with tenant scoping, a signed first-party Linux sensor and a Kotlin Android scanner.
- **Evidence:** [README and safety boundaries](https://github.com/kaustubhdua/Satark/blob/main/README.md) · [architecture](https://github.com/kaustubhdua/Satark/blob/main/docs/ARCHITECTURE.md) · [detection evaluation](https://github.com/kaustubhdua/Satark/blob/main/docs/DETECTION_EVALUATION.md) · [sensor guide](https://github.com/kaustubhdua/Satark/blob/main/docs/NATIVE_ENDPOINT_SENSOR.md)
- **Status boundary:** triage aid, not antivirus, full EDR or certified forensics. Model scores come from public datasets and author-labelled scenarios, not field data.
- **Best recruiter angle:** security-minded engineering, safe parsing of untrusted files, evidence integrity and human approval.

### 5. Saathi — local-first Hindi/Hinglish voice assistance
**Core story:** a multilingual assistant architecture with deterministic control, source provenance and replaceable provider adapters.

- **Problem:** people should be able to reach information through familiar language and voice without losing factual provenance or consent.
- **Engineering:** FastAPI/Python, Next.js/React/TypeScript, deterministic intent routing, local Vosk STT, eSpeak NG TTS, Tesseract OCR, Ollama optional local reasoning, weather/mandi adapters, WebSockets and Exotel AgentStream integration.
- **Evidence:** [README](https://github.com/kaustubhdua/Saathi/blob/main/README.md) · [evaluation methodology](https://github.com/kaustubhdua/Saathi/blob/main/docs/EVALUATION.md) · [voice runtime](https://github.com/kaustubhdua/Saathi/blob/main/docs/VOICE_RUNTIME.md) · [open-source-first architecture](https://github.com/kaustubhdua/Saathi/blob/main/docs/OPEN_SOURCE_FIRST.md)
- **Status boundary:** multi-contributor MVP. The 120-case synthetic intent suite is not real-world speech accuracy. Persistent memory, provider-backed voice latency/accuracy and durable human case workflows remain gates. Attribute personal work from commit history.
- **Best recruiter angle:** applied AI architecture, deterministic orchestration, local inference, speech integration, API design and privacy/consent.

## Resume-ready project phrasing

Use these as starting points, not as claims to copy blindly. For team projects, keep only the verbs and modules supported by your own merged commits/PRs. Add measured outcomes only after you have reproducible measurements.

- **JIIT Youth Club 128:** Contributed to the React 19/Vite campus platform for societies, events and student governance, working across interactive UI, optimized media delivery and accessibility/performance improvements. Replace the broad scope with the exact modules you personally shipped.
- **JIIT Toppers:** Own and lead a live Next.js/PostgreSQL student platform, adding database-enforced isolation between students, idempotent writes, a browser add-on and end-to-end privacy tests.
- **RideForge:** Built a ride-booking backend on Supabase and PostgreSQL with transactional booking and durable, expiring driver offers; migrated it from an earlier C++17 service and tested accept/decline races at the database level.
- **BharatSim:** Engineered a FastAPI-based Android test-orchestration workflow with APK integrity checks, concurrency-safe single-slot worker leases and ADB/Appium fixture execution; correlated logcat and worker evidence while keeping production APK execution fail-closed pending isolated infrastructure.
- **SATARK Sentinel:** Developed a browser-based scam and file checker with explainable signals, safe parsing of malicious model files, SHA-256 evidence cases, a signed Linux sensor and an offline Android scanner.
- **Saathi:** Co-developed a local-first Hindi/Hinglish assistant using deterministic intent routing, source-stamped tools and local speech/OCR components; maintained explicit consent and provider-readiness boundaries.

## Complete technology inventory

The six featured case studies above show their full direct stack in the portfolio UI. The profile README features the same six. See the [source-backed technology audit](PROJECT_TECHNOLOGY_AUDIT.md). That ledger separates runtime dependencies, build/test tooling, optional integrations and external providers; it also covers JIIT Youth Club and the Portfolio application itself.

## Display guidance

1. Lead with the six projects above; they demonstrate different engineering problems rather than six variants of the same app.
2. Use one shared stack taxonomy everywhere: **Languages**, **Frontend**, **Backend**, **Data & Systems**, and **Tools**. The project cards show three primary technologies; the full case study shows every evidenced technology grouped under these same labels.
3. Keep the fifteen-item Technical Skills inventory curated. Project-only libraries and infrastructure belong in their case study, not in the recurring-core list.
4. Each case-study preview should expose one differentiator and one maturity label before opening the full dialog.
5. Keep the detail order: problem → contribution → implemented workflow → architecture/decisions → evidence links → limitations → grouped stack.
6. Show repository and working demo separately. Do not show a demo CTA when a URL is absent or unverified.
7. Prefer a small number of concrete workflow diagrams/screenshots over generic AI art. Label authored illustrations as illustrations, not product screenshots.
8. Attribute multi-contributor work carefully. Do not imply sole authorship where the repository is a team project.
9. Never publish synthetic benchmark results, seeded data, CI pass rates, or planned integrations as real-world product impact.

## Research sources

All project-specific statements above are grounded in the linked first-party repositories and their documentation as of the review date.
