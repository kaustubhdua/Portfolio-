# Project technology audit

> Scope: the six selected projects shown on the GitHub profile and the portfolio, plus the portfolio application itself. This is a source-backed inventory, not a list of technologies inferred from project titles.

## How to read this inventory

- **Core/runtime** means a language, framework, service, database, or library directly used by the current implementation.
- **Build/quality** means a direct development, test, packaging, static-analysis, or CI dependency. It is not presented as a production runtime dependency.
- **Optional / integration** means the code or configuration supports the technology, but it is gated, locally installed, or not required for the default path.
- **External service** means a provider or protocol the application calls; it is not a library dependency.
- Transitive packages are intentionally omitted. A dependency appearing in a manifest does not by itself prove a production deployment or live provider integration.

## Featured projects

### 1. JIIT Toppers — [repository](https://github.com/Jiit-toppers/web)

**Core/runtime:** Next.js 16, React 19, TypeScript, Prisma 6, PostgreSQL (Neon) with Row Level Security, Neon Auth, Zod 4, Three.js, Motion, PDF.js, lucide-react and WebLLM for an optional on-device model.

**Companion apps:** a Chromium/Firefox browser add-on in plain JavaScript, and an Android app that opens the live site full screen (Trusted Web Activity).

**Build/quality:** Node.js built-in test runner, Playwright, ESLint, TypeScript, Prisma schema validation, and GitHub Actions for CI, deploy checks and backup verification.

**Boundary:** independent student project, not an official JIIT service. The source is public to read under a proprietary licence.

