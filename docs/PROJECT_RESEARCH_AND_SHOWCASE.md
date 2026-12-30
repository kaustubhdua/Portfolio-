# Project research and case-study evidence

Last reviewed: 30 December 2026

This index translates the public repository documentation into recruiter-facing project stories. It deliberately separates implemented behavior from prototypes, synthetic evaluation, external integrations and production claims. The linked repository README and release documents remain the source of truth; re-check them before quoting any metric or deployment status.

## The six featured case studies

The featured set covers six different engineering problems: a transactional booking backend, a route-optimisation workflow, an Android testing platform, a security investigation tool, a privacy layer for genomic data and a local-first voice assistant. The profile repository features the same six.

### 1. GenomeGuard — cumulative disclosure control for genomic data
**Core story:** individually safe answers can combine to identify one person; this system remembers past answers and refuses the one that would.

- **Engineering:** Python/Starlette, a durable linear-measurement ledger assessed per organisation, relative-aware exposure estimates, attack simulator, expiring research permissions, PostgreSQL Row Level Security and a hash-chained audit log.
- **Evidence:** [README](https://github.com/kaustubhdua/GenomeGuard/blob/main/README.md) · [design](https://github.com/kaustubhdua/GenomeGuard/blob/main/docs/cumulative-disclosure.md) · [evaluation](https://github.com/kaustubhdua/GenomeGuard/blob/main/docs/cumulative-eval.md) · [threat model](https://github.com/kaustubhdua/GenomeGuard/blob/main/docs/threat-model.md)
- **Status boundary:** research prototype. On 600 synthetic donors the ledger prevented every tested patient-differencing attack, while a 15-minute monitor prevented none once queries were 20 minutes apart. Attackers were scripted and benign traffic was assumed. Not for clinical use or real patient data.
- **Best recruiter angle:** privacy engineering, adversarial evaluation and honest reporting of negative results.

### 2. RideForge — transactional bike-taxi booking and dispatch
**Core story:** a multi-role backend whose booking and driver-offer state lives in database transactions.

- **Problem:** quotes, bookings, driver eligibility, offer expiry, cancellation, redispatch and support need consistent state across several actors.
- **Engineering:** Supabase Auth, a TypeScript Edge Function API, PostgreSQL 17 transactional functions, Row Level Security, durable 45-second driver offers with up to five sequential attempts, React/TypeScript workspaces, Leaflet and Nominatim/OSRM integrations. The original C++17 engine is kept as a tested baseline and is no longer the active backend.
- **Evidence:** [README](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/README.md) · [backend design](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/SUPABASE_BACKEND.md) · [completion status](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/COMPLETION_STATUS_2026-11-20.md) · [release workflow](https://github.com/kaustubhdua/Smart_bike_taxi_platform/actions/workflows/release-readiness.yml)
- **Status boundary:** deployed portfolio MVP with no real passengers, drivers or rides. Payments, real identity/vehicle checks and transport operations are outside current scope.
- **Best recruiter angle:** transactional workflows, concurrency in PostgreSQL, access control, and a documented migration from a C++ service.

### 3. Smart Waste — collection priorities and route planning
**Core story:** sensor readings become priorities, approved jobs, routes that fit each truck and driver-confirmed work.

- **Engineering:** FastAPI, PostgreSQL/PostGIS, SQLAlchemy/Alembic, per-device telemetry with freshness and idempotency checks, OSRM road distances, OR-Tools capacity-constrained routing, transactional dispatch and an optional Random Forest forecast.
- **Evidence:** [repository](https://github.com/kaustubhdua/smart_waste_project) · [release checklist](https://github.com/kaustubhdua/smart_waste_project/blob/main/docs/RELEASE_CHECKLIST.md) · [threat model](https://github.com/kaustubhdua/smart_waste_project/blob/main/docs/SECURITY_THREAT_MODEL.md)
- **Status boundary:** engineering prototype on synthetic data. No sensor calibration, municipal pilot or measured savings.
- **Best recruiter angle:** backend, geospatial data, optimisation and practical machine learning in one workflow.

### 4. BharatSim — Android resilience testing
**Core story:** a test orchestration and evidence pipeline that distinguishes a proposed plan from an executed device test.

- **Problem:** mobile teams need risk-focused test planning and trustworthy execution evidence under constrained Android device/network conditions.
- **Engineering:** FastAPI, React/TypeScript/Vite, PostgreSQL, APK validation and SHA-256 fingerprints, lease-based worker queue, heartbeats, guarded ADB runner, Android Emulator/Appium fixture workflow, logcat signal analysis and cross-source evidence synthesis. The Failure Discovery Engine searches combinations of device conditions and minimises what it finds. Worker IDs have a concurrency-safe single active slot: duplicate claims cannot clear a live lease or claim a second run.
- **Evidence:** [README and current release status](https://github.com/kaustubhdua/Bharat-Sim/blob/main/README.md) · [planner methodology](https://github.com/kaustubhdua/Bharat-Sim/blob/main/docs/PLANNER.md) · [evidence synthesis](https://github.com/kaustubhdua/Bharat-Sim/blob/main/docs/EVIDENCE_SYNTHESIS.md) · [CI](https://github.com/kaustubhdua/Bharat-Sim/actions)
- **Status boundary:** controlled-beta MVP. The one recorded discovery campaign (30 executions, 3 distinct failures) ran on a single Android 15 emulator against a deliberately fragile test app, so it is not a detection rate for real apps. Production APK execution remains gated on an independently verified isolated worker host; live Vercel database/storage round trips are not yet accepted.
- **Best recruiter angle:** backend job orchestration, worker leases, Android tooling, test automation, artifact integrity and fail-closed production boundaries.

### 5. SATARK Sentinel — private scam checks and incident cases
**Core story:** analysis that runs in the browser, explains each signal and keeps evidence separate from interpretation.

- **Problem:** people judge suspicious messages, links and files quickly, often by giving private content to another service; an unexplained score can encourage unsafe conclusions.
- **Engineering:** Next.js/TypeScript in-browser checks, File Guard for hidden and malicious files, small advisory models, FIRSTLIGHT cases with SHA-256 evidence and sealed reports, Python/FastAPI hosted mode with tenant scoping, a signed first-party Linux sensor and a Kotlin Android scanner.
- **Evidence:** [README and safety boundaries](https://github.com/kaustubhdua/Satark/blob/main/README.md) · [architecture](https://github.com/kaustubhdua/Satark/blob/main/docs/ARCHITECTURE.md) · [detection evaluation](https://github.com/kaustubhdua/Satark/blob/main/docs/DETECTION_EVALUATION.md) · [sensor guide](https://github.com/kaustubhdua/Satark/blob/main/docs/NATIVE_ENDPOINT_SENSOR.md)
- **Status boundary:** triage aid, not antivirus, full EDR or certified forensics. Model scores come from public datasets and author-labelled scenarios, not field data.
- **Best recruiter angle:** security-minded engineering, safe parsing of untrusted files, evidence integrity and human approval.

### 6. Saathi — local-first Hindi/Hinglish voice assistance
**Core story:** a multilingual assistant architecture with deterministic control, source provenance and replaceable provider adapters.

- **Problem:** people should be able to reach information through familiar language and voice without losing factual provenance or consent.
- **Engineering:** FastAPI/Python, Next.js/React/TypeScript, deterministic intent routing, local Vosk STT, eSpeak NG TTS, Tesseract OCR, Ollama optional local reasoning, weather/mandi adapters, WebSockets and Exotel AgentStream integration.
- **Evidence:** [README](https://github.com/kaustubhdua/Saathi/blob/main/README.md) · [evaluation methodology](https://github.com/kaustubhdua/Saathi/blob/main/docs/EVALUATION.md) · [voice runtime](https://github.com/kaustubhdua/Saathi/blob/main/docs/VOICE_RUNTIME.md) · [open-source-first architecture](https://github.com/kaustubhdua/Saathi/blob/main/docs/OPEN_SOURCE_FIRST.md)
- **Status boundary:** multi-contributor MVP. The 120-case synthetic intent suite is not real-world speech accuracy. Persistent memory, provider-backed voice latency/accuracy and durable human case workflows remain gates. Attribute personal work from commit history.
- **Best recruiter angle:** applied AI architecture, deterministic orchestration, local inference, speech integration, API design and privacy/consent.

## More builds

- **PatchPilot:** explainable triage of pull-request diffs without running submitted code. Early MVP; precision and recall are not established. [Repository](https://github.com/kaustubhdua/PatchPilot)
- **NIRDHOOM:** field-first crop-residue coordination. Multi-contributor prototype with seeded records, not field-pilot results. The source is private.
- **Infracis:** sourced location research that shows its unknowns. MVP, not verified as production-ready; not a valuation or safety guarantee. [Repository](https://github.com/kaustubhdua/infracis)
- **Akash Chalak:** air-quality and formaldehyde hotspot maps from station, fire and wind data. Prototype; values between stations are estimates. [Repository](https://github.com/kaustubhdua/Akash-Chalak)
- **Adapt AI:** recommends a local AI model that fits the computer. Four-person team project; my main contribution is the experimental coding platform. [Repository](https://github.com/kaustubhdua/adapt-ai)

## Founder work

### JIIT Toppers — one place for a JIIT student's day
**Core story:** a live product where privacy between students is enforced by the database, not only by application code.

- **Problem:** classes, attendance, exams, notes and campus updates are spread across a portal, PDFs and chat groups.
- **Engineering:** Next.js 16, React 19, TypeScript, Prisma/PostgreSQL, Row Level Security through a restricted role, Neon Auth, Zod, idempotent writes, browser add-on, Android app and an optional on-device model.
- **Evidence:** [README](https://github.com/Jiit-toppers/web/blob/main/README.md) · [security posture](https://github.com/Jiit-toppers/web/blob/main/docs/security-posture.md) · [per-student access](https://github.com/Jiit-toppers/web/blob/main/lib/db/as-student.ts) · [end-to-end tests](https://github.com/Jiit-toppers/web/tree/main/e2e)
- **Status boundary:** independent student project, not an official JIIT service. No user numbers are published. Three other students contributed; the source is readable but proprietary.
- **Best recruiter angle:** full-stack ownership of a live product, database access control and release operations.

### AtithiWorks — technology for food businesses

In development, with early prototypes on sample businesses and sample data. No clients are claimed, and the source is private.

## Resume-ready project phrasing

Use these as starting points, not as claims to copy blindly. For team projects, keep only the verbs and modules supported by your own merged commits/PRs. Add measured outcomes only after you have reproducible measurements.

- **JIIT Toppers:** Own and lead a live Next.js/PostgreSQL student platform, adding database-enforced isolation between students, idempotent writes, a browser add-on and end-to-end privacy tests.
- **RideForge:** Built a ride-booking backend on Supabase and PostgreSQL with transactional booking and durable, expiring driver offers; migrated it from an earlier C++17 service and tested accept/decline races at the database level.
- **GenomeGuard:** Designed and built cumulative disclosure control for genomic queries in Python and PostgreSQL, and measured it against scripted differencing and collusion attacks on a 600-donor synthetic cohort.
- **Smart Waste:** Built a FastAPI and PostgreSQL/PostGIS operations backend that turns bin telemetry into approved jobs and capacity-aware routes with OR-Tools; synthetic data, no field pilot.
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
