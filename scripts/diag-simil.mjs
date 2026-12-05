import { chromium } from 'playwright';

const url = 'https://web.archive.org/web/20261116150206id_/https://www.si.mil/';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
try {
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
} catch {
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
}
await page.waitForTimeout(3000);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1500);

const info = await page.evaluate(() => {
  const els = Array.from(document.querySelectorAll('.cdao-ft-org, [class*="cdao-ft"]'));
  const footers = Array.from(document.querySelectorAll('footer'));
  return {
    cdaoFts: els.map((el) => ({
      cls: el.className,
      text: (el.textContent || '').trim().slice(0, 120),
      visible: !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length),
      display: getComputedStyle(el).display,
    })),
    footerCount: footers.length,
    footerText: footers.map((f) => (f.textContent || '').trim().slice(0, 300)).filter(Boolean).slice(0, 3),
    bodyHasChief: /Chief Digital and Artificial Intelligence Office/.test(document.body.innerHTML),
    bodyHasChiefText: /Chief Digital and Artificial Intelligence Office/.test(document.body.innerText),
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
