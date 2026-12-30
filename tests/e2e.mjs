/**
 * Browser tests against a running preview server (npm run preview) of the production build.
 *
 *   npm run build && npm run preview &
 *   npm run test:e2e
 *
 * BASE_URL        page to test (default http://localhost:4173/)
 * PLAYWRIGHT_MODULE / PW_CHROMIUM  optional overrides for non-standard installs
 */
import { profile } from '../src/data/profile.js';
import { projects } from '../src/data/projects.js';
import { tips, splashes } from '../src/data/biomes.js';
const featuredProjects = projects.filter((project) => project.flagship);
const featuredCount = featuredProjects.length;
const projectsWithoutLiveDemo = featuredProjects.filter((project) => !project.live).length;
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/';
// Software WebGL (SwiftShader) lets the 3D world run on machines without a GPU, such as CI.
const glBrowser = await chromium.launch({
  ...(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {}),
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
// The rest of the suite runs on a normal browser: forcing software rendering slows the CSS scenes down.
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
// Chrome's own notes about software rendering are not site problems.
const GL_NOISE = /GL Driver Message|GroupMarkerNotSet|software WebGL|GPU stall/;
const results = [];
const errors = [];
const ok = (name, pass, detail = '') => results.push({ pass: Boolean(pass), name, detail });

async function plainContext(opts) {
  const ctx = await browser.newContext(opts);
  await ctx.addInitScript(() => localStorage.setItem('portfolio-3d', 'off'));
  return ctx;
}

async function open({ threed = false, ...opts } = {}) {
  // Software WebGL is slow and would starve the timing-based tests below, so only the 3D tests turn it on.
  const ctx = threed ? await glBrowser.newContext({ viewport: { width: 1440, height: 900 }, ...opts }) : await plainContext({ viewport: { width: 1440, height: 900 }, ...opts });
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type()) && !GL_NOISE.test(m.text())) errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
  await page.goto(BASE);
  return [ctx, page];
}

