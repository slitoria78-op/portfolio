#!/usr/bin/env python3
"""Production build: python3 build.py  ->  dist/ (multi-file site) + dist/portfolio.html (single-file page for the Claude artifact host).
Requires: esbuild (npm i esbuild) and three (npm i three@0.170.0).  Test hooks (window.__app) are stripped from the production bundle."""
import os, re, shutil, hashlib, subprocess, json, sys
ROOT = os.path.dirname(os.path.abspath(__file__)); os.chdir(ROOT)
ESB = os.environ.get('ESBUILD', os.path.join(ROOT, 'node_modules/.bin/esbuild'))
D = 'dist'; shutil.rmtree(D, ignore_errors=True); os.makedirs(D)
src = open('main.js').read()
src = re.sub(r'^window\.__app = .*$', '', src, flags=re.M)                      # debug / test hooks
open('.main.prod.js', 'w').write(src)
three = os.path.join(ROOT, 'node_modules/three')
subprocess.check_call([ESB, '.main.prod.js', '--bundle', '--minify', '--format=esm', '--target=es2020', '--legal-comments=none',
    f'--alias:three={three}/build/three.module.js', f'--alias:three/addons={three}/examples/jsm', f'--outfile={D}/_app.js', '--log-level=warning'])
subprocess.check_call([ESB, 'style.css', '--minify', f'--outfile={D}/_style.css', '--log-level=warning'])
os.remove('.main.prod.js')
js = open(f'{D}/_app.js').read(); css = open(f'{D}/_style.css').read()
hj = hashlib.md5(js.encode()).hexdigest()[:8]; hc = hashlib.md5(css.encode()).hexdigest()[:8]
os.rename(f'{D}/_app.js', f'{D}/app.{hj}.js'); os.rename(f'{D}/_style.css', f'{D}/style.{hc}.css')
html = open('index.html').read()
html = re.sub(r'<script type="importmap">.*?</script>\n?', '', html, flags=re.S)
html = html.replace('<link rel="stylesheet" href="style.css">', f'<link rel="stylesheet" href="style.{hc}.css">')
html = html.replace('<script type="module" src="main.js"></script>', f'<script type="module" src="app.{hj}.js"></script>')
html = html.replace('<link rel="stylesheet" href="https://fonts.googleapis.com', '<link rel="preload" href="models/scene.json" as="fetch" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com', 1)
SITE = os.environ.get('SITE_URL') or ('https://' + os.environ['VERCEL_PROJECT_PRODUCTION_URL'] if os.environ.get('VERCEL_PROJECT_PRODUCTION_URL') else 'https://portfolio-portfolio-8727.vercel.app')
html = html.replace('{{SITE}}', SITE.rstrip('/'))
open(f'{D}/index.html', 'w').write(html)
# assets actually referenced by the app
keep = ['Shreyash_Litoria_Resume.pdf', 'og.jpg', 'favicon.svg', 'camera.json', 'models/scene.json', 'models/table.json', 'models/rocks.json', 'models/plane.json', 'models/fantasy-sky.webp']
keep += [f'models/{n}.mp3' for n in ['robbery', 'lucid-dreams', 'innerbloom', 'eastside', 'treat-you-better', 'ride']]
keep += ['pages/about-v2.webp', 'pages/lime-v2.webp', 'pages/mint-v2.webp', 'pages/yellow-v2.webp', 'pages/orange-v3.webp']
for dp in ['pages/illus', 'pages/works', 'pages/ux', 'videos']:
    for r, _, fs in os.walk(dp): keep += [os.path.join(r, f) for f in fs]
for f in keep:
    os.makedirs(os.path.dirname(os.path.join(D, f)) or D, exist_ok=True); shutil.copy(f, os.path.join(D, f))
# single-file page for the artifact host
one = html.replace(f'<link rel="stylesheet" href="style.{hc}.css">', '<style>' + css + '</style>')
one = one.replace(f'<script type="module" src="app.{hj}.js"></script>', '<script type="module">' + js.replace('</script', '<\\/script') + '</script>')
one = one.replace('<link rel="preload" href="models/scene.json" as="fetch" crossorigin>\n', '')
open(f'{D}/portfolio.html', 'w').write(one)
open(f'{D}/_headers', 'w').write("""/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/app.*.js
  Cache-Control: public, max-age=31536000, immutable
/style.*.css
  Cache-Control: public, max-age=31536000, immutable
/models/*
  Cache-Control: public, max-age=2592000
/pages/*
  Cache-Control: public, max-age=2592000
/videos/*
  Cache-Control: public, max-age=2592000
/index.html
  Cache-Control: no-cache
""")
tot = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(D) for f in fs)
print('built', D, f'app.{hj}.js', len(js)//1024, 'KB', f'style.{hc}.css', len(css)//1024, 'KB; dist total', tot // 1024, 'KB; files', sum(len(fs) for _, _, fs in os.walk(D)))
