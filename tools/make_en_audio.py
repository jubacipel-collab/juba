#!/usr/bin/env python3
"""Generates packs-en/audio: every English phrase of the app, British RP voice (espeak-ng + MBROLA en1)."""
import json, subprocess, sys, os, re, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, 'packs-en', 'audio')
pieces = json.load(open(sys.argv[1]))          # [[key, text], ...] collected from the app
for f in os.listdir(OUT):
    if f.endswith('.mp3'): os.remove(os.path.join(OUT, f))
idx, wav = {}, os.path.join(tempfile.gettempdir(), 'en.wav')
def key(k):
    m = re.match(r'^([a-z])\1$', k) or None
    return m.group(1) if m else (re.sub(r'^\d+ ', '', k) if re.match(r'^\d+ [a-z]+$', k) else k)
seen = {}
for k, text in pieces:
    k2 = key(k)
    if re.fullmatch(r'([a-z] +)+[a-z]?|[a-z ]*  [a-z ]*', k2) and len(k2) > 2: continue   # spelled-out letters with gaps: phone voice
    if k2 in seen: continue
    t = text if k2 == k else k2
    if re.fullmatch(r'[a-z]', k2): t = k2.upper()       # single letter: its name
    seen[k2] = t
for i, (k, t) in enumerate(sorted(seen.items())):
    f = f'e{i:03d}.mp3'; idx[k] = f
    subprocess.run(['espeak-ng', '-v', 'mb-en1', '-s', '120', '-w', wav, t], stderr=subprocess.DEVNULL, check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'adelay=100,apad=pad_dur=0.2,volume=6dB,alimiter=limit=0.95', '-ar', '16000', '-ac', '1', '-b:a', '32k', os.path.join(OUT, f)], check=True)
json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'), ensure_ascii=False)
print(len(idx), 'clips')
