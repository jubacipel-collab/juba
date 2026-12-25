#!/usr/bin/env python3
"""يبني تطبيق «مختبر الرياضيات» المستقل: www-math و android-math من www و android."""
import os, re, shutil, json, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, WM = os.path.join(ROOT, 'www'), os.path.join(ROOT, 'www-math')
shutil.rmtree(WM, ignore_errors=True); shutil.copytree(W, WM); shutil.copy(os.path.join(ROOT, 'tools', 'math-app.js'), WM); shutil.copy(os.path.join(ROOT, 'tools', 'lab2.js'), WM)
# الرياضيات وحدها: نُبقي حزم الرياضيات فقط
src = open(os.path.join(W, 'books.js'), encoding='utf8').read()
packs = json.loads(src[src.index('[') : src.rindex(']') + 1])
packs = [p for p in packs if p['subject'] == 'math']
open(os.path.join(WM, 'books.js'), 'w', encoding='utf8').write("'use strict';\nwindow.BOOK_PACKS = " + json.dumps(packs, ensure_ascii=False) + ';\n')
idx = open(os.path.join(WM, 'index.html'), encoding='utf8').read()
idx = idx.replace('<script src="subjects.js"></script>', '<script src="lab2.js"></script>\n<script src="subjects.js"></script>\n<script src="math-app.js"></script>')
idx = re.sub(r'<title>.*?</title>', '<title>مختبر الرياضيات – السنة الأولى</title>', idx)
open(os.path.join(WM, 'index.html'), 'w', encoding='utf8').write(idx)
os.remove(os.path.join(W, 'math-app.js')) if False else None
sw = open(os.path.join(WM, 'sw.js'), encoding='utf8').read().replace("const C='riyadiyati-", "const C='rmath-").replace("'lab.js',", "'lab.js','lab2.js','math-app.js',")
open(os.path.join(WM, 'sw.js'), 'w', encoding='utf8').write(sw)
man = json.load(open(os.path.join(WM, 'manifest.webmanifest'), encoding='utf8'))
man.update(name='مختبر الرياضيات – السنة الأولى', short_name='مختبر الرياضيات', theme_color='#8e6cff')
json.dump(man, open(os.path.join(WM, 'manifest.webmanifest'), 'w', encoding='utf8'), ensure_ascii=False)
ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#8e6cff"/><circle cx="256" cy="256" r="190" fill="#fff8ec"/><g fill="#ff7a45"><rect x="222" y="120" width="68" height="200" rx="16"/><rect x="156" y="186" width="200" height="68" rx="16"/></g><g fill="#d4934a"><rect x="168" y="350" width="22" height="70" rx="8"/><rect x="200" y="350" width="22" height="70" rx="8"/><rect x="232" y="350" width="22" height="70" rx="8"/><rect x="264" y="350" width="22" height="70" rx="8"/><rect x="296" y="350" width="22" height="70" rx="8"/><rect x="328" y="350" width="22" height="70" rx="8"/></g><rect x="160" y="376" width="198" height="16" rx="7" fill="#ef4b5f"/></svg>'
open(os.path.join(WM, 'icon.svg'), 'w').write(ICON)
# أندرويد
A, AM = os.path.join(ROOT, 'android'), os.path.join(ROOT, 'android-math')
shutil.rmtree(AM, ignore_errors=True)
shutil.copytree(A, AM, ignore=shutil.ignore_patterns('build', '.gradle', '*.keystore', 'local.properties'))
g = open(os.path.join(AM, 'app', 'build.gradle'), encoding='utf8').read()
g = g.replace('applicationId "dz.riyadiyati.app"', 'applicationId "dz.riyadiyati.math"').replace("'../../www'", "'../../www-math'")
g = re.sub(r'versionCode \d+', 'versionCode 3', g); g = re.sub(r'versionName "[^"]+"', 'versionName "1.2"', g)
open(os.path.join(AM, 'app', 'build.gradle'), 'w', encoding='utf8').write(g)
mf = os.path.join(AM, 'app', 'src', 'main', 'AndroidManifest.xml')
mtxt = open(mf, encoding='utf8').read().replace('android:label="رياضياتي وأكثر"', 'android:label="مختبر الرياضيات"')
open(mf, 'w', encoding='utf8').write(mtxt)
rd = os.path.join(AM, 'app', 'src', 'main', 'res', 'drawable')
open(os.path.join(rd, 'ic_bg.xml'), 'w').write('<shape xmlns:android="http://schemas.android.com/apk/res/android"><solid android:color="#8E6CFF"/></shape>')
fg = open(os.path.join(rd, 'ic_fg.xml')).read().replace('#3D8BFD', '#FF7A45')
open(os.path.join(rd, 'ic_fg.xml'), 'w').write(fg)
if os.path.exists(os.path.join(A, 'local.properties')): shutil.copy(os.path.join(A, 'local.properties'), AM)
print('ok', len(packs), 'math packs')