// First visit: boot screen, entry loader, skip.
{
  const [ctx, page] = await open();
  await page.waitForSelector('#root > *', { state: 'attached', timeout: 10000 });
  // the static boot screen fades out for a few hundred ms after the app mounts, then leaves the DOM
  await page.waitForSelector('#boot', { state: 'detached', timeout: 3000 }).catch(() => {});
  ok('static boot screen is removed once the app mounts', (await page.locator('#boot').count()) === 0);
  ok('portfolio content is visible immediately on first visit', await page.locator('.hero-name').isVisible() && await page.locator('.hero-role').isVisible());
  ok('standard entry has no blocking title screen', (await page.locator('.title-screen').count()) === 0);
  ok('hero provides direct About and Projects navigation', (await page.locator('a[href="#profile"]').count()) >= 1 && (await page.locator('a[href="#forge"]').count()) >= 1);

  await page.keyboard.press('Escape');
  await page.waitForSelector('.loader', { state: 'detached', timeout: 3000 });
  ok('entry loader skips with Escape', true);
  await page.waitForTimeout(1800);
  ok('hero name revealed', await page.evaluate(() => getComputedStyle(document.querySelector('.letter')).opacity === '1'));

  for (const link of await page.locator('.nav-link').all()) {
    const href = await link.getAttribute('href');
    const id = href.slice(1);
    await link.click();
    await page.waitForTimeout(1300);
    const top = await page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
    const current = await page.locator('.nav-link[aria-current="location"]').getAttribute('href');
    ok(`nav ${id}: section in place and marked current`, Math.abs(top) < 90 && current === href, `top=${top}`);
  }

  const firstFeaturedProject = featuredProjects[0];
  const trigger = page.getByRole('button', { name: `Case study: ${firstFeaturedProject.name}` });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await page.waitForTimeout(600);
  ok('case study dialog opens', await page.evaluate(() => document.querySelector('dialog.dialog').open));
  ok('dialog locks body scroll', await page.evaluate(() => document.body.classList.contains('modal-open')));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  ok('Escape closes dialog', !(await page.evaluate(() => document.querySelector('dialog.dialog').open)));
  ok('focus returns to the trigger', await page.evaluate((name) => document.activeElement?.getAttribute('aria-label') === `Case study: ${name}`, firstFeaturedProject.name));

  await page.locator('#forge').scrollIntoViewIfNeeded();
  await page.locator('#forge .filters button').first().waitFor({ state: 'visible' });
  const biomeFilter = page.locator('#forge .filters button').nth(1);
  await biomeFilter.click();
  await page.waitForFunction((expectedFeaturedCount) => {
    const selected = document.querySelectorAll('#forge .filters button[aria-pressed="true"]');
    const cards = document.querySelectorAll('#forge .card');
    return selected.length === 1 && cards.length > 0 && cards.length < expectedFeaturedCount;
  }, featuredCount);
  ok('engineering-focus filter narrows cards to the selected category', await page.locator('#forge .card').count() > 0 && await page.locator('#forge .card').count() < featuredCount && await page.locator('#forge .filters button[aria-pressed="true"]').count() === 1);
  await page.locator('#forge .filters').getByRole('button', { name: 'All projects' }).click();
  await page.waitForTimeout(300);
  ok(`${featuredCount} curated featured projects shown without empty placeholder cards`, (await page.locator('#forge .card').count()) === featuredCount && (await page.locator('#forge .card-soon').count()) === 0);
  ok('selected project cards avoid generic flagship badges', (await page.locator('#forge .flagship-tag').count()) === 0);
  const unselectedNames = ['Akash Chalak', 'AkashChalak', 'Adapt AI', 'JIIT Toppers', 'JIIT Youth Club 128', 'JYC Website', 'GitGlobe', 'NIRDHOOM', 'PatchPilot'];
  const featuredNames = ['GenomeGuard', 'RideForge', 'Smart Waste', 'BharatSim', 'SATARK Sentinel', 'Saathi'];
  ok('loading tips reinforce the six selected flagship projects', featuredNames.every((name) => tips.some((tip) => tip.toLowerCase().includes(name.toLowerCase()))) && [...tips, ...splashes].every((message) => unselectedNames.every((name) => !message.toLowerCase().includes(name.toLowerCase()))));
  for (const [index, project] of featuredProjects.entries()) {
    const image = page.locator('#forge .card').nth(index).locator('.card-media img');
    await image.scrollIntoViewIfNeeded();
    await image.waitFor({ state: 'visible' });
    const loaded = await image.evaluate((element) => element.complete && element.naturalWidth > 0);
    ok(`project artwork loads for ${project.name}`, loaded);
  }

  ok('project section does not expose a second uncurated experiment grid', (await page.locator('#forge .explored-grid').count()) === 0);
  const metricValues = (await page.locator('.stat-num').allTextContents()).map((value) => value.trim());
  ok('at-a-glance metrics are three static, single values', metricValues.length === 3 && metricValues.every((value) => /^\d+$/.test(value)));
  ok('technical skills are curated to 15 core technologies', (await page.locator('#inventory .slot').count()) === 15);

  // Every featured case study must open, identify the selected project, and expose its real repository.
  for (const project of featuredProjects) {
    await page.getByRole('button', { name: `Case study: ${project.name}` }).click();
    const dialog = page.locator('dialog.dialog');
    await dialog.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
    const caseTitle = (await dialog.locator('#case-title').innerText()).trim().toLowerCase();
    ok(`case study opens for ${project.name}`, await dialog.isVisible() && caseTitle === project.name.trim().toLowerCase());
    const caseHeadings = (await dialog.locator('.case-h').allTextContents()).map((value) => value.trim());
    ok(`case study prioritises contribution and current status for ${project.name}`, caseHeadings.includes('My role & contribution') && (await dialog.locator('.status').count()) === 1);
    ok(`case study has native dialog labelling for ${project.name}`, (await dialog.getAttribute('aria-labelledby')) === 'case-title' && (await dialog.getAttribute('aria-describedby')) === 'case-summary');
    const repositoryHref = await dialog.locator('.dialog-actions a').first().getAttribute('href');
    ok(`case study links to the correct repository for ${project.name}`, repositoryHref === project.repo);
    if (project.live) {
      const liveHref = await dialog.locator('.dialog-actions a').nth(1).getAttribute('href');
      ok(`live demo is shown for ${project.name}`, liveHref === project.live);
    }
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('dialog.dialog')?.open, null, { timeout: 3000 });
  }

  await page.getByRole('button', { name: 'FastAPI' }).click();
  ok('inventory info panel updates', (await page.locator('.info-name').innerText()).toUpperCase() === 'FASTAPI');

  ok('email link present', (await page.locator('a[href^="mailto:"]').count()) >= 1);
  const resumeTrigger = page.getByRole('button', { name: 'Resume — coming soon' });
  await resumeTrigger.click();
  ok('resume action opens a coming-soon dialog', await page.getByRole('dialog', { name: 'Resume coming soon' }).isVisible());
  ok('resume action does not expose a PDF download', (await page.locator('a[download][href$=".pdf"]').count()) === 0);
  ok('resume action is absent from direct PDF links', (await page.locator('a[href*="Kaustubh-Dua-Resume.pdf"]').count()) === 0);
  ok('personal WhatsApp contact route is not exposed', (await page.locator('a[href*="wa.me"]').count()) === 0);
  await page.keyboard.press('Escape');
  ok('resume notice closes with Escape and restores focus', !(await page.getByRole('dialog').count()) || !(await page.getByRole('dialog').isVisible()) && await resumeTrigger.evaluate((el) => document.activeElement === el));

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Resume: coming soon' }).click();
  ok('contact resume action opens the same coming-soon dialog', await page.getByRole('dialog', { name: 'Resume coming soon' }).isVisible());
  await page.getByRole('button', { name: 'Got it' }).click();

  await page.getByRole('button', { name: 'Open chat (shortcut: slash key)' }).click();
  await page.locator('#chat-input').fill('/resume');
  await page.locator('.chat-form button[type="submit"]').click();
  ok('portfolio chat explains resume is coming soon', await page.locator('.chat-log').getByText(/Resume: coming soon/i).count() === 1);
  await page.locator('#chat-input').fill('/contact');
  await page.locator('.chat-form button[type="submit"]').click();
  ok('portfolio chat exposes email and professional links only', (await page.locator('.chat-log a[href*="wa.me"]').count()) === 0 && (await page.locator('.chat-log').getByText(/WhatsApp/i).count()) === 0);
  await page.locator('#chat-panel').getByRole('button', { name: 'Close chat' }).click();

  await page.keyboard.press('Control+k');
  await page.getByRole('combobox', { name: 'Type a command or search' }).fill('resume');
  await page.getByRole('option', { name: 'Resume — coming soon' }).click();
  ok('command palette resume action opens the coming-soon dialog', await page.getByRole('dialog', { name: 'Resume coming soon' }).isVisible());
  await page.getByRole('button', { name: 'Got it' }).click();

  const sound = page.locator('.sound-toggle');
  ok('ambient sound is off by default', (await sound.getAttribute('aria-pressed')) === 'false');

  const badImages = await page.evaluate(async () => {
    const imgs = [...document.images];
    await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
    return imgs.filter((i) => !i.naturalWidth).map((i) => i.src);
  });
  ok('all images load', badImages.length === 0, badImages.join(','));
  const links = await page.evaluate(() => [...document.querySelectorAll('a[href^="http"]')].map((a) => ({ t: a.target, r: a.rel })));
  ok('external links open safely', links.every((l) => l.t === '_blank' && /noopener/.test(l.r)), `${links.length} links`);
  ok('no unnamed links or buttons', await page.evaluate(() => [...document.querySelectorAll('a,button')].every((e) => (e.innerText || '').trim() || e.getAttribute('aria-label'))));
  const dupes = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    return ids.filter((x, i) => ids.indexOf(x) !== i);
  });
  ok('no duplicate ids', dupes.length === 0, dupes.join(','));
  const seo = await page.evaluate(() => ({
    h1: document.querySelectorAll('h1').length,
    jsonld: document.querySelectorAll('script[type="application/ld+json"]').length,
    desc: Boolean(document.querySelector('meta[name=description]')),
  }));
  ok('one h1, meta description and structured data', seo.h1 === 1 && seo.desc && seo.jsonld === 1, JSON.stringify(seo));
  await ctx.close();
}

