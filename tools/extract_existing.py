#!/usr/bin/env python3
"""Extract the hand-written guide entries already on the site into content JSON,
so the generator can re-render every page (old + new) from one source of truth."""
import json, os, re, html, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def unescape(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s)).strip()

def extract(path, country):
    src = open(path, encoding='utf-8').read()
    head = src.split('</head>')[0]
    title = unescape(re.search(r'<title>(.*?)</title>', head, re.S).group(1))
    desc = unescape(re.search(r'<meta name="description" content="(.*?)"', head, re.S).group(1))
    kw = unescape(re.search(r'<meta name="keywords" content="(.*?)"', head, re.S).group(1))
    body = src.split('<body>')[1]
    h1 = unescape(re.search(r'<h1[^>]*>(.*?)</h1>', body, re.S).group(1))
    lead = re.search(r'</h1>\s*<p[^>]*>(.*?)</p>', body, re.S)
    summary = unescape(lead.group(1)) if lead else desc
    badges = [unescape(b) for b in re.findall(r'<span class="badge[^"]*">(.*?)</span>', body, re.S)]
    metas = re.findall(r'<div><strong>(.*?)</strong>\s*(.*?)</div>', body, re.S)
    metas = [(unescape(a), unescape(b)) for a, b in metas]
    steps = [unescape(li) for li in re.findall(r'<li>(.*?)</li>', body.split('<h2>')[1].split('</ol>')[0], re.S)] if '<ol' in body else []
    tip = re.search(r'<div class="card" style="border-left[^"]*">\s*<p[^>]*>(.*?)</p>', body, re.S)
    tips = unescape(tip.group(1)) if tip else ''
    faqs = []
    for q, a in re.findall(r'<h3[^>]*>Q\.\s*(.*?)</h3><p[^>]*>(.*?)</p>', body, re.S):
        faqs.append([unescape(q), unescape(a)])
    crumb = re.search(r'<p class="muted">.*?&gt;\s*(.*?)&gt;', body, re.S)
    region = unescape(crumb.group(1)) if crumb else (badges[0] if badges else '')
    official_name = official_url = ''
    for k, v in metas:
        if '공식' in k:
            official_name = v
            m = re.search(r'\((https?://[^)\s]+)\)', v)
            if m:
                official_url = m.group(1)
                official_name = v.replace('(' + m.group(1) + ')', '').strip()
            break
    gid = os.path.basename(path).replace('.html', '')
    entry = dict(
        id=gid, country=country, region=region, title=h1, meta_title=title,
        description=desc, keywords=kw, summary=summary,
        officialName=official_name, officialUrl=official_url,
        savingTip=badges[1] if len(badges) > 1 else '',
        area=badges[0] if badges else region,
        steps=steps, tips=tips, faqs=faqs,
        legacy=True, path=os.path.relpath(path, os.path.join(ROOT, country)),
    )
    return entry

if __name__ == '__main__':
    out = {}
    for country in ['china', 'australia', 'cancun']:
        entries = []
        for p in sorted(glob.glob(os.path.join(ROOT, country, 'guides', '*.html'))):
            try:
                entries.append(extract(p, country))
            except Exception as e:
                print('FAIL', p, e)
        out[country] = entries
        print(country, len(entries))
    json.dump(out, open(os.path.join(ROOT, 'content', 'legacy.json'), 'w'), ensure_ascii=False, indent=1)
    for c, es in out.items():
        for e in es:
            print('--', c, e['id'], '|', e['region'], '|', e['officialName'], '|', e['officialUrl'], '| steps', len(e['steps']), 'faq', len(e['faqs']), '| summary', e['summary'][:40])
