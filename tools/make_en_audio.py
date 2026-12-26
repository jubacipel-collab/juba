#!/usr/bin/env python3
"""Generates packs-en/audio: every English phrase of the app with natural British female voices, each recording
checked by a speech recogniser (Whisper small.en). For each phrase the voices below are tried in order, and the first
recording in which the recogniser hears exactly the right words is kept. Phrases no voice passes are listed in
verification.tsv (marked ??) and keep the first voice's recording.
Voices: Kokoro bf_emma / bf_lily / bf_isabella / bf_alice (en-gb), then Piper en_GB jenny_dioco and cori.
Needs: pip install kokoro-onnx piper-tts sherpa-onnx soundfile ; models in MODELS (see README)."""
import json, subprocess, sys, os, re, wave, warnings, numpy as np, soundfile as sf
warnings.filterwarnings('ignore')
from kokoro_onnx import Kokoro
from piper import PiperVoice, SynthesisConfig
import sherpa_onnx
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, 'packs-en', 'audio'); M = os.environ['MODELS']
K = Kokoro(f'{M}/kokoro/model.onnx', f'{M}/kokoro/voices.bin')
PJ = PiperVoice.load(f'{M}/piper/en_GB-jenny_dioco-medium.onnx'); PC = PiperVoice.load(f'{M}/piper/en_GB-cori-high.onnx')
A = f'{M}/whisper/small.en-'
REC = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=A + 'encoder.int8.onnx', decoder=A + 'decoder.int8.onnx', tokens=A + 'tokens.txt', num_threads=4)
RP_FIX = [('ˈansə', 'ˈɑːnsə'), ('dˈans', 'dˈɑːns'), ('fˈast', 'fˈɑːst')]   # BATH words: long RP vowel
LETTER = dict(zip('abcdefghijklmnopqrstuvwxyz', 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Zed'.split()))
LSOUND = {'a': 'a ay eh', 'b': 'b bee be', 'c': 'c see sea', 'd': 'd dee', 'e': 'e ee', 'f': 'f eff', 'g': 'g gee', 'h': 'h aitch', 'i': 'i eye aye', 'j': 'j jay', 'k': 'k kay', 'l': 'l el', 'm': 'm em', 'n': 'n en', 'o': 'o oh', 'p': 'p pee', 'q': 'q queue cue', 'r': 'r ar are', 's': 's ess', 't': 't tee tea', 'u': 'u you', 'v': 'v vee', 'w': 'w', 'x': 'x ex', 'y': 'y why', 'z': 'z zed said zedd'}
SPOKEN = {'hmm': 'Hmm.'}
EQ = {'their': "they're", 'there': "they're", 'lena': 'lina', 'leena': 'lina', 'cannot': 'can not', 'okay': 'ok', 'goodbye': 'good bye', '2': 'to', 'too': 'to', 'two': 'to',
      '0': 'zero', '1': 'one', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten', 'whats': "what's", 'colour': 'color', 'grey': 'gray', 'mum': 'mom', 'mummy': 'mommy'}
def norm(x):
    x = x.lower().replace('’', "'").replace('i am', "i'm").replace('it is', "it's").replace('-', ' ')
    return ' '.join(' '.join(EQ.get(t, t) for t in re.sub(r"[^a-z0-9' ]", ' ', x).split()).split())
def accept(key, got):
    g = norm(got)
    if re.fullmatch(r'[a-z]', key): return g in LSOUND[key].split() or g == LETTER[key].lower()
    w = norm(key)
    if 'youba' in w: return re.fullmatch(re.escape(w).replace('youba', r"[a-z']+( [a-z']+)?"), g) is not None
    return g == w
def asr(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    a = np.concatenate([np.zeros(8000, np.float32), np.frombuffer(raw, dtype=np.float32), np.zeros(8000, np.float32)])
    s = REC.create_stream(); s.accept_waveform(16000, a); REC.decode_stream(s); return s.result.text.strip()
LNAME_PH = {'a': 'ˈeɪ', 'i': 'ˈaɪ', 'u': 'jˈuː', 'o': 'ˈəʊ', 'y': 'wˈaɪ', 'e': 'ˈiː'}
def lead_letter(t):
    m = re.match(r'^([A-Za-z])( is for .*)$', t); return m
def kok(voice, speed=0.88):
    def f(t, wav):
        m = lead_letter(t)
        ph = (LNAME_PH[m.group(1).lower()] + ' ' + K.tokenizer.phonemize(m.group(2).strip(), 'en-gb')) if m and m.group(1).lower() in LNAME_PH else K.tokenizer.phonemize(t, 'en-gb')
        for x, y in RP_FIX: ph = ph.replace(x, y)
        s, sr = K.create(ph, voice=voice, speed=speed, is_phonemes=True); sf.write(wav, s, sr)
    return f
def pip(v, ls):
    def f(t, wav):
        with wave.open(wav, 'wb') as w: v.synthesize_wav(t, w, syn_config=SynthesisConfig(length_scale=ls, noise_scale=0.5, noise_w_scale=0.6))
    return f
ENGINES = [('emma', kok('bf_emma')), ('lily', kok('bf_lily')), ('isabella', kok('bf_isabella')), ('alice', kok('bf_alice')),
           ('jenny', pip(PJ, 1.15)), ('jenny-slow', pip(PJ, 1.35)), ('cori', pip(PC, 1.15))]
EXTRA = [('emma-slow', kok('bf_emma', 0.75)), ('lily-slow', kok('bf_lily', 0.75)), ('emma-fast', kok('bf_emma', 1.0)), ('lily-fast', kok('bf_lily', 1.0)),
         ('isabella-slow', kok('bf_isabella', 0.75)), ('alice-slow', kok('bf_alice', 0.75)), ('jenny-fast', pip(PJ, 1.0)), ('cori-slow', pip(PC, 1.35))]
UPDATE = '--update' in sys.argv
if UPDATE: ENGINES = ENGINES + EXTRA
def to_mp3(wav, mp3):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'adelay=80,apad=pad_dur=0.25,loudnorm=I=-16:TP=-1.5', '-ar', '22050', '-ac', '1', '-b:a', '48k', mp3], check=True)
pieces = json.load(open(sys.argv[1]))
old_idx = json.load(open(os.path.join(OUT, 'index.json'))) if UPDATE else {}
old_rep = {l.split('\t')[1]: l for l in open(os.path.join(OUT, 'verification.tsv')).read().splitlines()} if UPDATE else {}
if not UPDATE:
    for f in os.listdir(OUT):
        if f.endswith('.mp3'): os.remove(os.path.join(OUT, f))
seen = {}
for k, text in pieces:
    k2 = re.sub(r'^\d+ ', '', k) if re.match(r'^\d+ [a-z]+$', k) else (k[0] if re.fullmatch(r'([a-z])\1', k) else k)
    if re.fullmatch(r'([a-z] +)+[a-z]?|[a-z ]*  [a-z ]*', k2) and len(k2) > 2: continue
    if k2 in seen: continue
    seen[k2] = LETTER[k2] + '.' if re.fullmatch(r'[a-z]', k2) else SPOKEN.get(k2, text if k2 == k else k2)
idx, report, wav = {}, [], os.path.join(OUT, '_tmp.wav')
used = set(old_idx.values()); nxt = [len(used)]
def newname():
    while f'e{nxt[0]:03d}.mp3' in used: nxt[0] += 1
    used.add(f'e{nxt[0]:03d}.mp3'); return f'e{nxt[0]:03d}.mp3'
for i, (k, t) in enumerate(sorted(seen.items())):
    if UPDATE and k in old_idx and old_rep.get(k, '').startswith('OK'):
        idx[k] = old_idx[k]; report.append(old_rep[k]); continue
    f = old_idx.get(k) or (newname() if UPDATE else f'e{i:03d}.mp3'); idx[k] = f; mp3 = os.path.join(OUT, f); first = None; res = None
    for name, eng in ENGINES:
        eng(t, wav); to_mp3(wav, mp3 + '.try.mp3'); got = asr(mp3 + '.try.mp3')
        if first is None: first = (name, got); os.replace(mp3 + '.try.mp3', mp3 + '.first.mp3')
        if accept(k, got):
            res = (name, got); os.replace(mp3 + '.try.mp3' if os.path.exists(mp3 + '.try.mp3') else mp3 + '.first.mp3', mp3); break
    if res is None: os.replace(mp3 + '.first.mp3', mp3); res = (first[0], first[1])
    for x in (mp3 + '.first.mp3', mp3 + '.try.mp3'):
        if os.path.exists(x): os.remove(x)
    ok = accept(k, res[1]); report.append(f"{'OK' if ok else '??'}\t{k}\t{res[0]}\t{res[1]}"); print(report[-1], flush=True)
os.path.exists(wav) and os.remove(wav)
for f in set(os.listdir(OUT)) - set(idx.values()):
    if f.endswith('.mp3'): os.remove(os.path.join(OUT, f))
json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'), ensure_ascii=False)
open(os.path.join(OUT, 'verification.tsv'), 'w').write('\n'.join(report) + '\n')
print(len(idx), 'clips', sum(r.startswith('OK') for r in report), 'verified')
