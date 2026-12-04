# D: Suhail's word at its NATURAL length (no squeezing, no pitch shift), joined with 30 ms equal-power overlaps at
# energy minima; the extra time is removed from the middle of the next pause so the scene timing barely moves.
import sys, json, subprocess, numpy as np
WS = r'C:\Users\minec\OneDrive\Desktop\animation-voice-workspace-2026-09-29\animation-voice-workspace'
SRC = WS + r'\videos\barakah-business\01_voice\source'; OUT = sys.argv[1]; SR = 44100
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def wav(x,p): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',p],input=x.astype(np.float32).tobytes())
def env(x, n=441): return np.sqrt(np.convolve(x**2, np.ones(n)/n, 'same'))
base = dec(SRC + r'\a_tts.mp3'); E = env(base)
al = json.load(open(SRC + r'\a_tts_align.json')); ch = ''.join(al['characters']); st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
ref = dec(SRC + r'\ref_phrase_hope.mp3'); e = env(ref)
s0, s1 = int((39.18-38.70)*SR), int((39.70-38.70)*SR); w = ref[s0:s1]; on = np.where(e[s0:s1] > e[s0:s1].max()*0.025)[0]
F = 1324; tt = np.linspace(0, np.pi/2, F); C, S = np.cos(tt), np.sin(tt)
word = ref[s0+on[0]-200-F:s0+on[-1]+500+F].copy()
def minpt(t, span=0.035):
    A, B = int((t-span)*SR), int((t+span)*SR); return A + int(np.argmin(E[A:B]))
punct = [k for k, c in enumerate(ch) if c in '.?!,' and k+2 < len(ch)]
ops, pos, cutsum = [], 0, {}
while True:
    i = ch.find('Barakah', pos)
    if i < 0: break
    pos = i+1; A, B = minpt(st[i]), minpt(en[i+6]+0.02)
    # keep the TTS's own "B" (burst + vowel onset, continuous with the previous word), switch to Suhail's word inside the first vowel
    eb = env(base[A:B], 220); tv = int(np.argmax(eb > eb.max()*0.12)) + int(0.03*SR)
    ew = env(word, 220); rv = int(np.argmax(ew > ew.max()*0.12)) + int(0.03*SR)
    wc = word[rv - F//2:]
    g = np.sqrt(np.mean(base[A:B]**2))/(np.sqrt(np.mean(wc[F:-F]**2))+1e-9)
    ops.append(('rep', A + tv, B, wc*g)); delta = len(wc) - F - (B - A - tv)
    need = delta
    for k in punct:
        if k <= i+7 or need <= 0: continue
        g0, g1 = en[k], st[k+2]; room = int((g1-g0-0.22)*SR) - cutsum.get(k, 0)
        if room > 0 and g0*SR > B + 3*F:
            take = min(room, need); cutsum[k] = cutsum.get(k, 0) + take; need -= take
    if need > 0: print('unabsorbed', need/SR)
for k, d in cutsum.items():
    m = int((en[k]+st[k+2])/2*SR); ops.append(('cut', m-d//2, m-d//2+d, None))
ops.sort(key=lambda o: o[1]); print([(k, round(A/SR,2), round(B/SR,2)) for k,A,B,_ in ops])
# chunks: (array, old_start or None); consecutive chunks overlap by F
chunks, cur = [], 0
for kind, A, B, x in ops:
    chunks.append((base[cur:A+F//2], cur))
    if kind == 'rep': chunks.append((x, None))
    cur = B-F//2
chunks.append((base[cur:], cur))
out = chunks[0][0]; starts = [0]
for arr, _ in chunks[1:]:
    starts.append(len(out)-F); out = np.concatenate([out[:-F], out[-F:]*C + arr[:F]*S, arr[F:]])
def remap(t):
    s = t*SR
    for (arr, o), ns in zip(chunks, starts):
        if o is not None and o <= s < o+len(arr): return (ns + s - o)/SR
    best = max(((ns, o, len(arr)) for (arr, o), ns in zip(chunks, starts) if o is not None and o <= s), key=lambda q: q[1])
    return (best[0] + min(s - best[1], best[2]))/SR
wj = WS + r'\videos\barakah-business\02_transcript\words.json'; W = json.load(open(wj))
bi = 0; words = []
rep_chunks = [(ns, len(a)) for (a, o), ns in zip(chunks, starts) if o is None]
for wd in W['words']:
    if 'Barakah' in wd['text'] and not wd['text'].startswith('JoinBarakah'):
        ns, L = rep_chunks[bi]; bi += 1; a, b = (ns+F/2)/SR, (ns+L-F/2)/SR
    elif wd['text'].startswith('JoinBarakah'):
        ns, L = rep_chunks[bi]; bi += 1; a, b = remap(wd['start']), remap(wd['end'])
    else: a, b = remap(wd['start']), remap(wd['end'])
    words.append({**wd, 'start': round(a, 3), 'end': round(b, 3)})
print('Barakah words mapped', bi, 'len', len(base)/SR, '->', len(out)/SR)
wav(out, f'{OUT}/D_natural.wav'); json.dump(words, open(f'{OUT}/D_words.json', 'w'))
for wd in words:
    if wd['text'].rstrip('.,!?') in ('Welcome','Barakah,','Barakah','network','Joining','JoinBarakah.com','click','program','Join','today','Grow','Together'): print(' ', wd['text'], wd['start'])
