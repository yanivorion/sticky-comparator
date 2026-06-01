# Sticky Comparator — Handover

Quick reference for picking this work back up. Two deliverables live in this project:

1. **Comparator app** (`ab-testing-comparator/`) — side-by-side Wix template viewer with a manual sticky-check UI.
2. **Scanner** (`scanner/`) — headless Puppeteer scripts that scan all 354 templates for `position: sticky` elements and produce CSVs.

---

## 1. Comparator app

### What it does

- Loads any of **354 Wix templates** (full list embedded in `app.js` as `WIX_TEMPLATES`).
- Renders the selected template side-by-side: **left = Desktop @ 1280px**, **right = Mobile @ 390px** (slider adjusts the mobile width).
- Shows the template name as a floating badge on top of each preview.
- Per-template **manual sticky check** in each panel header (tri-state: `?` / `YES` / `NO`), persisted to `localStorage`.
- Exports manual checks as CSV from the toolbar.
- All earlier features still work: comment pins, label annotations, sessions panel, matched-pairs, gallery, JSON import/export, CSV annotation export.

### How to run

```bash
cd ab-testing-comparator
npm start         # starts npx http-server on :8000 and opens the browser
# or:
python3 -m http.server 8000 --directory ab-testing-comparator
```

Then open <http://localhost:8000/>. No build step — React + Babel-standalone via CDN.

### Using the manual sticky check

1. Pick a Wix template from the dropdown at the top.
2. Look at the Desktop preview (left). Click the `? Sticky: ?` chip in its header:
   - First click → `✓ Sticky: YES` (green)
   - Second click → `✗ Sticky: NO` (red)
   - Third click → back to `? Sticky: ?` (unset)
3. Same chip on the Mobile (right) header for the mobile review.
4. Marks are saved automatically per `template_id` in `localStorage` under the key `stickyManualChecks`.
5. The toolbar button with the **green count badge** (checkmark icon) exports all marks as `sticky-manual-checks-<date>.csv`:
   ```
   template_id, url, name, desktop_check, mobile_check
   ```

### Key files

| File | Purpose |
|---|---|
| `ab-testing-comparator/index.html` | Entry point (loads React + Babel + app.js from CDN). |
| `ab-testing-comparator/app.js` | The whole React component. ~2400 lines. |
| `ab-testing-comparator/README.md` | Original docs for the comparator (predates the Wix-template work). |

### Notable spots in `app.js`

| Lines (approx.) | What lives there |
|---|---|
| `175–531` | `WIX_TEMPLATES` constant — the full 354-template list. |
| `537–598` | Component setup + state declarations. `selectedTemplate`, `stickyChecks`, `desktopPreviewWidth=1280`, `previewWidth=390`. |
| `630–680` | `localStorage` load for `stickyManualChecks`, the `cycleStickyCheck` helper, `exportStickyChecksCSV`, `stickyCheckStats` memo. |
| `1547–1700` | `renderPanel` — per-panel rendering, including the tri-state Sticky chip in the panel header. |
| `1722–1782` | The unified "Wix Template" dropdown that drives both panels. |
| `1793` | Toolbar export button for manual sticky checks. |

### Wix template URL pattern

Each URL looks like `https://www.wix.com/website-template/view/html/<id>`. That page is the Wix marketplace preview, which itself embeds the actual template site in an iframe (typically `wix.com/demone2/<template-slug>`). Both the comparator iframes and the scanner target this outer URL, and the scanner descends into the largest in-page iframe to scan template DOM rather than Wix.com chrome.

---

## 2. Scanner

### What it does

Two Node + Puppeteer scripts that load every template URL at desktop (1280×800) and mobile (390×844) viewports and count `position: sticky` elements **outside** `<header>` / `<footer>` / `#SITE_HEADER*` / `#SITE_FOOTER*`.

| Script | Filter |
|---|---|
| `scanner/scan.js` | **Any** sticky element (sections, images, boxes, buttons, …). |
| `scanner/scan-boxes.js` | Only elements matching the **Wix `wixui-box` container** pattern (class list contains a `comp-XXX-container` token **and** `wixui-box`, or id matches `comp-XXX-container`). |

Both write CSV + JSON results next to themselves in `scanner/`.

### How to run

