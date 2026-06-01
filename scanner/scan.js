// Scan Wix templates for `position: sticky` elements outside the global header/footer.
// Counts at desktop (1280x800) and mobile (390x844) viewports.

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const URLS_FILE = '/tmp/wix-urls.txt';
const OUT_CSV = path.join(__dirname, 'sticky-results.csv');
const OUT_JSON = path.join(__dirname, 'sticky-results.json');

const CONCURRENCY = 6;        // parallel pages
const NAV_TIMEOUT = 45000;    // ms per navigation
const SETTLE_MS = 2500;       // wait after networkidle2 for late-bound sticky elements

const VIEWPORTS = {
  desktop: { width: 1280, height: 800, isMobile: false, deviceScaleFactor: 1 },
  mobile:  { width: 390,  height: 844, isMobile: true,  deviceScaleFactor: 2 },
};

// In-page function: count elements with computed position:sticky that are NOT inside
// the global header or footer. Returns { count, samples }.
const PAGE_COUNT_FN = `(() => {
  const isExcludedAncestor = (el) => {
    while (el && el !== document.documentElement) {
      const tag = el.tagName;
      if (tag === 'HEADER' || tag === 'FOOTER') return true;
      const id = el.id || '';
      if (id === 'SITE_HEADER' || id === 'SITE_HEADER_WRAPPER') return true;
      if (id === 'SITE_FOOTER' || id === 'SITE_FOOTER_WRAPPER') return true;
      // Some Wix templates use lowercased / variant ids
      const up = id.toUpperCase();
      if (up.includes('SITE_HEADER') || up.includes('SITE_FOOTER')) return true;
      el = el.parentElement;
    }
    return false;
  };
  const all = document.querySelectorAll('*');
  let count = 0;
  const samples = [];
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.position === 'sticky') {
      if (isExcludedAncestor(el)) continue;
      count++;
      if (samples.length < 5) {
        samples.push({
          tag: el.tagName,
          id: el.id || null,
          cls: (el.className && el.className.toString) ? el.className.toString().slice(0, 80) : null,
          top: cs.top,
        });
      }
    }
  }
  return { count, samples };
})()`;

async function readUrls() {
  const txt = fs.readFileSync(URLS_FILE, 'utf8');
  return txt.split('\n').map(l => l.trim()).filter(Boolean).map(u => ({
    id: u.split('/').pop(),
    url: u,
  }));
}

async function scanOne(browser, item) {
  const result = { id: item.id, url: item.url, desktop: null, mobile: null, status: 'ok', error: null };

  for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
    let page;
    try {
      page = await browser.newPage();
      await page.setViewport(vp);
      // Light UA spoofing for mobile so Wix doesn't 100% redirect to a different domain
      if (vp.isMobile) {
        await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
      }
      await page.goto(item.url, { waitUntil: 'networkidle2', timeout: NAV_TIMEOUT });
      await new Promise(r => setTimeout(r, SETTLE_MS));

      // The /website-template/view/html/<id> page embeds the template inside an iframe.
      // We want to count INSIDE that iframe, since the outer Wix.com chrome has its own
      // sticky nav. Find the most likely template iframe (the largest one).
      const frames = page.frames();
      let target = null;
      let bestArea = 0;
      for (const f of frames) {
        try {
          const url = f.url();
          if (!url || url === 'about:blank') continue;
          if (f === page.mainFrame()) continue;
          // Prefer frames that look like Wix sites
          const dims = await f.evaluate(() => ({ w: document.documentElement?.scrollWidth || 0, h: document.documentElement?.scrollHeight || 0 })).catch(() => ({ w: 0, h: 0 }));
          const area = dims.w * dims.h;
          if (area > bestArea) { bestArea = area; target = f; }
        } catch (e) { /* cross-origin frame; skip */ }
      }

      // Count in template iframe if found, else fall back to main frame
      let scanFrame = target || page.mainFrame();
      let out;
      try {
        out = await scanFrame.evaluate(PAGE_COUNT_FN);
      } catch (e) {
        // Cross-origin iframe — fall back to main frame
        out = await page.mainFrame().evaluate(PAGE_COUNT_FN);
      }

      result[vpName] = { count: out.count, samples: out.samples, frameUsed: target ? target.url() : 'main' };
    } catch (e) {
      result.status = 'error';
      result.error = (result.error ? result.error + ' | ' : '') + `${vpName}: ${e.message}`;
      result[vpName] = { count: null, samples: [], frameUsed: null };
    } finally {
      if (page) await page.close().catch(() => {});
    }
  }
  return result;
}

