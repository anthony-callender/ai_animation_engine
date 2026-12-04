import json, subprocess, numpy as np, os
T = os.environ['TEMP'] + '/bv5/'; SR = 44100; KEEP = 0.28
WS = r'C:\Users\minec\OneDrive\Desktop\animation-voice-workspace-2026-09-29\animation-voice-workspace\videos\barakah-business'
x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',T+'v4t.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
log = subprocess.run(['ffmpeg','-hide_banner','-i',T+'v4t.mp3','-af','silencedetect=noise=-38dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
import re
sil = [(float(e)-float(d), float(e)) for e, d in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)', log)]
cuts = []
for a, b in sil:
    if b > len(x)/SR - 0.05: continue      # leave the end alone
    rm = (b-a) - KEEP
    if rm > 0.02: m = (a+b)/2; cuts.append((m-rm/2, m+rm/2))
F = 220; pieces = []; cur = 0
for a, b in cuts:
    A, B = int(a*SR), int(b*SR); seg = x[cur:A].copy(); pieces.append(seg); cur = B
pieces.append(x[cur:])
y = np.concatenate(pieces)
def remap(t):
    return t - sum(min(max(t-a, 0), b-a) for a, b in cuts)
toks = json.load(open(T + 'tokens.json', encoding='utf-8'))
end = remap(toks[-1][2]); dur = round(end + 0.45, 2)
y = np.pad(y, (0, max(0, int(dur*SR) - len(y))))[:int(dur*SR)]
y[-int(0.05*SR):] *= np.linspace(1, 0, int(0.05*SR))
TARGET = 61.0; tempo = min(1.06, max(1.0, dur / TARGET))
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'rubberband=tempo={tempo:.5f}:formant=preserved','-b:a','192k',WS + r'\01_voice\voice.mp3'],input=y.astype(np.float32).tobytes())
_r = remap; remap = lambda t: _r(t) / tempo; dur = round(dur / tempo, 2); print('tempo', round(tempo, 4))
W = json.load(open(WS + r'\02_transcript\words.json', encoding='utf-8'))
for w, t in zip(W['words'], toks): w['start'], w['end'] = round(remap(t[1]), 3), round(remap(t[2]), 3)
W['duration'] = dur; W['model'] = 'elevenlabs-alignment (eleven_v4_turbo, inline IPA)'
json.dump(W, open(WS + r'\02_transcript\words.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print('cuts', len(cuts), 'removed', round(sum(b-a for a,b in cuts),2), 's  duration', dur)
for w in W['words']:
    if w['text'] in ('Welcome','From','Simply','Joining','JoinBarakah.com','Once','And','So,','Join','Together.'): print(' ', w['text'], w['start'])
