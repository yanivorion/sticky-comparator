#!/usr/bin/env python3
"""Rebuild sticky-results.csv from scan.log."""
import re
import csv
import os

LOG = '/Users/yanivo/sticky comperator/scanner/scan.log'
URLS = '/tmp/wix-urls.txt'
OUT = '/Users/yanivo/sticky comperator/scanner/sticky-results.csv'

# id -> url
id_to_url = {}
with open(URLS) as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        tid = line.rsplit('/', 1)[-1]
        id_to_url[tid] = line

# Parse log lines:
# [N/354] Xs  ID  desktop=D  mobile=M  (err: ...)?
# or with empty fields when error
pat = re.compile(r'^\[(\d+)/\d+\]\s+\d+s\s+(\S+)\s+desktop=(\S+)\s+mobile=(\S+)(?:\s+(.*))?$')

rows = {}
with open(LOG) as f:
    for line in f:
        m = pat.match(line.rstrip())
        if not m:
            continue
        _, tid, d, mo, tail = m.groups()
        def parse(x):
            if x in ('null', '', 'None'):
                return None
            try:
                return int(x)
            except ValueError:
                return None
        d = parse(d)
        mo = parse(mo)
        err = ''
        status = 'ok'
        if tail and 'err:' in tail:
            status = 'error'
            err = tail.split('err:', 1)[1].strip().rstrip(')')
        rows[tid] = {
            'id': tid,
            'url': id_to_url.get(tid, ''),
            'desktop': d,
            'mobile': mo,
            'status': status,
            'error': err,
        }

# Override 3566 with the successful retry values (desktop=1, mobile=1)
if '3566' in rows:
    rows['3566']['desktop'] = 1
    rows['3566']['mobile'] = 1
    rows['3566']['status'] = 'ok'
    rows['3566']['error'] = ''

# Preserve URL order from the input file
ordered_ids = [u.rsplit('/', 1)[-1] for u in (open(URLS).read().splitlines()) if u.strip()]

with open(OUT, 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['template_id', 'url', 'desktop_sticky_outside_header_footer', 'mobile_sticky_outside_header_footer', 'desktop_has_sticky', 'mobile_has_sticky', 'status', 'error'])
    for tid in ordered_ids:
        r = rows.get(tid)
        if not r:
            # Should never happen
            w.writerow([tid, id_to_url[tid], '', '', '', '', 'missing', 'no log line'])
            continue
        d, mo = r['desktop'], r['mobile']
        d_has = '' if d is None else ('YES' if d > 0 else 'NO')
        m_has = '' if mo is None else ('YES' if mo > 0 else 'NO')
        w.writerow([tid, r['url'], '' if d is None else d, '' if mo is None else mo, d_has, m_has, r['status'], r['error']])

# Summary
total = len(ordered_ids)
ok = sum(1 for tid in ordered_ids if rows.get(tid, {}).get('status') == 'ok')
d_has = sum(1 for tid in ordered_ids if (rows.get(tid, {}).get('desktop') or 0) > 0)
m_has = sum(1 for tid in ordered_ids if (rows.get(tid, {}).get('mobile') or 0) > 0)
d_total = sum((rows.get(tid, {}).get('desktop') or 0) for tid in ordered_ids)
m_total = sum((rows.get(tid, {}).get('mobile') or 0) for tid in ordered_ids)
print(f'Templates: {total}  ok: {ok}')
print(f'DESKTOP (1280) with sticky outside header/footer: {d_has} / {total}')
print(f'MOBILE  (390)  with sticky outside header/footer: {m_has} / {total}')
print(f'Total sticky element instances - desktop: {d_total}, mobile: {m_total}')
print(f'CSV: {OUT}')
