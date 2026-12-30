/**
 * Fifteen core skills with direct repository evidence. The inventory is curated,
 * not a dump of every library or language encountered in side projects.
 */
export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    items: [
      { id: 'python', name: 'Python', icon: 'SiPython', used: 'The Saathi and SATARK Sentinel APIs, and the BharatSim worker.', evidence: [{ label: 'SATARK Sentinel API', url: 'https://github.com/kaustubhdua/Satark/blob/main/firstlight_api.py' }, { label: 'Saathi API', url: 'https://github.com/kaustubhdua/Saathi/blob/main/backend/app/main.py' }] },
      { id: 'typescript', name: 'TypeScript', icon: 'SiTypescript', used: 'Application and database-access code in JIIT Toppers, and the RideForge API.', evidence: [{ label: 'JIIT Toppers per-student access', url: 'https://github.com/Jiit-toppers/web/blob/main/lib/db/as-student.ts' }, { label: 'RideForge Edge Function', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/supabase/functions/rideforge-api/index.ts' }] },
      { id: 'javascript', name: 'JavaScript', icon: 'SiJavascript', used: 'This portfolio, the JYC website and browser test tooling.', evidence: [{ label: 'Portfolio React entry', url: 'https://github.com/kaustubhdua/Portfolio-/blob/main/src/main.jsx' }, { label: 'JIIT Toppers privacy tests', url: 'https://github.com/Jiit-toppers/web/blob/main/e2e/privacy.spec.mjs' }] },
      { id: 'cpp', name: 'C++', icon: 'SiCplusplus', used: 'The original RideForge routing and dispatch engine, kept as a tested baseline.', evidence: [{ label: 'RideForge application', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/main.cpp' }, { label: 'RideForge tests', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/tests.cpp' }] },
      { id: 'sql', name: 'SQL', glyph: 'SQL', used: 'Transactional functions, versioned migrations and row-level access rules in RideForge and JIIT Toppers.', evidence: [{ label: 'RideForge backend migration', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/supabase/migrations/20261113235610_supabase_native_backend.sql' }, { label: 'RideForge dispatch tests', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/supabase/tests/dispatch_offer_transactions.sql' }] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { id: 'react', name: 'React', icon: 'SiReact', used: 'Interfaces in JIIT Toppers, RideForge, Saathi and the JYC website.', evidence: [{ label: 'RideForge React app', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/web/src/App.tsx' }, { label: 'Saathi page entry', url: 'https://github.com/kaustubhdua/Saathi/blob/main/frontend/app/page.tsx' }] },
      { id: 'nextjs', name: 'Next.js', icon: 'SiNextdotjs', used: 'JIIT Toppers, SATARK Sentinel and the Saathi interface.', evidence: [{ label: 'JIIT Toppers application', url: 'https://github.com/Jiit-toppers/web/tree/main/app' }, { label: 'Saathi page entry', url: 'https://github.com/kaustubhdua/Saathi/blob/main/frontend/app/page.tsx' }] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { id: 'fastapi', name: 'FastAPI', icon: 'SiFastapi', used: 'The Saathi, SATARK Sentinel and BharatSim APIs.', evidence: [{ label: 'Saathi API entry', url: 'https://github.com/kaustubhdua/Saathi/blob/main/backend/app/main.py' }, { label: 'SATARK Sentinel API', url: 'https://github.com/kaustubhdua/Satark/blob/main/firstlight_api.py' }] },
      { id: 'supabase', name: 'Supabase', icon: 'SiSupabase', used: 'Authentication, row-level security and Edge Functions in RideForge and the JYC website.', evidence: [{ label: 'RideForge backend design', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/SUPABASE_BACKEND.md' }, { label: 'JYC Edge Functions', url: 'https://github.com/kaustubhdua/JYC-Website2/tree/main/supabase/functions' }] },
    ],
  },
  {
    id: 'data',
    title: 'Data & Systems',
    items: [
      { id: 'postgres', name: 'PostgreSQL', icon: 'SiPostgresql', used: 'Relational persistence, versioned migrations and access rules in JIIT Toppers and RideForge.', evidence: [{ label: 'JIIT Toppers schema', url: 'https://github.com/Jiit-toppers/web/blob/main/prisma/schema.prisma' }, { label: 'RideForge release evidence', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/docs/RELEASE_READINESS_EVIDENCE.md' }] },
      { id: 'ortools', name: 'OR-Tools', glyph: 'OR', used: 'Capacity-constrained collection routes in Smart Waste.', evidence: [{ label: 'Smart Waste route solver', url: 'https://github.com/kaustubhdua/smart_waste_project/blob/main/person4_optimization.py' }, { label: 'Smart Waste optimisation tests', url: 'https://github.com/kaustubhdua/smart_waste_project/blob/main/tests/test_optimization.py' }] },
      { id: 'webgl', name: 'WebGL', glyph: 'GL', used: 'The custom voxel renderer, lighting and shader pipeline that power this portfolio.', evidence: [{ label: 'Portfolio renderer', url: 'https://github.com/kaustubhdua/Portfolio-/blob/main/src/lib/voxel/renderer.js' }, { label: 'Portfolio shaders', url: 'https://github.com/kaustubhdua/Portfolio-/blob/main/src/lib/voxel/shaders.js' }] },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { id: 'github', name: 'GitHub Actions', icon: 'SiGithubactions', used: 'Build and verification workflows across selected projects.', evidence: [{ label: 'Saathi CI workflow', url: 'https://github.com/kaustubhdua/Saathi/blob/main/.github/workflows/ci.yml' }, { label: 'SATARK Sentinel release gate', url: 'https://github.com/kaustubhdua/Satark/blob/main/.github/workflows/release-gate.yml' }] },
      { id: 'playwright', name: 'Playwright', glyph: 'PW', used: 'Browser regression and responsive interaction checks in this portfolio and JIIT Toppers.', evidence: [{ label: 'Portfolio browser suite', url: 'https://github.com/kaustubhdua/Portfolio-/blob/main/tests/e2e.mjs' }, { label: 'JIIT Toppers browser tests', url: 'https://github.com/Jiit-toppers/web/tree/main/e2e' }] },
      { id: 'docker', name: 'Docker', icon: 'SiDocker', used: 'Containerised local development and service delivery in SATARK Sentinel and RideForge.', evidence: [{ label: 'SATARK Sentinel Dockerfile', url: 'https://github.com/kaustubhdua/Satark/blob/main/Dockerfile.firstlight-api' }, { label: 'RideForge Dockerfile', url: 'https://github.com/kaustubhdua/Smart_bike_taxi_platform/blob/main/backend/Dockerfile' }] },
    ],
  },
];
