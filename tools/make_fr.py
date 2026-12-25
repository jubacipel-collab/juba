#!/usr/bin/env python3
"""Builds the standalone app « Je lis en français »: www-fr and android-fr from www and android."""
import os, re, shutil, json, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, WF = os.path.join(ROOT, 'www'), os.path.join(ROOT, 'www-fr')
shutil.rmtree(WF, ignore_errors=True); shutil.copytree(W, WF)
shutil.copy(os.path.join(ROOT, 'tools', 'fr-lab.js'), WF)
# data from packs-fr/*.js
data = subprocess.check_output(['node', '-e', """
const a = require('./packs-fr/content.js'), b = require('./packs-fr/imagier.js'), c = require('./packs-fr/fiches.js');
const SND = require('./packs-fr/audio/index.json');
process.stdout.write(JSON.stringify(Object.assign({ SND }, a, b, c)));"""], cwd=ROOT).decode('utf8')
shutil.copytree(os.path.join(ROOT, 'packs-fr', 'audio'), os.path.join(WF, 'snd'), ignore=shutil.ignore_patterns('*.json', '*.tsv'))
open(os.path.join(WF, 'fr-data.js'), 'w', encoding='utf8').write("'use strict';\nwindow.FR_DATA = " + data + ';\n')
open(os.path.join(WF, 'books.js'), 'w', encoding='utf8').write("'use strict';\nwindow.BOOK_PACKS = [];\n")
idx = open(os.path.join(WF, 'index.html'), encoding='utf8').read()
idx = idx.replace('<script src="subjects.js"></script>', '<script src="subjects.js"></script>\n<script src="fr-data.js"></script>\n<script src="fr-lab.js"></script>')
idx = re.sub(r'<title>.*?</title>', '<title>Je lis en français – 1re année</title>', idx)
open(os.path.join(WF, 'index.html'), 'w', encoding='utf8').write(idx)
sw = open(os.path.join(WF, 'sw.js'), encoding='utf8').read().replace("const C='riyadiyati-", "const C='jelis-").replace("'lab.js',", "'lab.js','fr-data.js','fr-lab.js',")
open(os.path.join(WF, 'sw.js'), 'w', encoding='utf8').write(sw)
man = json.load(open(os.path.join(WF, 'manifest.webmanifest'), encoding='utf8'))
man.update(name='Je lis en français – 1re année', short_name='Je lis en français', theme_color='#4a90ff', dir='ltr', lang='fr')
json.dump(man, open(os.path.join(WF, 'manifest.webmanifest'), 'w', encoding='utf8'), ensure_ascii=False)
ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#4a90ff"/><circle cx="256" cy="256" r="190" fill="#fff8ec"/><path d="M120 190 Q190 160 252 190 V380 Q190 350 120 380Z" fill="#ff6b4a"/><path d="M392 190 Q322 160 260 190 V380 Q322 350 392 380Z" fill="#2fbf71"/><text x="256" y="150" font-family="Arial" font-weight="900" font-size="96" text-anchor="middle" fill="#2b2340">Aa</text></svg>'
open(os.path.join(WF, 'icon.svg'), 'w').write(ICON)
A, AF = os.path.join(ROOT, 'android'), os.path.join(ROOT, 'android-fr')
shutil.rmtree(AF, ignore_errors=True)
shutil.copytree(A, AF, ignore=shutil.ignore_patterns('build', '.gradle', '*.keystore', 'local.properties'))
g = open(os.path.join(AF, 'app', 'build.gradle'), encoding='utf8').read()
g = g.replace('applicationId "dz.riyadiyati.app"', 'applicationId "dz.riyadiyati.fr"').replace("'../../www'", "'../../www-fr'")
g = re.sub(r'versionCode \d+', 'versionCode 5', g); g = re.sub(r'versionName "[^"]+"', 'versionName "1.4"', g)
open(os.path.join(AF, 'app', 'build.gradle'), 'w', encoding='utf8').write(g)
mf = os.path.join(AF, 'app', 'src', 'main', 'AndroidManifest.xml')
mtxt = open(mf, encoding='utf8').read().replace('android:label="رياضياتي وأكثر"', 'android:label="Je lis en français"')
open(mf, 'w', encoding='utf8').write(mtxt)
rd = os.path.join(AF, 'app', 'src', 'main', 'res', 'drawable')
open(os.path.join(rd, 'ic_bg.xml'), 'w').write('<shape xmlns:android="http://schemas.android.com/apk/res/android"><solid android:color="#4A90FF"/></shape>')
fg = open(os.path.join(rd, 'ic_fg.xml')).read().replace('#3D8BFD', '#2FBF71')
open(os.path.join(rd, 'ic_fg.xml'), 'w').write(fg)
if os.path.exists(os.path.join(A, 'local.properties')): shutil.copy(os.path.join(A, 'local.properties'), AF)
print('ok', len(data), 'bytes of French data')
