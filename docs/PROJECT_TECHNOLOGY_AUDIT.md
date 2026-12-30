# Project technology audit

> Scope: the six selected projects, the five listed under More builds and founder work, shown on the GitHub profile and the portfolio, plus the portfolio application itself. This is a source-backed inventory, not a list of technologies inferred from project titles.

## How to read this inventory

- **Core/runtime** means a language, framework, service, database, or library directly used by the current implementation.
- **Build/quality** means a direct development, test, packaging, static-analysis, or CI dependency. It is not presented as a production runtime dependency.
- **Optional / integration** means the code or configuration supports the technology, but it is gated, locally installed, or not required for the default path.
- **External service** means a provider or protocol the application calls; it is not a library dependency.
- Transitive packages are intentionally omitted. A dependency appearing in a manifest does not by itself prove a production deployment or live provider integration.

## Featured projects

### 1. RideForge — [repository](https://github.com/kaustubhdua/Smart_bike_taxi_platform)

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

### 2. Smart Waste — [repository](https://github.com/kaustubhdua/smart_waste_project)

**Core/runtime**
- Python, FastAPI, Uvicorn, SQLAlchemy, Psycopg 3, Pydantic Settings, HTTPX and python-multipart.
- PostgreSQL/PostGIS, Alembic migrations and Google OR-Tools for capacity-constrained route optimisation; OSRM is the road-distance/geometry provider.
- pandas, NumPy, scikit-learn, Random Forest and joblib for time-aware feature preparation and the optional fill-level forecast.
- Streamlit, Folium and streamlit-folium for the standalone data/operations demo; HTTPX, python-multipart and Pydantic Settings support the API configuration/request layer.
- The operator/driver web views are plain HTML/CSS/JavaScript with service-worker support, not a React application.
- Docker Compose for local full-stack orchestration.

**Build/quality**
- pytest, Playwright browser tests, GitHub Actions and CodeQL.