// Reduced motion: no intro, content visible, animations shortened, keyboard skip link works.
{
  const [ctx, page] = await open({ reducedMotion: 'reduce' });
  await page.waitForSelector('#root > *');
  ok('no entry loader with reduced motion', (await page.locator('.loader:not(.boot)').count()) === 0);
  ok('hero name visible immediately', await page.evaluate(() => getComputedStyle(document.querySelector('.letter')).opacity === '1'));
  await page.keyboard.press('Tab');
  ok('first Tab focuses the skip link', await page.evaluate(() => document.activeElement.classList.contains('skip-link')));
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  ok('skip link moves focus to the profile', await page.evaluate(() => document.activeElement.id === 'profile'));
  await ctx.close();
}

// Responsive sweep.
for (const w of [320, 360, 390, 768, 899, 900, 1024, 1280, 1920, 2560]) {
  const [ctx, page] = await open({ viewport: { width: w, height: w < 900 ? 800 : 900 }, reducedMotion: 'reduce' });
  await page.waitForSelector('#root > *');
  const m = await page.evaluate(() => {
    const d = document.documentElement;
    const nav = document.querySelector('.nav-list');
    const small = [...document.querySelectorAll('a,button')]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height < 40 && getComputedStyle(e).display !== 'inline' && !e.classList.contains('skip-link');
      })
      .map((e) => `${e.className}:${Math.round(e.getBoundingClientRect().height)}`);
    return { over: d.scrollWidth - d.clientWidth, navFits: nav.scrollWidth <= nav.parentElement.clientWidth + 1, small };
  });
  ok(`${w}px: no horizontal overflow`, m.over <= 0, `over=${m.over}`);
  ok(`${w}px: navigation fits`, m.navFits);
  ok(`${w}px: touch targets are at least 40px`, m.small.length === 0, m.small.slice(0, 3).join(' '));
  await ctx.close();
}