```bash
cd scanner
npm install         # one-time; installs Puppeteer
node scan.js        # full any-sticky scan      (~8–10 min, 354 URLs)
node scan-boxes.js  # box-container scan only   (~10 min)
```

Tuning knobs at the top of each script: `CONCURRENCY` (6), `NAV_TIMEOUT` (45–60s), `SETTLE_MS` (2.5s).

### Results so far

Generated 2026-05-31. Both produced for all 354 templates.

#### Any sticky outside `<header>` / `<footer>` (`scan.js`)

| Viewport | Templates with sticky | % |
|---|---|---|
| Desktop (1280) | **310 / 354** | 87.6% |
| Mobile (390) | **333 / 354** | 94.1% |

Total sticky element instances: 1,203 desktop · 1,051 mobile.
File: `scanner/sticky-results.csv`.

#### Wix `wixui-box` containers only (`scan-boxes.js`)

| Viewport | Templates with sticky box-container | % |
|---|---|---|
| Desktop (1280) | **74 / 354** | 20.9% |
| Mobile (390) | **55 / 354** | 15.5% |

Total: 168 desktop · 100 mobile.
Files: `scanner/sticky-boxes-results.csv`, `scanner/sticky-boxes-results.json` (with sample element ids/classes per template).

### Scanner CSV columns

```
template_id, url,
desktop_sticky_outside_header_footer, mobile_sticky_outside_header_footer,
desktop_has_sticky, mobile_has_sticky,
status, error
```

`*_has_sticky` is `YES` / `NO` / empty (empty = error or unknown).

### Notes / gotchas

- A small number of templates hit transient `net::ERR_NETWORK_CHANGED` or `Network.setUserAgentOverride timed out`. Both scans retried these and the corrected values are in the final CSVs.
- The full sample JSON for `scan.js` got overwritten by a single-URL retry mid-session, so `scanner/sticky-results.json` is **not** the full set — only the CSV is complete. Re-running `scan.js` will regenerate both. The box-scan JSON (`sticky-boxes-results.json`) is complete.
- The scanner only inspects the DOM rendered after `networkidle2 + 2.5s settle`. Stickies that activate on later JS events (scroll, intersection observer firing late) may be undercounted — bump `SETTLE_MS` if you suspect this.

---

## 3. What's where, at a glance

```
sticky comperator/
├── HANDOVER.md                         ← this file
├── .claude/launch.json                 ← preview server config
├── ab-testing-comparator/              ← the React comparator app
│   ├── index.html
│   ├── app.js
│   ├── package.json
│   ├── README.md                       (original)
│   ├── ANNOTATIONS_SETUP.md, QUICK_START.md, FEATURE_SUMMARY.md, WIX_CMS_SETUP.md
│   ├── backend/                        (unused Wix backend stubs from upstream)
│   └── .claude/launch.json
└── scanner/                            ← Puppeteer scanners + results
    ├── scan.js                         (any sticky)
    ├── scan-boxes.js                   (wixui-box containers)
    ├── scan.log, scan-boxes.log        (per-template run logs)
    ├── sticky-results.csv              (any sticky — full 354)
    ├── sticky-results.json             (only one row; re-run scan.js to refill)
    ├── sticky-boxes-results.csv        (box containers — full 354)
    ├── sticky-boxes-results.json       (box containers — full samples)
    ├── rebuild_csv.py                  (rebuilds sticky-results.csv from scan.log)
    └── node_modules/, package.json
```

URL source of truth: `/tmp/wix-urls.txt` (one URL per line, used by both scanners).

---

## 4. Next steps you might want

- Re-run `scan.js` so `sticky-results.json` is complete again (current one is just 1 row from a retry).
- Pipe the scan results into the comparator as pre-filled marks — make the chips default to YES/NO from the CSV instead of `?`.
- Categorize the 74 desktop / 55 mobile box-container templates by template ID range or by sample selector (e.g. menus vs CTAs vs side panels).
- Tighten the matcher: the box-container scan currently treats any `comp-XXX-container .wixui-box` as a hit. If you want only **explicit Wix sticky-section containers**, add a check for a specific known class (e.g. one of the `HFEOE3 NaeT1r`-style tokens seen in samples).
- Add an **Import marks** button (the inverse of the export) so you can resume manual review on another machine.