async function runPool(browser, items, concurrency) {
  const results = new Array(items.length);
  let i = 0;
  const workers = [];
  const start = Date.now();
  let done = 0;
  for (let w = 0; w < concurrency; w++) {
    workers.push((async () => {
      while (true) {
        const idx = i++;
        if (idx >= items.length) return;
        const item = items[idx];
        try {
          results[idx] = await scanOne(browser, item);
        } catch (e) {
          results[idx] = { id: item.id, url: item.url, desktop: { count: null }, mobile: { count: null }, status: 'error', error: e.message };
        }
        done++;
        const elapsed = ((Date.now() - start) / 1000).toFixed(0);
        const r = results[idx];
        const d = r.desktop?.count;
        const m = r.mobile?.count;
        console.log(`[${done}/${items.length}] ${elapsed}s  ${item.id}  desktop=${d}  mobile=${m}  ${r.status === 'error' ? '(err: ' + (r.error?.slice(0, 80) || '') + ')' : ''}`);
      }
    })());
  }
  await Promise.all(workers);
  return results;
}

function toCSV(rows) {
  const header = 'template_id,url,desktop_sticky_outside_header_footer,mobile_sticky_outside_header_footer,desktop_has_sticky,mobile_has_sticky,status,error\n';
  const lines = rows.map(r => {
    const d = r.desktop?.count;
    const m = r.mobile?.count;
    const dHas = d == null ? '' : (d > 0 ? 'YES' : 'NO');
    const mHas = m == null ? '' : (m > 0 ? 'YES' : 'NO');
    const err = (r.error || '').replace(/"/g, '""');
    return `${r.id},"${r.url}",${d ?? ''},${m ?? ''},${dHas},${mHas},${r.status},"${err}"`;
  });
  return header + lines.join('\n') + '\n';
}

(async () => {
  const items = await readUrls();
  console.log(`Loaded ${items.length} URLs. Concurrency=${CONCURRENCY}`);
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  try {
    const results = await runPool(browser, items, CONCURRENCY);
    fs.writeFileSync(OUT_JSON, JSON.stringify(results, null, 2));
    fs.writeFileSync(OUT_CSV, toCSV(results));

    const okCount = results.filter(r => r.status === 'ok').length;
    const errCount = results.length - okCount;
    const dHas = results.filter(r => (r.desktop?.count ?? 0) > 0).length;
    const mHas = results.filter(r => (r.mobile?.count ?? 0) > 0).length;
    const dTotal = results.reduce((s, r) => s + (r.desktop?.count ?? 0), 0);
    const mTotal = results.reduce((s, r) => s + (r.mobile?.count ?? 0), 0);

    console.log('\n=== Summary ===');
    console.log(`Templates scanned: ${results.length} (ok: ${okCount}, errors: ${errCount})`);
    console.log(`Templates with sticky outside header/footer on DESKTOP (1280): ${dHas}`);
    console.log(`Templates with sticky outside header/footer on MOBILE  (390):  ${mHas}`);
    console.log(`Total sticky elements counted - desktop: ${dTotal}, mobile: ${mTotal}`);
    console.log(`CSV: ${OUT_CSV}`);
    console.log(`JSON: ${OUT_JSON}`);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('FATAL', e); process.exit(1); });
