import json, subprocess, numpy as np, sys
SR = 16000
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def f0(seg):
    hop, win, fs = 160, 640, []
    for i in range(0, len(seg)-win, hop):
        f = seg[i:i+win]*np.hanning(win)
        if np.sqrt(np.mean(f**2)) < 0.01: fs.append(np.nan); continue
        ac = np.correlate(f, f, 'full')[win-1:]; lo, hi = SR//450, SR//110; k = lo+int(np.argmax(ac[lo:hi]))
        fs.append(SR/k if ac[k]/(ac[0]+1e-9) > 0.45 else np.nan)
    return np.array(fs)
def score(x, a, b):
    seg = x[int(a*SR):int(b*SR)]
    e = np.sqrt(np.convolve(seg**2, np.ones(320)/320, 'same'))[::160]
    p = f0(seg); n = min(len(e), len(p)); e, p = e[:n], p[:n]
    # syllable nuclei: energy peaks separated by >= 70 ms
    es = np.convolve(e, np.ones(3)/3, 'same'); thr = e.max()*0.15
    cand = [k for k in range(1, len(es)-1) if es[k] >= es[k-1] and es[k] > es[k+1] and es[k] > thr]
    pk = []
    for k in sorted(cand, key=lambda k: -es[k]):
        if all(abs(k-q) >= 7 for q in pk): pk.append(k)
    pk = np.array(sorted(pk), dtype=int)
    if len(pk) < 2: return None
    pk = pk[:3]
    L = 20*np.log10(e[pk]+1e-9); P = [np.nanmedian(p[max(0,k-3):k+4]) for k in pk]
    dl = L[0]-L[1]; dp = 12*np.log2(P[0]/P[1]) if P[0]==P[0] and P[1]==P[1] else 0
    gap1 = (pk[1]-pk[0]); gap2 = (pk[2]-pk[1]) if len(pk) > 2 else gap1
    return round(dl/2 + dp + 4*np.log2(gap1/max(gap2,1)), 2), round(dl,1), round(dp,1), len(pk)
if __name__ == '__main__':
    al = json.load(open(sys.argv[2], encoding='utf-8')); ch = ''.join(al['characters']); st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
    x = dec(sys.argv[1]); i = 0
    while True:
        i = ch.find('/ˈ', i)
        if i < 0: break
        j = ch.find('/', i+1); print(f'{st[i]:6.2f}', score(x, st[i]-0.02, en[j]+0.03)); i = j+1
