/**
 * Identity and copy. Everything here comes from the public GitHub profile and
 * profile README of kaustubhdua, the owner's public LinkedIn posts and certificates, and
 * facts the owner stated directly (graduation year 2029 and campus roles).
 * Nothing is invented: when something is not published (grades, scores, rankings) it is left out.
 */
export const profile = {
  // Four edited posts are ready; expose the static blog and its RSS feed.
  blogEnabled: true,
  name: 'Kaustubh Dua',
  kicker: 'ECM student · JIIT Noida',
  role: 'Software Engineering Student · Full-Stack & Applied AI',
  intro:
    'I build full-stack software and applied-AI systems, with a focus on backend reliability, useful data workflows and interfaces people can actually use. I founded JIIT Toppers, a live website and Android app for students, and have seven merged pull requests in open-source projects. Open to paid summer 2027 internships.',
  stack: ['Python', 'TypeScript', 'React', 'FastAPI', 'PostgreSQL', 'OR-Tools'],
  program: 'Electronics & Computer Engineering (ECM)',
  institution: 'Jaypee Institute of Information Technology (JIIT), Noida',
  graduation: '2029',
  year: '2nd year of a 4-year course',
  /** What the owner is looking for. Chosen from the public profile: backend and full-stack work with AI and data. */
  openTo: 'Paid software engineering internships for summer 2027, in full-stack, backend and applied AI.',
  about: [
    'I’m an Electronics & Computer Engineering student at JIIT Noida, focused on software engineering, full-stack product development and applied AI.',
    'I like turning messy workflows into dependable tools: clear APIs, careful data handling, usable interfaces and tests that cover failure paths.',
  ],
  motto: 'Build thoughtfully. Verify everything.',
  /** What the owner founded or is building, as stated by the owner. AtithiWorks source is private, so it has no link. */
  ventures: [
    {
      org: 'JIIT Toppers',
      full: 'Student developer organisation',
      role: 'Founder and website builder',
      note: 'A student-run organisation with public repositories. I lead its live website and Android app for JIIT students, with three student contributors. Independent; not an official JIIT service.',
      links: [
        { label: 'Live site', url: 'https://jiit-toppers.vercel.app' },
        { label: 'GitHub', url: 'https://github.com/Jiit-toppers' },
      ],
    },
    {
      org: 'AtithiWorks',
      full: 'Technology for food businesses',
      role: 'Building now · early prototypes',
      note: 'Websites and everyday tools for Indian restaurants and sweet shops. The current prototypes use sample businesses and sample data.',
      links: [],
    },
  ],
  /** Selected campus leadership roles most relevant to software engineering and open source. */
  roles: [
    {
      org: 'Nexus Spring of Code (NSoC)',
      full: 'Open-source program',
      role: 'Campus Ambassador · Winter Edition 2026 · Oct 2026 – 15 Jan 2027',
      note: 'Part of the Outreach & Relations team, encouraging more students to start contributing to open source.',
      url: 'https://www.nsoc.in/',
    },
    {
      org: 'JIIT Youth Club (JYC) · Tech Vertical',
      full: 'JIIT Noida',
      role: 'Member, Tech and Management team',
      note: 'Built and iterated the club’s public website for its clubs, events, gallery and recruitment experience.',
      url: 'https://github.com/kaustubhdua/JYC-Website2',
    },
  ],
  openSource: [
    { number: 1156, title: 'PostgreSQL 18 local volume compatibility', note: 'Aligned the managed local volume mount with the PostgreSQL 18 image contract and added regression coverage.', url: 'https://github.com/lemma-work/lemma-platform/pull/1156' },
    { number: 1136, title: 'GitHub webhook event identity and idempotency', note: 'Preserved push-event identity and distinguished check-suite rerequests from webhook redeliveries.', url: 'https://github.com/lemma-work/lemma-platform/pull/1136' },
    { number: 1128, title: 'Bundle sidecar path containment', note: 'Prevented file and JSON sidecar references from escaping their resource directory, including symlink paths.', url: 'https://github.com/lemma-work/lemma-platform/pull/1128' },
    { number: 1155, title: 'Podman function-sandbox tmpfs compatibility', note: 'Removed Docker-specific tmpfs ownership options rejected by Podman while preserving a writable private cache.', url: 'https://github.com/lemma-work/lemma-platform/pull/1155' },
    { number: 1125, title: 'Python SDK auth-refresh error handling', note: 'Handled malformed and non-object error payloads without leaking unhelpful exceptions.', url: 'https://github.com/lemma-work/lemma-platform/pull/1125' },
    { number: 1124, title: 'JSONC unterminated-comment diagnostics', note: 'Added location-aware parser errors and regression coverage for unterminated block comments.', url: 'https://github.com/lemma-work/lemma-platform/pull/1124' },
    { number: 15989, project: 'Open Food Facts', title: 'Broken guide links fixed', note: 'Repaired guide links in the Open Food Facts server documentation.', url: 'https://github.com/openfoodfacts/openfoodfacts-server/pull/15989' },
  ],
  /**
   * Dated milestones for the Quest Log. Every entry comes from facts already published above or
   * stated by the owner; no results are claimed. `start`/`end` are ISO dates: the state is worked out
   * from them at runtime, and an entry with no `start` is the open next checkpoint.
   */
  questLog: [
    { id: 'jiit', when: '2025', start: '2025-08-01', end: '2025-08-01', title: 'Started at JIIT Noida', note: 'Began the Electronics & Computer Engineering course, Class of 2029.' },
    { id: 'sih', when: '24–25 Aug 2026', start: '2026-08-24', end: '2026-08-25', title: 'Smart India Hackathon, internal round', note: 'Took part at JIIT Noida with AkashChalak, an air-quality mapping prototype.' },
    { id: 'nsoc', when: 'Oct 2026 – 15 Jan 2027', start: '2026-10-15', end: '2027-01-15', title: 'NSoC Campus Ambassador', note: 'Outreach & Relations team, Nexus Spring of Code Winter Edition 2026.' },
    { id: 'jai', when: '30–31 Oct 2026', start: '2026-10-30', end: '2026-10-31', title: 'JAI 2026, Jaypee Agentic AI Hackathon', note: 'Worked on CyberSentinel, a tool for studying network traffic records.' },
    { id: 'next', when: 'Summer 2027', start: null, end: null, title: 'Internship checkpoint', note: 'Open to paid full-stack, backend and applied AI internships.' },
  ],
  openSourceArchive: 'https://github.com/lemma-work/lemma-platform/pulls?q=is%3Apr+is%3Amerged+author%3Akaustubhdua',
  links: {
    github: 'https://github.com/kaustubhdua',
    email: 'kaustubhdua1991@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kaustubh-dua-2b5a76416',
    resume: '/Kaustubh-Dua-Resume.pdf',
  },
};

