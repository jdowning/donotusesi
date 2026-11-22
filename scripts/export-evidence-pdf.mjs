import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// media: 'print' (default) respects print CSS; 'screen' keeps on-screen layout (for the si.mil footer).
const jobs = [
  { url: 'https://www.whitehouse.gov/fact-sheets/2026/09/fact-sheet-president-donald-j-trump-inaugurates-the-era-of-super-intelligence/', out: 'public/evidence/wh-fact-sheet-2026-09-29.pdf', waitFor: null, media: 'print' },
  { url: 'https://www.newsweek.com/which-tech-leaders-adopting-trumps-super-intelligence-rebrand-12555825', out: 'public/evidence/newsweek-huang-2026-10-12.pdf', waitFor: null, media: 'print' },
  { url: 'https://time.com/article/2026/10/23/why-trump-s-rebrand-of-artificial-intelligence-to-super-intelligent-matters/', out: 'public/evidence/time-essay-2026-10-23.pdf', waitFor: null, media: 'print' },
  { url: 'https://www.techpolicy.press/does-the-trump-administrations-campaign-to-rebrand-ai-as-super-intelligence-matter/', out: 'public/evidence/tech-policy-press-2026-11-13.pdf', waitFor: null, media: 'print' },
  { url: 'https://web.archive.org/web/20261116150206id_/https://www.si.mil/', out: 'public/evidence/simil-footer-leak-2026-11-13.pdf', waitFor: '.cdao-ft-org', media: 'screen' },
  { url: 'https://web.archive.org/web/20261114143351id_/https://www.war.gov/News/Releases/Release/Article/4647618/department-of-war-redesignates-cdao-as-super-intelligence-office/', out: 'public/evidence/war-gov-redesignates-cdao-2026-11-13.pdf', waitFor: null, media: 'print' },
  { url: 'https://www.fda.gov/science-research/fda-and-super-intelligence/fdas-use-super-intelligence-and-si-under-executive-order-14434', out: 'public/evidence/fda-eo14434-notice.pdf', waitFor: null, media: 'print' },
  { url: 'https://www.militarytimes.com/news/pentagon-congress/2026/11/18/what-ais-rebrand-to-super-intelligence-means-for-the-pentagon/', out: 'public/evidence/military-times-2026-11-18.pdf', waitFor: null, media: 'print' },
];

const cookieLabels = ['Accept All', 'Accept all', 'Accept', 'I Accept', 'Agree', 'Allow All', 'Continue', 'Reject All', 'Reject all'];

const browser = await chromium.launch({ channel: 'chrome', headless: true });

for (const job of jobs) {
  const out = path.join(root, job.out);
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await page.goto(job.url, { waitUntil: 'networkidle', timeout: 60000 });
  } catch {
    try {
      await page.goto(job.url, { waitUntil: 'load', timeout: 60000 });
    } catch (e) {
      console.log('GOTO FAIL', job.out, String(e.message).slice(0, 80));
    }
  }
  await page.waitForTimeout(2500);

  for (const label of cookieLabels) {
    try {
      const loc = page.locator(`button:has-text("${label}")`).first();
      if (await loc.count()) {
        await loc.click({ timeout: 900 });
        break;
      }
    } catch {}
  }
  await page.waitForTimeout(1000);

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);

  if (job.waitFor) {
    try {
      await page.waitForSelector(job.waitFor, { timeout: 8000 });
    } catch {}
  }

  if (job.media === 'screen') {
    await page.emulateMedia({ media: 'screen' });
  }

  await page.pdf({
    path: out,
    printBackground: true,
    format: 'A4',
    margin: { top: '0.5in', bottom: '0.5in', left: '0.5in', right: '0.5in' },
  });
  console.log('OK', job.out);
  await page.close();
}

await browser.close();
console.log('done');
