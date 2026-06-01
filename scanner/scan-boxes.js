// Scan Wix templates for `position: sticky` elements that look like Wix "box containers":
//   - class list contains both `comp-XXXX-container` AND `wixui-box`
//   - OR id matches `^comp-[\w-]+-container$`
// Excludes anything inside <header>, <footer>, or #SITE_HEADER* / #SITE_FOOTER*.
// Counts at desktop (1280×800) and mobile (390×844).

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const URLS_FILE = '/tmp/wix-urls.txt';
const OUT_CSV  = path.join(__dirname, 'sticky-boxes-results.csv');
const OUT_JSON = path.join(__dirname, 'sticky-boxes-results.json');

const CONCURRENCY = 6;
const NAV_TIMEOUT = 60000;
const SETTLE_MS = 2500;

const VIEWPORTS = {
  desktop: { width: 1280, height: 800, isMobile: false, deviceScaleFactor: 1 },
  mobile:  { width: 390,  height: 844, isMobile: true,  deviceScaleFactor: 2 },
};

const PAGE_COUNT_FN = `(() => {
  const isExcludedAncestor = (el) => {
    while (el && el !== document.documentElement) {
      const tag = el.tagName;
      if (tag === 'HEADER' || tag === 'FOOTER') return true;
      const up = (el.id || '').toUpperCase();
      if (up.includes('SITE_HEADER') || up.includes('SITE_FOOTER')) return true;
      el = el.parentElement;
    }
    return false;
  };
  const matchesBoxContainerPattern = (el) => {
    // class list: contains a token like comp-XXXX-container AND a token wixui-box
    const cls = (el.className && el.className.toString) ? el.className.toString() : '';
    const tokens = cls.split(/\\s+/).filter(Boolean);
    const hasBox = tokens.includes('wixui-box');
    const hasCompContainer = tokens.some(t => /^comp-[\\w-]+-container$/.test(t));
    if (hasBox && hasCompContainer) return 'class';
    // id pattern: comp-XXX-container
    if (/^comp-[\\w-]+-container$/.test(el.id || '')) return 'id';
    return null;
  };

  const all = document.querySelectorAll('*');
  let count = 0;
  const samples = [];
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.position !== 'sticky') continue;
    if (isExcludedAncestor(el)) continue;
    const matchKind = matchesBoxContainerPattern(el);
    if (!matchKind) continue;
    count++;
    if (samples.length < 5) {
      const cls = (el.className && el.className.toString) ? el.className.toString().slice(0, 100) : '';
      samples.push({ tag: el.tagName, id: el.id || null, cls, matchKind, top: cs.top });
    }
  }
  return { count, samples };
})()`;

async function readUrls() {
  return fs.readFileSync(URLS_FILE, 'utf8')
    .split('\n').map(l => l.trim()).filter(Boolean)
    .map(u => ({ id: u.split('/').pop(), url: u }));
}

async function scanOne(browser, item) {
  const result = { id: item.id, url: item.url, desktop: null, mobile: null, status: 'ok', error: null };
  for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
    let page;
    try {
      page = await browser.newPage();
      await page.setViewport(vp);
      if (vp.isMobile) {
        await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
      }
      await page.goto(item.url, { waitUntil: 'networkidle2', timeout: NAV_TIMEOUT });
      await new Promise(r => setTimeout(r, SETTLE_MS));

      // Find the largest in-document iframe (Wix embeds the actual site there)
      const frames = page.frames();
      let target = null;
      let bestArea = 0;
      for (const f of frames) {
        try {
          const url = f.url();
          if (!url || url === 'about:blank') continue;
          if (f === page.mainFrame()) continue;
          const dims = await f.evaluate(() => ({ w: document.documentElement?.scrollWidth || 0, h: document.documentElement?.scrollHeight || 0 })).catch(() => ({ w: 0, h: 0 }));
          const area = dims.w * dims.h;
          if (area > bestArea) { bestArea = area; target = f; }
        } catch (e) {}
      }
      const scanFrame = target || page.mainFrame();
      let out;
      try {
        out = await scanFrame.evaluate(PAGE_COUNT_FN);
      } catch (e) {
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
  let done = 0;
  const start = Date.now();
  const workers = [];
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
        const r = results[idx];
        const elapsed = ((Date.now() - start) / 1000).toFixed(0);
        console.log(`[${done}/${items.length}] ${elapsed}s  ${item.id}  desktop=${r.desktop?.count}  mobile=${r.mobile?.count}  ${r.status === 'error' ? '(err: ' + (r.error?.slice(0, 80) || '') + ')' : ''}`);
      }
    })());
  }
  await Promise.all(workers);
  return results;
}

function toCSV(rows) {
  const header = 'template_id,url,desktop_box_sticky_count,mobile_box_sticky_count,desktop_has_box_sticky,mobile_has_box_sticky,status,error\n';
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

    console.log('\n=== Summary (Sticky wixui-box containers) ===');
    console.log(`Templates scanned: ${results.length} (ok: ${okCount}, errors: ${errCount})`);
    console.log(`Templates with sticky box-container on DESKTOP (1280): ${dHas}`);
    console.log(`Templates with sticky box-container on MOBILE  (390):  ${mHas}`);
    console.log(`Total such element instances - desktop: ${dTotal}, mobile: ${mTotal}`);
    console.log(`CSV:  ${OUT_CSV}`);
    console.log(`JSON: ${OUT_JSON}`);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('FATAL', e); process.exit(1); });