**Evidence:** [README architecture](https://github.com/kaustubhdua/smart_waste_project), [backend requirements](https://github.com/kaustubhdua/smart_waste_project/blob/main/backend/requirements.txt), [Streamlit requirements](https://github.com/kaustubhdua/smart_waste_project/blob/main/requirements.txt), [web source directory](https://github.com/kaustubhdua/smart_waste_project/tree/main/web), [CI](https://github.com/kaustubhdua/smart_waste_project/tree/main/.github/workflows).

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

### 5. GenomeGuard — [repository](https://github.com/kaustubhdua/GenomeGuard)

**Core/runtime:** Python, Starlette, Uvicorn, NumPy, cryptography, PyJWT and Psycopg 3; SQLite locally and PostgreSQL with Row Level Security for durable deployments; a plain JavaScript interface.

**Optional research/development:** msprime for synthetic population genetics, pandas, scikit-learn and joblib for ML experiments, openpyxl for reference data.

**Build/quality:** pytest, Ruff, Playwright, CodeQL, dependency audit and GitHub Actions.

**Boundary:** research prototype evaluated on synthetic donors. FHIR R4 exports and the Beacon v2-style endpoint are experiments, not full conformance. All rights reserved.

**Evidence:** [README scope and limitations](https://github.com/kaustubhdua/GenomeGuard/blob/main/README.md), [pyproject.toml](https://github.com/kaustubhdua/GenomeGuard/blob/main/pyproject.toml), [comparative evaluation](https://github.com/kaustubhdua/GenomeGuard/blob/main/docs/cumulative-eval.md), [migrations](https://github.com/kaustubhdua/GenomeGuard/tree/main/backend/migrations).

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

## More builds

### 7. PatchPilot — [repository](https://github.com/kaustubhdua/PatchPilot)

**Core/runtime**
- Python 3.11+, FastAPI, Pydantic and Uvicorn.
- A lightweight vanilla HTML/CSS/JavaScript workbench; no React framework or LLM dependency is required for the deterministic MVP.
- Hatchling for Python package builds.

**Build/quality**
- HTTPX, pytest and Ruff; Docker for the container image; GitHub Actions for CI/security workflows; Node.js syntax validation for the browser workbench.

**Evidence:** [README](https://github.com/kaustubhdua/PatchPilot), [pyproject.toml](https://github.com/kaustubhdua/PatchPilot/blob/main/pyproject.toml), [Dockerfile](https://github.com/kaustubhdua/PatchPilot/blob/main/Dockerfile), [CI workflow](https://github.com/kaustubhdua/PatchPilot/blob/main/.github/workflows/ci.yml).

### 8. NIRDHOOM — source repository private

**Core/runtime**
- TypeScript, React 19/React DOM, Vite 8 and Tailwind CSS 4.
- Supabase JS, PostgreSQL, PostGIS and Row Level Security for application data and access control.
- Leaflet for field maps; Three.js for selected 3D workspaces; Motion, lucide-react, Hugeicons and canvas-confetti for interface/interaction elements.
- Python FastAPI dispatch microservice, HTTPX and Google OR-Tools for vehicle/machine scheduling. The service has a deterministic local fallback.
- Vercel serverless API routes and PWA/service-worker support.

**Build/quality**
- TypeScript compiler, Oxlint, Node's built-in test runner and GitHub Actions.

**Evidence:** the source repository is private, so an outside reader cannot check this entry.

### 9. Infracis — [repository](https://github.com/kaustubhdua/infracis)

**Active application:** Next.js 16, React 19, TypeScript, Tailwind CSS 3, Leaflet, react-markdown and remark-gfm. The current frontend API routes are the active API path.

**Prepared but not connected backend:** a separate FastAPI service with HTTPX, Pydantic, Pydantic Settings, Redis and Uvicorn exists in backend; it is not the active frontend backend and has not been deployed.

**External services / optional:** Nominatim, Overpass, Open-Meteo, NASA GIBS and optional server-side Groq interpretation. Vitest is used for tests.

**Evidence:** [README implementation status and proposed-vs-active boundary](https://github.com/kaustubhdua/infracis), [package.json](https://github.com/kaustubhdua/infracis/blob/main/package.json), [backend requirements](https://github.com/kaustubhdua/infracis/blob/main/backend/requirements.txt).

### 10. Akash Chalak — [repository](https://github.com/kaustubhdua/Akash-Chalak)

**Core/runtime:** Python, FastAPI, Uvicorn, Pydantic, SQLAlchemy, Psycopg, NumPy, scikit-learn/DBSCAN, xarray, netCDF4, Rasterio, GeoPandas, Earth Engine API and CDS API. The README documents a React + Leaflet map interface.

**Optional/integration:** PostgreSQL/TimescaleDB persistence is optional. TensorFlow appears in backend requirements, but the README describes the active fallback as deterministic and the current hotspot path as scikit-learn DBSCAN; do not claim a trained TensorFlow model without implementation and test evidence.

**Evidence:** [README](https://github.com/kaustubhdua/Akash-Chalak), [backend requirements](https://github.com/kaustubhdua/Akash-Chalak/blob/main/backend/requirements.txt).

### 11. Adapt AI — [repository](https://github.com/kaustubhdua/adapt-ai)

**Core/runtime:** Python, FastAPI, Uvicorn, Ollama Python client, psutil and GPUtil; nvidia-smi is used as a Linux NVIDIA telemetry fallback. The UI uses vanilla JavaScript, HTML/CSS, Tailwind via CDN and Chart.js.

**Runtime boundary:** model inference is local through Ollama; model weights are downloaded separately. The project README credits the team and identifies the multi-contributor nature of the work.

**Evidence:** [README stack and attribution](https://github.com/kaustubhdua/adapt-ai/blob/master/README.md), [requirements](https://github.com/kaustubhdua/adapt-ai/blob/master/requirements.txt).

## Founder work

### JIIT Toppers — [repository](https://github.com/Jiit-toppers/web)

**Core/runtime:** Next.js 16, React 19, TypeScript, Prisma 6, PostgreSQL (Neon) with Row Level Security, Neon Auth, Zod 4, Three.js, Motion, PDF.js, lucide-react and WebLLM for an optional on-device model.

**Companion apps:** a Chromium/Firefox browser add-on in plain JavaScript, and an Android app that opens the live site full screen (Trusted Web Activity).

**Build/quality:** Node.js built-in test runner, Playwright, ESLint, TypeScript, Prisma schema validation, and GitHub Actions for CI, deploy checks and backup verification.

**Boundary:** independent student project, not an official JIIT service. The source is public to read under a proprietary licence.

**Evidence:** [README](https://github.com/Jiit-toppers/web/blob/main/README.md), [package.json](https://github.com/Jiit-toppers/web/blob/main/package.json), [schema](https://github.com/Jiit-toppers/web/blob/main/prisma/schema.prisma), [security posture](https://github.com/Jiit-toppers/web/blob/main/docs/security-posture.md).

### AtithiWorks

In development. The source is private, so no technology claims are made here.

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

The eleven project entries were checked against default-branch code, manifests and READMEs. Main changes since November: RideForge moved from a C++ API to Supabase, SATARK Sentinel removed its Streamlit app and external telemetry adapter, Infracis moved to Next.js 16 and React 19, and JIIT Toppers moved to its organisation repository. This is a dependency-and-source audit, not a claim that every optional integration is deployed or every declared dependency is exercised at runtime.

A package in a manifest is not automatically a live integration: prepared backends, optional AI, external providers, local OS packages, demo/test-only tools and unverified deployment boundaries are called out where applicable.
