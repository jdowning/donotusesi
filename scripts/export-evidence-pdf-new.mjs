import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// New artifacts added 2026-12-05. Paywalled sources get a Wayback fallback.
// 'screen' keeps on-screen layout (for SI.mil, whose footer/content is dynamic).
const jobs = [
  {
    url: 'https://www.usatoday.com/story/news/politics/2026/09/30/white-house-accord-super-intelligence-misspells-united-states/92024624007',
    fallback: 'https://web.archive.org/web/2026/https://www.usatoday.com/story/news/politics/2026/09/30/white-house-accord-super-intelligence-misspells-united-states/92024624007',
    out: 'public/evidence/usatoday-accord-2026-09-30.pdf',
    media: 'print',
  },
  {
    url: 'https://thehill.com/policy/technology/6132153-white-house-super-intelligence-force-ai',
    fallback: 'https://web.archive.org/web/2026/https://thehill.com/policy/technology/6132153-white-house-super-intelligence-force-ai',
    out: 'public/evidence/thehill-sif-2026-10-04.pdf',
    media: 'print',
  },
  {
    url: 'https://www.politico.com/news/2026/10/08/trump-ai-super-intelligence-renaming-01112404',
    fallback: 'https://web.archive.org/web/2026/https://www.politico.com/news/2026/10/08/trump-ai-super-intelligence-renaming-01112404',
    out: 'public/evidence/politico-enemy-post-2026-10-08.pdf',
    media: 'print',
  },
  {
    url: 'https://www.newscientist.com/article/2592404-ai-or-super-intelligence-trump-isnt-the-only-one-who-is-confused/',
    fallback: 'https://web.archive.org/web/2026/https://www.newscientist.com/article/2592404-ai-or-super-intelligence-trump-isnt-the-only-one-who-is-confused/',
    out: 'public/evidence/newscientist-cartoon-2026-10-08.pdf',
    media: 'print',
  },
  {
    url: 'https://www.si.mil/',
    fallback: 'https://web.archive.org/web/2026/https://www.si.mil/',
    out: 'public/evidence/simil-tools-2026-11-13.pdf',
    media: 'screen',
  },
  {
    url: 'https://www.thedailybeast.com/fox-news-host-flouts-trump-demand-after-truth-social-meltdown',
    fallback: 'https://web.archive.org/web/2026/https://www.thedailybeast.com/fox-news-host-flouts-trump-demand-after-truth-social-meltdown',
    out: 'public/evidence/thedailybeast-bream-2026-11-27.pdf',
    media: 'print',
  },
  {
    url: 'https://www.washingtonpost.com/technology/2026/12/03/republicans-arent-heeding-trump-orders-call-ai-super-intelligence/',
    fallback: 'https://web.archive.org/web/20261204025608id_/https://www.washingtonpost.com/technology/2026/12/03/republicans-arent-heeding-trump-orders-call-ai-super-intelligence/',
    out: 'public/evidence/wapo-not-going-well-2026-12-03.pdf',
    media: 'print',
  },
];

const cookieLabels = ['Accept All', 'Accept all', 'Accept', 'I Accept', 'Agree', 'Allow All', 'Continue', 'Reject All', 'Reject all', 'Got It', 'Subscribe'];

const browser = await chromium.launch({ channel: 'chrome', headless: true });

for (const job of jobs) {
  const out = path.join(root, job.out);
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  let usedFallback = false;

  const goto = async (u) => {
    try {
      await page.goto(u, { waitUntil: 'networkidle', timeout: 60000 });
      return true;
    } catch {
      try {
        await page.goto(u, { waitUntil: 'load', timeout: 60000 });
        return true;
      } catch (e) {
        console.log('GOTO FAIL', job.out, String(e.message).slice(0, 80));
        return false;
      }
    }
  };

  let ok = await goto(job.url);
  if (!ok && job.fallback) {
    usedFallback = true;
    ok = await goto(job.fallback);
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

  if (job.media === 'screen') {
    await page.emulateMedia({ media: 'screen' });
  }

  if (ok) {
    await page.pdf({
      path: out,
      printBackground: true,
      format: 'A4',
      margin: { top: '0.5in', bottom: '0.5in', left: '0.5in', right: '0.5in' },
    });
    console.log('OK', job.out, usedFallback ? '(via wayback)' : '');
  } else {
    console.log('SKIP', job.out, 'no page');
  }
  await page.close();
}

await browser.close();
console.log('done');
