import json, subprocess, numpy as np, os
B6 = os.path.dirname(os.path.abspath(__file__)) + '/'; B5 = B6.replace('bv6', 'bv5'); SR = 44100
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
x = dec(B5 + 'v4t_take2.mp3'); al = json.load(open(B5 + 'align_take2.json', encoding='utf-8'))
C, S, E = list(al['characters']), list(al['character_start_times_seconds']), list(al['character_end_times_seconds'])
PICK = {"From restaurants": 'c2_v6_2', "Joining /": 'c3_v1_2', "Visit join": 'c4_v0_2', "The /": 'c5_v0_2', "Join / today": 'c6_v1_2'}
ENDS = {"From restaurants": 'network.', "Joining /": 'minute!', "Visit join": 'Business.', "The /": 'initiatives.', "Join / today": 'Together.'}
# work on the original as a list of (audio, chars, starts, ends) segments; replace sentence spans at silence midpoints
text = ''.join(C)
def find(prefix):
    if '/' in prefix:
        a, b = prefix.split('/', 1); i = 0
        while True:
            i = text.find(a + '/ˈ', i); assert i >= 0
            j = text.find('/', i + len(a) + 1)
            if text[j+1:].startswith(b): return i
            i += 1
    return text.find(prefix)
spans = []
for pre, name in PICK.items():
    i = find(pre); j = text.find(ENDS[pre], i) + len(ENDS[pre]) - 1
    t0 = (E[i-2] + S[i]) / 2 if i > 1 else 0; t1 = (E[j] + S[j+2]) / 2 if j + 2 < len(S) else len(x)/SR
    spans.append((i, j, t0, t1, name))
spans.sort()
out_audio, oc, os_, oe = [], [], [], []; pos_c, pos_t, shift = 0, 0.0, 0.0
def fade(a, n=441):
    if len(a) < 2 * n: return a
    a = a.copy(); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a
for i, j, t0, t1, name in spans:
    # original up to t0
    out_audio.append(fade(x[int(pos_t*SR):int(t0*SR)]))
    for k in range(pos_c, i): oc.append(C[k]); os_.append(S[k] + shift); oe.append(E[k] + shift)
    if pos_c < i and C[i-1] == ' ': pass
    # candidate: speech only, padded to keep the original silence on both sides
    y = dec(B6 + name + '.mp3'); ca = json.load(open(B6 + name + '.json', encoding='utf-8'))
    cs, ce = ca['character_start_times_seconds'], ca['character_end_times_seconds']
    env = np.sqrt(np.convolve(y**2, np.ones(441)/441, 'same')); on = np.where(env > 0.01)[0]
    a0, a1 = max(0, on[0] - 441) / SR, min(len(y), on[-1] + 2205) / SR
    pre_sil, post_sil = S[i] - t0, t1 - E[j]
    seg = np.concatenate([np.zeros(int(pre_sil*SR)), y[int(a0*SR):int(a1*SR)], np.zeros(int(max(0, post_sil - (a1 - ce[-1]))*SR))])
    base_t = t0 + shift
    for c, s, e in zip(ca['characters'], cs, ce): oc.append(c); os_.append(base_t + pre_sil + s - a0); oe.append(base_t + pre_sil + e - a0)
    out_audio.append(fade(seg)); new_len = len(seg) / SR
    shift += new_len - (t1 - t0); pos_t = t1; pos_c = j + 1
    print(name, f'orig {t1-t0:.2f}s -> {new_len:.2f}s')
out_audio.append(x[int(pos_t*SR):])
for k in range(pos_c, len(C)): oc.append(C[k]); os_.append(S[k] + shift); oe.append(E[k] + shift)
y = np.concatenate(out_audio)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',B5 + 'v4t.mp3'],input=y.astype(np.float32).tobytes())
json.dump({'characters': oc, 'character_start_times_seconds': os_, 'character_end_times_seconds': oe}, open(B5 + 'align.json','w',encoding='utf-8'), ensure_ascii=False)
print('total', len(y)/SR, ''.join(oc)[-80:])
