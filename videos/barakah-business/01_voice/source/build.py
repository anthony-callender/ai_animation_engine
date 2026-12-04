import json, subprocess, numpy as np, os, sys
T = os.environ['TEMP'] + '/bv5/'; SR = 44100
WS = r'C:\Users\minec\OneDrive\Desktop\animation-voice-workspace-2026-09-29\animation-voice-workspace\videos\barakah-business'
al = json.load(open(T + 'align.json', encoding='utf-8')); ch = al['characters']; st = al['character_start_times_seconds']; en = al['character_end_times_seconds']
# tokens
toks, cur = [], None
for c, a, b in zip(ch, st, en):
    if c == ' ':
        if cur: toks.append(cur); cur = None
        continue
    if cur is None: cur = [c, a, b]
    else: cur[0] += c; cur[2] = b
if cur: toks.append(cur)
import re
for t in toks: t[0] = re.sub(r'/ˈ[^/]*/', 'Barakah', t[0])
# merge "join Barakah dot com"
out = []; i = 0
while i < len(toks):
    if [t[0] for t in toks[i:i+4]] == ['join', 'Barakah', 'dot', 'com']:
        out.append(['JoinBarakah.com', toks[i][1], toks[i+3][2]]); i += 4
    else: out.append(toks[i]); i += 1
old = json.load(open(WS + r'\02_transcript\words.json', encoding='utf-8'))
print(len(out), len(old['words']))
mism = [(a[0], b['text']) for a, b in zip(out, old['words']) if a[0] != b['text']]; print('mismatch', mism[:10])
x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',T+'v4t.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
# gaps between words
gaps = [(out[k][2], out[k+1][1], out[k][0]) for k in range(len(out)-1) if out[k+1][1]-out[k][2] > 0.45]
for g in gaps: print(f'{g[2]:18s} {g[1]-g[0]:.2f}')
print('lead', out[0][1], 'tail', len(x)/SR - out[-1][2])
json.dump(out, open(T + 'tokens.json', 'w', encoding='utf-8'), ensure_ascii=False)
