#!/usr/bin/env python3
"""Generates packs-en/audio: every English phrase of the app, British neural voice (Kokoro, bf_emma, en-gb).
Needs: pip install kokoro-onnx soundfile ; KOKORO_DIR with kokoro-v1.0.onnx (as model.onnx) and voices-v1.0.bin (as voices.bin)
from https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0"""
import json, subprocess, sys, os, re, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro
KD = os.environ.get('KOKORO_DIR', '.'); K = Kokoro(os.path.join(KD, 'model.onnx'), os.path.join(KD, 'voices.bin'))
# BATH words take the long RP vowel (dɑːns, not dans)
RP_FIX = [('ˈansə', 'ˈɑːnsə'), ('dˈans', 'dˈɑːns'), ('fˈast', 'fˈɑːst')]
NAMES = dict(zip('abcdefghijklmnopqrstuvwxyz', 'ay bee see dee ee eff gee aitch eye jay kay el em en oh pee queue ar ess tee you vee double-you ex why zed'.split()))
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
    if re.fullmatch(r'[a-z]', k2): t = NAMES[k2] + '.'   # single letter: its British name (zed)
    seen[k2] = t
for i, (k, t) in enumerate(sorted(seen.items())):
    f = f'e{i:03d}.mp3'; idx[k] = f
    ph = K.tokenizer.phonemize(t, 'en-gb')
    for x, y in RP_FIX: ph = ph.replace(x, y)
    smp, sr = K.create(ph, voice='bf_emma', speed=0.85, is_phonemes=True); sf.write(wav, smp, sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'adelay=80,apad=pad_dur=0.2,loudnorm=I=-16:TP=-1.5', '-ar', '24000', '-ac', '1', '-b:a', '40k', os.path.join(OUT, f)], check=True)
json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'), ensure_ascii=False)
print(len(idx), 'clips')
