#!/usr/bin/env python3
"""Contrôle du blog sur un serveur de test déjà lancé (voir README, « Tests locaux »).

    python3 tests/blog_check.py [http://127.0.0.1:8890]

Vérifie pour /blog et chaque article : réponse 200, un seul h1, titre <= 60 caractères, description 120-170 caractères,
JSON-LD valide, liens internes non cassés, aucune mention de « localhost » dans le sitemap, flux RSS et redirections.
Sort avec le code 1 s'il y a au moins une erreur.
"""
import json, re, sys, urllib.error, urllib.request

B = (sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8890').rstrip('/')


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


def get(path, follow=True, headers=None):
    req = urllib.request.Request(B + path, headers=headers or {})
    opener = urllib.request.build_opener() if follow else urllib.request.build_opener(NoRedirect)
    try:
        r = opener.open(req)
        return r.status, r.read().decode('utf-8'), r.headers
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace'), e.headers


errors = []
def check(ok, msg):
    if not ok:
        errors.append(msg)
        print('ERREUR :', msg)

st, index, _ = get('/blog')
check(st == 200, f'/blog -> {st}')
slugs = list(dict.fromkeys(re.findall(r'href="/blog/([a-z0-9-]+)"', index)))
check(len(slugs) >= 5, f'moins de 5 articles listés ({len(slugs)})')

seen, pages = set(), ['/blog'] + ['/blog/' + s for s in slugs]
for p in pages:
    st, h, _ = get(p)
    check(st == 200, f'{p} -> {st}')
    if st != 200:
        continue
    check(len(re.findall(r'<h1[ >]', h)) == 1, f'{p} : il faut exactement un h1')
    title = re.search(r'<title>(.*?)</title>', h, re.S).group(1)
    desc = re.search(r'name="description" content="([^"]*)"', h).group(1)
    check(len(title) <= 60, f'{p} : titre de {len(title)} caractères (max 60) : {title}')
    check(120 <= len(desc) <= 170, f'{p} : description de {len(desc)} caractères (visé 140-160)')
    check('localhost' not in h and '127.0.0.1' not in h.replace(B, ''), f'{p} : adresse locale dans la page')
    for raw in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        try:
            json.loads(raw)
        except ValueError as e:
            check(False, f'{p} : JSON-LD invalide ({e})')
    for l in set(re.findall(r'href="(/[^"#?]*)"', h)):
        if l.startswith('/assets') or re.search(r'\.(png|webp|webmanifest|xml)$', l) or l in seen:
            continue
        seen.add(l)
        c, _, _ = get(l)
        check(c == 200, f'{p} : lien cassé {l} -> {c}')
    print('ok', p, len(title), len(desc))

st, sm, _ = get('/sitemap.xml')
check(st == 200 and all(f'/blog/{s}' in sm for s in slugs), 'sitemap : articles manquants')
check('localhost' not in sm and '127.0.0.1' not in sm.replace(B, ''), 'sitemap : adresse locale')
st, rss, hd = get('/blog/feed.xml')
check(st == 200 and 'rss' in hd.get('Content-Type', '') and rss.count('<item>') == len(slugs), 'flux RSS incorrect')
st, _, hd = get('/blog/', follow=False)
check(st == 301 and hd.get('Location') == '/blog', f'/blog/ doit rediriger vers /blog (obtenu {st} {hd.get("Location")})')
st, _, hd = get('//evil.example/', follow=False)
check(st != 301 or hd.get('Location', '').startswith('/') and not hd.get('Location', '').startswith('//'), 'redirection ouverte')
st, _, _ = get('/blog/article-inconnu')
check(st == 404, f'article inconnu -> {st} (404 attendu)')

print('\nErreurs :', len(errors))
sys.exit(1 if errors else 0)