// Common Android portrait and phone-landscape viewports, including touch hit areas.
for (const [label, viewport] of [
  ['412x915 portrait', { width: 412, height: 915 }],
  ['915x412 landscape', { width: 915, height: 412 }],
]) {
  const [ctx, page] = await open({ viewport, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await page.waitForSelector('#root > *');
  const m = await page.evaluate(() => {
    const d = document.documentElement;
    const nav = document.querySelector('.nav-list');
    const small = [...document.querySelectorAll('a,button')]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height < 40 && getComputedStyle(e).display !== 'inline' && !e.classList.contains('skip-link');
      });
    return { over: d.scrollWidth - d.clientWidth, navFits: nav.scrollWidth <= nav.parentElement.clientWidth + 1, small: small.length };
  });
  ok(`${label}: no horizontal overflow`, m.over <= 0, `over=${m.over}`);
  ok(`${label}: navigation fits`, m.navFits);
  ok(`${label}: touch targets are at least 40px`, m.small === 0, `small targets=${m.small}`);
  await ctx.close();
}

// Contact links and the blog: professional routes, posts and RSS render and link back.
{
  const [ctx, page] = await open();
  await page.waitForSelector('#root > *', { state: 'attached', timeout: 10000 });
  ok('professional contact routes are available', (await page.locator('a[href^="mailto:"]').count()) >= 1 && (await page.locator('a[href*="linkedin.com/in/kaustubh-dua"]').count()) >= 1 && (await page.locator('a[href="https://github.com/kaustubhdua"]').count()) >= 1);
  ok('every external link opens safely', await page.evaluate(() => [...document.querySelectorAll('a[target="_blank"]')].every((a) => /noopener/.test(a.rel))));
  ok('profile shows the pixel avatar', await page.evaluate(() => { const i = document.querySelector('.avatar-img'); return !!i && i.complete && i.naturalWidth > 0; }));
  ok('selected campus leadership roles are listed', (await page.locator('.campus-roles li').count()) === 2 && await page.locator('.roles').getByText('Campus Ambassador').count() === 1 && await page.locator('.roles').getByText('JIIT Youth Club').count() === 1);
  ok('JIIT Toppers and AtithiWorks are shown as founder work, not as projects', (await page.locator('.ventures li').count()) === 2 && /JIIT Toppers[\s\S]*Founder[\s\S]*AtithiWorks/i.test(await page.locator('.ventures').innerText()) && !(await page.locator('#forge').innerText()).toLowerCase().includes('jiit') && (await page.locator('a[href*="kaustubhdua/atithi"]').count()) === 0);
  await page.locator('.open-source-panel').scrollIntoViewIfNeeded();
  await page.locator('.open-source-panel a[href*="lemma-work/lemma-platform/pull/"]').first().waitFor({ state: 'visible' });
  ok('three representative upstream open-source contributions are shown', (await page.locator('.open-source-panel a[href*="lemma-work/lemma-platform/pull/"]').count()) === 3 && (await page.locator('.open-source-count').innerText()).includes('07'));
  ok('all merged upstream contributions remain one click away', (await page.locator('.open-source-panel a[href*="lemma-work/lemma-platform/pulls?q="]').count()) === 1 && (await page.locator('.open-source-panel a[href*="openfoodfacts/openfoodfacts-server/pull/"]').count()) === 1);
  await page.locator('#advancements .adv-groups').scrollIntoViewIfNeeded();
  await page.locator('#advancements .adv-groups.unlocked').waitFor({ state: 'attached' });
  const highlightsText = await page.locator('#advancements').textContent();
  ok('technical highlights are curated to the job simulation and SQL coursework', (await page.locator('#advancements .adv').count()) === 2 && /JPMorgan Chase Software Engineering/.test(highlightsText) && /Introduction to Databases with SQL/i.test(highlightsText), highlightsText);
  ok('profile does not expose a professional-experience placeholder', (await page.locator('.experience').count()) === 0);
  await page.getByRole('button', { name: /How to explore/ }).first().click();
  await page.waitForTimeout(1300);
  ok('the rulebook opens as a dialog and shows the first spread', (await page.locator('dialog.rulebook[open] .book-page').count()) === 2 && (await page.locator('dialog.rulebook[open]').innerText()).toLowerCase().includes('moving'));
  await page.getByRole('button', { name: 'Next page' }).click();
  await page.waitForTimeout(400);
  ok('the rulebook turns to the next spread and mentions placing with E', (await page.locator('dialog.rulebook[open]').innerText()).includes('press E or F'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  ok('Escape closes the rulebook', (await page.locator('dialog.rulebook[open]').count()) === 0);
  ok('the Quest Log shows its checkpoints with cleared and open states', (await page.locator('.quest-log .rail-stop').count()) === profile.questLog.length && (await page.locator('.quest-log .is-done').count()) >= 2 && (await page.locator('.quest-log .is-next').count()) === 1);
  ok('the unfinished experience placeholder is gone', (await page.locator('.roles-soon').count()) === 0);
  ok('obsolete Saathi and JYC demo URLs are absent', (await page.locator('a[href*="saathi-two-pi"], a[href*="jyc-website-eight"]').count()) === 0);
  const moreBuildNames = await page.locator('.more-build h4').allTextContents();
  ok('More builds lists the secondary projects, separate from the six selected cards', featuredCount === 6 && JSON.stringify(moreBuildNames) === JSON.stringify(['PatchPilot', 'NIRDHOOM', 'Infracis', 'Akash Chalak', 'Adapt AI']) && (await page.locator('.more-build button').count()) === 5);
  const smartWasteProject = projects.find((project) => project.id === 'smartwaste');
  ok('Smart Waste links its Streamlit demo and says the data is synthetic', Boolean(smartWasteProject
    && smartWasteProject.live === 'https://smartwasteproject-glmvz89ttkxfktcssfdfuc.streamlit.app/'
    && !smartWasteProject.demoNote
    && smartWasteProject.evidence.some((item) => item.url === smartWasteProject.live && /synthetic data, sleeps when idle/i.test(item.label))));
  if (!profile.blogEnabled) {
    ok('blog is not linked while it is coming soon', (await page.locator('a[href="blog/"]').count()) === 0);
    ok('contact shows "Blog: coming soon"', (await page.locator('.btn-soon', { hasText: 'coming soon' }).count()) === 1);
    ok('featured projects without an always-on demo carry an honest note', (await page.locator('.card:not(.card-soon) .demo-soon').count()) === projectsWithoutLiveDemo && (await page.locator('.roles-soon').count()) === 0);
    ok('the Forge contains no empty coming-soon flagship cards', (await page.locator('.card-soon').count()) === 0);
  } else {
    await page.goto(`${BASE}blog/`);
    ok('blog list has one h1 and all four published posts', (await page.locator('h1').count()) === 1 && (await page.locator('.cards .card').count()) >= 4);
    await page.locator('.cards .card h2 a').first().click();
    await page.waitForSelector('article.post');
    ok('a post opens with one h1 and readable text', (await page.locator('h1').count()) === 1 && (await page.locator('.prose p').count()) >= 3);
    ok('post links back to the blog and the portfolio', (await page.locator('a[href="../"]').count()) >= 1 && (await page.locator('a[href="../../"]').count()) >= 1);
    await page.setViewportSize({ width: 320, height: 640 });
    ok('post: no horizontal overflow at 320px', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

  }
  await ctx.close();
}

// Advancement toasts: a section reached for the first time pops one up from the top right.
{
  const ctx = await plainContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
  await page.addInitScript(() => sessionStorage.setItem('nether-intro-seen', '1'));
  await page.goto(BASE);
  await page.waitForTimeout(1000);
  ok('no toast before leaving the first section', (await page.locator('.toast.show').count()) === 0);
  await page.evaluate(() => document.getElementById('contact').scrollIntoView());
  await page.waitForSelector('.toast.show', { timeout: 4000 });
  ok('the toast uses a game-style header', /advancement made!|goal reached!|challenge complete!/i.test(await page.locator('.toast.show .toast-h').innerText()));
  await ctx.close();
}

// Day / night worlds: toggle, portal trip, persistence, phone reachability, reduced motion.
{
  const ctx = await plainContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
  await page.addInitScript(() => sessionStorage.setItem('nether-intro-seen', '1'));
  await page.goto(BASE);
  await page.waitForTimeout(1200);
  const toggle = page.locator('.theme-toggle');
  ok('starts in the Nether (night)', (await page.evaluate(() => document.documentElement.dataset.theme)) !== 'overworld');
  await toggle.click();
  await page.waitForSelector('.travel', { timeout: 2000 });
  ok('portal travel animation plays', true);
  ok('toggle is disabled during the trip', await toggle.isDisabled());
  await page.waitForSelector('.travel', { state: 'detached', timeout: 6000 });
  ok('day mode applied after the trip', (await page.evaluate(() => document.documentElement.dataset.theme)) === 'overworld');
  await page.locator('#forge').scrollIntoViewIfNeeded();
  for (const [index, project] of featuredProjects.entries()) {
    const image = page.locator('#forge .card').nth(index).locator('.card-media img');
    await image.scrollIntoViewIfNeeded();
    const source = await image.getAttribute('src');
    const loaded = await image.evaluate((element) => element.complete && element.naturalWidth > 0);
    ok(`day artwork loads for ${project.name}`, source?.includes('/day/') && loaded);
  }
  ok('toggle label offers the way back', /Nether/.test(await toggle.getAttribute('aria-label')));
  ok('status message announces the new world', /Overworld/.test(await page.locator('[role="status"].sr-only').textContent()));
  await page.reload();
  ok('chosen world is remembered', (await page.evaluate(() => document.documentElement.dataset.theme)) === 'overworld');
  await ctx.close();

  const phone = await plainContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const pp = await phone.newPage();
  await pp.addInitScript(() => sessionStorage.setItem('nether-intro-seen', '1'));
  await pp.goto(BASE);
  await pp.waitForTimeout(1000);
  await pp.evaluate(() => document.getElementById('forge').scrollIntoView({ behavior: 'instant' }));
  await pp.waitForTimeout(500);
  const box = await pp.locator('.theme-toggle').boundingBox();
  ok('phone: day/night button stays on screen after scrolling', box && box.y >= 0 && box.y + box.height <= 844 && box.x + box.width <= 390, JSON.stringify(box));
  const sbox = await pp.locator('.sound-toggle').boundingBox();
  ok('phone: sound button stays on screen after scrolling', sbox && sbox.y >= 0 && sbox.y < 100, JSON.stringify(sbox));
  await pp.locator('.theme-toggle').click();
  await pp.waitForFunction(() => document.documentElement.dataset.theme === 'overworld', null, { timeout: 7000 });
  ok('phone: day/night control completes a world switch', (await pp.locator('.theme-toggle').getAttribute('aria-label')).includes('Nether'));
  await pp.locator('.quick-btn').click();
  ok('phone: quick view hides the 3D scenery', await pp.evaluate(() => document.documentElement.dataset.quick === 'on'));
  await pp.locator('.quick-btn').click();
  await pp.locator('#forge').scrollIntoViewIfNeeded();
  const phoneCardsBefore = await pp.locator('#forge .card').count();
  await pp.locator('#forge .filters button').nth(1).click();
  ok('phone: engineering-focus filters update the project list', (await pp.locator('#forge .card').count()) > 0 && (await pp.locator('#forge .card').count()) < phoneCardsBefore);
  await pp.getByRole('button', { name: 'All projects' }).click();
  const mobileFeaturedProject = featuredProjects[0];
  await pp.getByRole('button', { name: `Case study: ${mobileFeaturedProject.name}` }).click();
  ok('phone: a featured project case study opens and is readable', await pp.locator('dialog.dialog').isVisible() && (await pp.locator('#case-title').innerText()).trim().toLowerCase() === mobileFeaturedProject.name.trim().toLowerCase());
  await pp.locator('.dialog-close').click();
  await phone.close();

  // Touch-first free roam: verify the mobile HUD is present and its controls remain usable.
  const touchWorld = await glBrowser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await touchWorld.addInitScript(() => {
    sessionStorage.setItem('nether-intro-seen', '1');
    localStorage.setItem('portfolio-quick', 'off');
  });
  const touchPage = await touchWorld.newPage();
  touchPage.on('pageerror', (e) => errors.push(`mobile free-roam pageerror ${e.message}`));
  await touchPage.goto(BASE);
  await touchPage.waitForFunction(() => document.documentElement.dataset.threed === 'on', null, { timeout: 60000 });
  await touchPage.locator('.explore-btn').click();
  await touchPage.waitForFunction(() => document.documentElement.dataset.explore === 'on', null, { timeout: 5000 });
  ok('phone free roam opens the touch-first HUD', await touchPage.locator('.explore-hud[data-touch="yes"]').isVisible());
  ok('phone free roam exposes joystick, jump and place controls', await touchPage.locator('.stick').isVisible() && await touchPage.locator('.ex-jump').isVisible() && await touchPage.locator('.ex-place').isVisible());
  for (const [name, index] of [['Planks (1)', 0], ['Cobblestone (2)', 1], ['Glass (3)', 2], ['Lamp (4)', 3]]) {
    await touchPage.getByRole('button', { name }).click();
    ok(`phone hotbar selects ${name} by touch`, await touchPage.getByRole('button', { name }).getAttribute('aria-pressed') === 'true' && await touchPage.locator('.hotbar-slot').nth(index).getAttribute('aria-pressed') === 'true');
  }
  const stick = touchPage.locator('.stick');
  const stickBox = await stick.boundingBox();
  if (stickBox) {
    await touchPage.mouse.move(stickBox.x + stickBox.width / 2, stickBox.y + stickBox.height / 2);
    await touchPage.mouse.down();
    await touchPage.mouse.move(stickBox.x + stickBox.width / 2 + 24, stickBox.y + stickBox.height / 2, { steps: 3 });
    await touchPage.waitForTimeout(120);
    const movedKnob = await touchPage.locator('.stick-knob').evaluate((el) => getComputedStyle(el).transform !== 'none');
    await touchPage.mouse.up();
    const resetKnob = await touchPage.locator('.stick-knob').evaluate((el) => getComputedStyle(el).transform === 'none');
    ok('phone joystick responds while pressed and recentres on release', movedKnob && resetKnob);
  } else {
    ok('phone joystick has a measurable touch target', false);
  }
  const jumpButton = touchPage.locator('.ex-jump');
  await jumpButton.click();
  await touchPage.locator('.ex-place').click();
  ok('phone jump and place actions are operable', await jumpButton.isVisible() && await touchPage.locator('.ex-place').isVisible());
  ok('phone jump button advertises keyboard activation', (await jumpButton.getAttribute('aria-keyshortcuts')) === 'Space Enter');
  await jumpButton.focus();
  await touchPage.keyboard.down('Space');
  ok('phone jump responds to Space keydown', (await jumpButton.getAttribute('data-jump')) === 'pressed');
  await touchPage.keyboard.up('Space');
  ok('phone jump releases after Space keyup', (await jumpButton.getAttribute('data-jump')) === 'released');
  await touchPage.keyboard.down('Enter');
  ok('phone jump responds to Enter keydown', (await jumpButton.getAttribute('data-jump')) === 'pressed');
  await touchPage.keyboard.up('Enter');
  ok('phone jump releases after Enter keyup', (await jumpButton.getAttribute('data-jump')) === 'released');
  await touchPage.getByRole('button', { name: /Leave world/ }).click();
  ok('phone can leave free roam and return to the page', await touchPage.evaluate(() => document.documentElement.dataset.explore !== 'on'));
  await touchWorld.close();

  const calm = await plainContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const cp = await calm.newPage();
  await cp.goto(BASE);
  await cp.waitForTimeout(800);
  await cp.locator('.theme-toggle').click();
  await cp.waitForTimeout(200);
  ok('reduced motion: world swaps instantly with no portal animation', (await cp.locator('.travel').count()) === 0 && (await cp.evaluate(() => document.documentElement.dataset.theme)) === 'overworld');
  await calm.close();
}

// Per-project share pages and deep links.
{
  const ctx = await plainContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
  await page.addInitScript(() => sessionStorage.setItem('nether-intro-seen', '1'));
  const share = new URL('projects/saathi/', BASE).href;
  const html = await (await ctx.request.get(share)).text();
  ok('share page carries the project title and description', /og:title" content="Saathi/.test(html) && /og:description/.test(html));
  await page.goto(share);
  await page.waitForFunction(() => location.hash === '#project/saathi' || document.querySelector('dialog.dialog')?.open, null, { timeout: 8000 });
  await page.waitForTimeout(1200);
  ok('share page opens the matching case study', await page.evaluate(() => document.querySelector('dialog.dialog')?.open && /Saathi/.test(document.querySelector('dialog.dialog h2, dialog.dialog h3')?.textContent ?? '')));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  await page.evaluate(() => { location.hash = '#project/nirdhoom'; });
  await page.waitForTimeout(900);
  ok('a #project link opens its case study on an already-open page', await page.evaluate(() => document.querySelector('dialog.dialog')?.open === true));
  ok('a case study with a private repository says so instead of linking to it', (await page.locator('.dialog-actions a[href*="github.com"]').count()) === 0 && (await page.locator('.dialog-actions').innerText()).toLowerCase().includes('source is private'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  ok('closing the case study resets the address', await page.evaluate(() => !location.hash.startsWith('#project/')));
  ok('footer build notes are present', (await page.locator('.build-notes li').count()) >= 4);
  await ctx.close();
}

// The 3D world: it must start, follow the scroll, and follow the day/night switch.
{
  const [ctx, page] = await open({ threed: true, viewport: { width: 1280, height: 720 } });
  await page.evaluate(() => sessionStorage.setItem('nether-intro-seen', '1'));
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.threed === 'on', null, { timeout: 60000 });
  const canvas = page.locator('canvas.world-canvas');
  ok('3D world starts and is hidden from assistive tech', (await canvas.getAttribute('aria-hidden')) === 'true' && (await canvas.getAttribute('data-state')) === 'ready');
  ok('3D world starts in the Nether fortress', (await canvas.getAttribute('data-world')) === 'nether');
  await page.waitForFunction(() => Number(document.querySelector('canvas.world-canvas').dataset.frames) > 3, null, { timeout: 20000 }).catch(() => {});
  ok('3D world draws frames', Number(await canvas.getAttribute('data-frames')) > 3);
  const stops = [['forge', 1], ['profile', 2], ['inventory', 3], ['advancements', 4], ['world', 5], ['contact', 6]];
  for (const [id, n] of stops) {
    await page.evaluate((id) => document.getElementById(id).scrollIntoView(), id);
    await page.waitForFunction((n) => Math.abs(Number(document.querySelector('canvas.world-canvas').dataset.progress) - n) < 0.15, n, { timeout: 15000 }).catch(() => {});
    const p = Number(await canvas.getAttribute('data-progress'));
    ok(`camera reaches stop ${n} at the ${id} section`, Math.abs(p - n) < 0.25, `progress ${p}`);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(() => Number(document.querySelector('canvas.world-canvas').dataset.progress) < 0.1, null, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(2500);
  // villagers wander, and software rendering draws only a few frames a second: try a few spots of
  // bare ground and give each click time to be drawn before reading the result
  let dug = 0;
  for (const [cx, cy] of [[24, 640], [60, 700], [24, 560]]) {
    await page.mouse.click(cx, cy);
    await page.waitForFunction(() => Number(document.querySelector('canvas.world-canvas')?.dataset.dug ?? 0) >= 1, null, { timeout: 9000 }).catch(() => {});
    dug = Number((await canvas.getAttribute('data-dug')) ?? 0);
    if (dug >= 1) break;
  }
  ok('clicking bare ground digs a block out', dug >= 1, `dug ${dug}`);
  await page.getByRole('button', { name: /day|overworld|nether|night/i }).first().click();
  await page.waitForFunction(() => document.querySelector('canvas.world-canvas').dataset.world === 'overworld', null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('.explore-btn').click();
  await page.waitForTimeout(600);
  ok('Explore freely hides the page and shows the game HUD', await page.evaluate(() => document.documentElement.dataset.explore === 'on' && !!document.querySelector('.explore-hud .hotbar') && getComputedStyle(document.querySelector('main')).visibility === 'hidden'));
  const p0 = (await canvas.getAttribute('data-pos')) ?? '0,0,0';
  await page.keyboard.down('KeyW');
  // software rendering runs at a few frames a second, so wait for real movement rather than a fixed time
  // the camera can face any way after a portal trip, so measure distance walked, not one axis
  const [x0, , z0] = p0.split(',').map(Number);
  await page.waitForFunction(([x, z]) => {
    const [px, , pz] = (document.querySelector('canvas.world-canvas').dataset.pos ?? '0,0,0').split(',').map(Number);
    return Math.hypot(px - x, pz - z) > 1;
  }, [x0, z0], { timeout: 20000 }).catch(() => {});
  await page.keyboard.up('KeyW');
  const p1 = (await canvas.getAttribute('data-pos')) ?? '0,0,0';
  const [x1, , z1] = p1.split(',').map(Number);
  ok('W walks the player forward through the world', Math.hypot(x1 - x0, z1 - z0) > 1, `${p0} -> ${p1}`);
  await page.keyboard.press('Digit3');
  ok('number keys select the matching block and update the hotbar', await page.evaluate(() => document.querySelector('canvas.world-canvas').dataset.hotbar === '2' && document.querySelectorAll('.hotbar-slot')[2].getAttribute('aria-pressed') === 'true'));
  await page.keyboard.press('Digit4');
  ok('Digit4 selects the lamp while the desktop pointer is locked', await page.evaluate(() => document.querySelector('canvas.world-canvas').dataset.hotbar === '3' && document.querySelectorAll('.hotbar-slot')[3].getAttribute('aria-pressed') === 'true'));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  ok('Escape returns to the page', await page.evaluate(() => document.documentElement.dataset.explore !== 'on' && getComputedStyle(document.querySelector('main')).visibility === 'visible'));
  await page.locator('.quick-btn').click();
  await page.waitForTimeout(500);
  ok('Quick view hides the 3D scenery and remembers the choice', await page.evaluate(() => document.documentElement.dataset.quick === 'on' && getComputedStyle(document.querySelector('canvas.world-canvas')).display === 'none' && localStorage.getItem('portfolio-quick') === 'on'));
  ok('Quick view leaves every section readable', (await page.locator('main section.section').count()) >= 5);
  await page.locator('.quick-btn').click();
  ok('3D view comes back', await page.evaluate(() => document.documentElement.dataset.quick === 'off'));
  // the canvas is rebuilt when 3D comes back, which software rendering does slowly
  await page.waitForFunction(() => document.querySelector('canvas.world-canvas')?.dataset.world === 'overworld', null, { timeout: 20000 }).catch(() => {});
  ok('3D world switches to the village after the portal trip', (await canvas.getAttribute('data-world')) === 'overworld', String(await canvas.getAttribute('data-world')));
  await ctx.close();
}

// Reduced motion still gets the 3D world, but it only redraws when the scroll position changes.
{
  const [ctx, page] = await open({ threed: true, viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
  await page.waitForFunction(() => document.documentElement.dataset.threed === 'on', null, { timeout: 60000 });
  await page.waitForFunction(() => document.querySelector('canvas.world-canvas').dataset.built === 'yes', null, { timeout: 60000 });
  await page.waitForTimeout(600);
  const before = Number(await page.locator('canvas.world-canvas').getAttribute('data-frames'));
  await page.waitForTimeout(1500);
  const after = Number(await page.locator('canvas.world-canvas').getAttribute('data-frames'));
  ok('reduced motion: 3D world is static while idle', after - before <= 2, `${after - before} frames`);
  await ctx.close();
}

await browser.close();
await glBrowser.close();
ok('no console errors or warnings', errors.length === 0, errors.slice(0, 3).join(' | '));
let failed = 0;
for (const r of results) {
  if (!r.pass) failed++;
  console.log(`${r.pass ? 'PASS' : 'FAIL'} | ${r.name}${r.detail && !r.pass ? ` | ${r.detail}` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