**Evidence:** [README](https://github.com/Jiit-toppers/web/blob/main/README.md), [package.json](https://github.com/Jiit-toppers/web/blob/main/package.json), [schema](https://github.com/Jiit-toppers/web/blob/main/prisma/schema.prisma), [security posture](https://github.com/Jiit-toppers/web/blob/main/docs/security-posture.md).

### 2. RideForge — [repository](https://github.com/kaustubhdua/Smart_bike_taxi_platform)

**Core/runtime**
- TypeScript Supabase Edge Function (`rideforge-api`) as the active HTTP API, with Supabase Auth.
- PostgreSQL 17 with versioned migrations, transactional functions for booking and dispatch, and Row Level Security.
- React 19/React DOM, TypeScript, Vite 6, Leaflet, Motion and lucide-react for passenger, driver and admin workspaces, hosted on Vercel.
- Nominatim-compatible geocoding and OSRM-compatible road routing are external provider integrations, not bundled libraries.

**Legacy baseline, not the active backend**
- C++17 routing/dispatch code and an earlier Boost.Beast API with libcurl, libpq, OpenSSL and nlohmann/json, built with CMake. Its tests still run in CI.

**Build/quality**
- SQL transaction and race tests, GCC/Clang warnings-as-errors and sanitizers, Playwright, axe-core, npm audit, CodeQL and GitHub Actions release-readiness workflows.

**Evidence:** [README architecture and verification](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/README.md), [Supabase backend design](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/SUPABASE_BACKEND.md), [migrations](https://github.com/kaustubhdua/Smart_bike_taxi_platform/tree/main/supabase/migrations), [web package.json](https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/web/package.json), [dispatch tests](https://github.com/kaustubhdua/Smart_bike_taxi_platform/tree/main/supabase/tests).

### 3. BharatSim — [repository](https://github.com/kaustubhdua/Bharat-Sim)

**Core/runtime:** Python, FastAPI, Uvicorn, Pydantic, python-multipart, Psycopg and PyJWT; React 19, TypeScript, Vite 8, React Router and lucide-react; PostgreSQL persistence and optional Supabase Auth integration.

**Device/worker tooling:** Android SDK platform-tools (adb), build-tools (aapt), Android Emulator/AVD and a Python polling/runner worker. The smoke app uses Gradle and Java 17; Appium is used in the documented test-fixture path, not the core web runtime.

**On-device AI:** transformers.js with ONNX Runtime runs Whisper base and OPUS-MT in the browser; a scikit-learn failure classifier runs in the worker, with the same weights exported for the backend.

**Build/quality:** Vitest, jsdom, Playwright, TypeScript, GitHub Actions and dependency audits.

**Evidence:** [README and release boundary](https://github.com/kaustubhdua/Bharat-Sim), [pyproject.toml](https://github.com/kaustubhdua/Bharat-Sim/blob/main/pyproject.toml), [frontend package.json](https://github.com/kaustubhdua/Bharat-Sim/blob/main/frontend/package.json), [worker guide](https://github.com/kaustubhdua/Bharat-Sim/blob/main/worker/README.md).

### 4. SATARK Sentinel — [repository](https://github.com/kaustubhdua/Satark)

**Core/runtime:** Next.js 15, React 19, TypeScript, Tailwind CSS 4, PDF.js, jsQR, Tesseract.js and pdfmake for in-browser analysis; Python with FastAPI, Uvicorn, Pydantic, SQLAlchemy, Alembic, Psycopg 3, Argon2 and cryptography for the optional hosted API; PostgreSQL or SQLite.

**Android:** Kotlin and Jetpack Compose, with Chaquopy bundling the Python file inspection engine.

**Optional/local tools:** Ollama for self-hosted advisory summaries, faster-whisper for local transcription, S3-compatible evidence storage and YARA. Small logistic-regression models ship as JSON weights and never decide a verdict alone. The endpoint sensor is first-party and Linux only.

**Build/quality:** pytest, Node's built-in test runner, Playwright, axe-core, TypeScript, GitHub Actions, CodeQL and dynamic security checks.

**Evidence:** [README and boundaries](https://github.com/kaustubhdua/Satark/blob/main/README.md), [API requirements](https://github.com/kaustubhdua/Satark/blob/main/firstlight-api-requirements.txt), [web package.json](https://github.com/kaustubhdua/Satark/blob/main/web/package.json), [Android project](https://github.com/kaustubhdua/Satark/tree/main/android), [local-AI requirements](https://github.com/kaustubhdua/Satark/blob/main/requirements-local-ai.txt).

### 5. JIIT Youth Club — [repository](https://github.com/kaustubhdua/JYC-Website2)

**Core/runtime**
- JavaScript (JSX), React 19/React DOM, React Router 7 and Vite 8.
- Supabase JavaScript client for data and auth, with TypeScript Supabase Edge Functions; PostgreSQL with Row Level Security is the data platform.
- OGL/WebGL for GPU-accelerated visual effects, GSAP and Motion for animation, @hugeicons/react plus @hugeicons/core-free-icons for interface iconography.

**Build/quality**
- Sharp for responsive image derivatives and media optimisation.
- Playwright for browser and visual-route QA; GitHub Actions for CI, CodeQL and quality workflows.

**Attribution:** the public README credits the site to Aanya Goel and Kaustubh Dua.

**Evidence:** [README architecture and credits](https://github.com/kaustubhdua/JYC-Website2/blob/main/README.md), [package.json](https://github.com/kaustubhdua/JYC-Website2/blob/main/package.json), [CI workflows](https://github.com/kaustubhdua/JYC-Website2/tree/main/.github/workflows).

### 6. Saathi — [repository](https://github.com/kaustubhdua/Saathi)

**Core/runtime**
- Python 3.11, FastAPI, Starlette, Uvicorn, Pydantic Settings, HTTPX, python-dotenv, python-multipart, WebSockets and Vosk.
- Tesseract OCR (including Hindi/English language data), eSpeak NG and FFmpeg are installed as OS-level tools in the Docker image, not Python packages.
- Next.js 16, React 19/React DOM, TypeScript, Motion, OGL and lucide-react power the web interface.
- Streamlit for the separate judge/demo interface.
- Supabase SSR/JS packages are present for optional integration; persistent household memory and production persistence remain separately gated.

**Optional / integration**
- Ollama with the Qwen 2.5 7B model for local reasoning.
- Sarvam speech/document services and Exotel AgentStream telephony paths are provider-gated; they are not the API-key-free default.

**Build/quality**
- ESLint, TypeScript, pytest, Docker and GitHub Actions.

**Evidence:** [README and implementation boundaries](https://github.com/kaustubhdua/Saathi), [backend requirements](https://github.com/kaustubhdua/Saathi/blob/main/backend/requirements.txt), [frontend package.json](https://github.com/kaustubhdua/Saathi/blob/main/frontend/package.json), [local AI Compose file](https://github.com/kaustubhdua/Saathi/blob/main/docker-compose.local-ai.yml), [Dockerfile with OCR/audio tools](https://github.com/kaustubhdua/Saathi/blob/main/Dockerfile).

## The portfolio application itself

The portfolio is a React 19 application with a custom Node/esbuild build pipeline, React Icons, custom WebGL shaders/voxel renderer, CSS-driven responsive worlds and animations, ESLint, Playwright browser tests and GitHub Actions verification. Its WebGL renderer is custom code; do not label it as Three.js unless a direct runtime dependency is added.

**Evidence:** [package.json](https://github.com/kaustubhdua/Portfolio-/blob/main/package.json), [voxel renderer](https://github.com/kaustubhdua/Portfolio-/blob/main/src/lib/voxel/renderer.js), [shader pipeline](https://github.com/kaustubhdua/Portfolio-/blob/main/src/lib/voxel/shaders.js), [browser tests](https://github.com/kaustubhdua/Portfolio-/blob/main/tests/e2e.mjs).

## Presentation rules

1. Keep the profile's recurring core toolkit concise; do not repeat every project dependency as a global skill.
2. Show the project-specific stack beside the project or in its case study, and link to this audit for the full evidence trail.
3. Keep optional, prepared, and externally hosted integrations labelled as such.
4. Do not turn build tools, CI actions, transitive packages, or external services into claims of production runtime expertise.
5. Update this ledger whenever a featured project's manifests or implementation change.


## Source verification record — 30 December 2026

The six project entries were checked against default-branch code, manifests and READMEs. Main changes since November: RideForge moved from a C++ API to Supabase, SATARK Sentinel removed its Streamlit app and external telemetry adapter, and JIIT Toppers moved to its organisation repository. This is a dependency-and-source audit, not a claim that every optional integration is deployed or every declared dependency is exercised at runtime.

A package in a manifest is not automatically a live integration: prepared backends, optional AI, external providers, local OS packages, demo/test-only tools and unverified deployment boundaries are called out where applicable.