/** Navigation and section registry. `label` is the thematic name, `hint` the plain-language one. */
/** Quest Log state for one entry at `now`: done, active, or next (no start date yet). */
export const questState = (item, now = new Date()) => {
  if (!item.start) return 'next';
  const start = new Date(`${item.start}T00:00:00+05:30`);
  const end = new Date(`${item.end}T23:59:59+05:30`);
  if (now > end) return 'done';
  return now >= start ? 'active' : 'locked';
};

export const sections = [
  { id: 'spawn', label: 'Home', short: 'Home', hint: 'Spawn Point', sprite: 'torch' },
  { id: 'forge', label: 'Projects', short: 'Projects', hint: 'The Forge', sprite: 'anvil' },
  { id: 'profile', label: 'About', short: 'About', hint: 'Character Profile', sprite: 'head' },
  { id: 'inventory', label: 'Skills', short: 'Skills', hint: 'Inventory', sprite: 'chest' },
  { id: 'advancements', label: 'Highlights', short: 'Highlights', hint: 'Technical Milestones', sprite: 'star' },
  { id: 'world', label: 'Focus', short: 'Focus', hint: 'World Map', sprite: 'map' },
  { id: 'contact', label: 'Contact', short: 'Contact', hint: 'Ender Chest', sprite: 'ender' },
];
