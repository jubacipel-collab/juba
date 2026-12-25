#!/usr/bin/env python3
"""Generates packs-fr/audio/*.mp3: isolated French letters, sounds and syllables, from our own phonemes (fr_g2p)."""
import json, subprocess, sys, os, tempfile
sys.path.insert(0, os.path.dirname(__file__)); from fr_g2p import g2p, stressed
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, 'packs-fr', 'audio')
tokens = json.load(open(sys.argv[1]))   # [[token, ...], ...] gathered from the app
for f in os.listdir(OUT):
    if f.endswith('.mp3'): os.remove(os.path.join(OUT, f))
idx, report, wav = {}, [], os.path.join(tempfile.gettempdir(), 'frsyl.wav')
for i, t in enumerate(sorted({x[0] for x in tokens})):
    ph = stressed(g2p(t)); f = f's{i:03d}.mp3'; idx[t] = f
    got = subprocess.run(['espeak-ng', '-v', 'mb-fr4', '-q', '-x', f'[[{ph}]]'], capture_output=True, text=True).stdout.strip()
    report.append(f'{t}\t[{ph}]\t{got}')
    subprocess.run(['espeak-ng', '-v', 'mb-fr4', '-s', '105', '-g', '4', '-w', wav, f'[[{ph}]]'], stderr=subprocess.DEVNULL, check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,apad=pad_dur=0.15,loudnorm=I=-16', '-ar', '22050', '-ac', '1', '-b:a', '40k', os.path.join(OUT, f)], check=True)
json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'), ensure_ascii=False)
open(os.path.join(OUT, 'prononciation.tsv'), 'w').write('\n'.join(report) + '\n')
print(len(idx), 'clips')
