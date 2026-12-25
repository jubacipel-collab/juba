#!/usr/bin/env python3
"""Lecture d'une lettre, d'un son ou d'une syllabe française isolée -> phonèmes espeak-ng (voix mb-fr4).
On écrit nous-mêmes la prononciation pour ne pas dépendre des devinettes du moteur (ex. « doi » = [dwa])."""
LETTERS = {'a': 'a', 'b': 'be', 'c': 'se', 'd': 'de', 'e': 'Y', 'f': 'Ef', 'g': 'Ze', 'h': 'aS', 'i': 'i', 'j': 'Zi', 'k': 'ka', 'l': 'El', 'm': 'Em', 'n': 'En', 'o': 'o', 'p': 'pe', 'q': 'ky',
           'r': 'Er', 's': 'Es', 't': 'te', 'u': 'y', 'v': 've', 'w': 'dublve', 'x': 'iks', 'y': 'igrEk', 'z': 'zEd', 'é': 'e', 'è': 'E', 'ê': 'E'}
SOUNDS = {'ou': 'u', 'on': 'O~', 'an': 'A~', 'en': 'A~', 'in': 'E~', 'un': 'W~', 'ch': 'S:', 'oi': 'wa', 'au': 'o', 'eau': 'o', 'eu': 'Y', 'ai': 'E', 'gn': 'n^', 'ill': 'ij', 'ui': 'yi'}
SPECIAL = {'tee': 'ti', 'rot': 'rOt', 'qu': 'ky', 'zza': 'dza', 'bot': 'bo', 'nard': 'nar', 'man': 'mA~', 'pom': 'pOm', 'ciel': 'sjEl', 'père': 'pEr', 'mère': 'mEr', 'erre': 'Er', 'midi': 'midi'}
VOW = [('eau', 'o'), ('oi', 'wa'), ('ou', 'u'), ('ui', 'yi'), ('au', 'o'), ('ai', 'E'), ('ei', 'E'), ('eu', 'Y'), ('ie', 'jE'), ('ia', 'ja'), ('io', 'jo'),
       ('é', 'e'), ('è', 'E'), ('ê', 'E'), ('a', 'a'), ('i', 'i'), ('y', 'i'), ('o', 'o'), ('u', 'y'), ('e', 'Y')]
NAS = [('on', 'O~'), ('an', 'A~'), ('en', 'A~'), ('in', 'E~'), ('ain', 'E~'), ('un', 'W~')]
SOFT = ('e', 'i', 'y', 'é', 'è', 'ê')

def g2p(tok):
    w = tok.lower()
    if w in SPECIAL: return SPECIAL[w]
    if len(w) == 1 or w in ('é', 'è'): return LETTERS.get(w, w)
    if w in SOUNDS: return SOUNDS[w]
    out, i, nv = [], 0, 0
    nvowels = sum(1 for c in w if c in 'aeiouyéèê')
    while i < len(w):
        rest = w[i:]
        # nasales : voyelle + n en fin de syllabe (jamais avant une voyelle)
        hit = next(((g, p) for g, p in NAS if rest.startswith(g) and (len(rest) == len(g) or rest[len(g)] not in 'aeiouyéèn')), None)
        if hit: out.append(hit[1]); i += len(hit[0]); nv += 1; continue
        hit = next(((g, p) for g, p in VOW if rest.startswith(g)), None)
        if hit:
            g, p = hit
            if g == 'e' and i == len(w) - 1 and nv > 0: i += 1; continue        # e muet final (père, ble -> on garde ci-dessous)
            out.append(p); i += len(g); nv += 1; continue
        c = w[i]; nxt = w[i + 1] if i + 1 < len(w) else ''
        if rest.startswith('ch'): out.append('S'); i += 2; continue
        if rest.startswith('gn'): out.append('n^'); i += 2; continue
        if rest.startswith('qu'): out.append('k'); i += 2; continue
        if rest.startswith('gu') and len(rest) > 2 and rest[2] in SOFT: out.append('g'); i += 2; continue
        if rest.startswith('ss') or rest.startswith('rr') or rest.startswith('ll') or rest.startswith('tt') or rest.startswith('zz'): out.append({'s': 's', 'r': 'r', 'l': 'l', 't': 't', 'z': 'dz'}[c]); i += 2; continue
        last = i == len(w) - 1
        if last and c in 'sdtx' and nv > 0 and len(w) >= 3: i += 1; continue   # lettre finale muette : dis, pis, ris, nard
        m = {'c': 's' if nxt in SOFT else 'k', 'g': 'Z' if nxt in SOFT else 'g', 'j': 'Z', 'h': '', 'x': 'ks', 'q': 'k', 'w': 'w'}.get(c, c)
        out.append(m); i += 1
    ph = ''.join(out)
    if w.endswith('e') and len(w) >= 3 and w[-2] not in 'aeiouyéè' and not ph.endswith('Y') and nvowels == 1: ph += 'Y'  # ble, gre, vre lues seules
    return ph

def stressed(ph):  # accent sur la dernière voyelle
    import re
    m = list(re.finditer(r"(O~|A~|E~|W~|wa|[aeiouyEOYW@])", ph))
    if not m: return ph
    k = m[-1].start(); return ph[:k] + "'" + ph[k:]

if __name__ == '__main__':
    import sys, json
    for t in sys.argv[1:]: print(t, g2p(t))
