import json, urllib.request, base64, os, sys, subprocess
sys.path.insert(0, os.path.dirname(__file__)); from stress import score, dec
WS = r'C:\Users\minec\OneDrive\Desktop\animation-voice-workspace-2026-09-29\animation-voice-workspace'
KEY = [l.split('=', 1)[1].strip() for l in open(WS + r'\.env') if l.startswith('ELEVEN_API_KEY=')][0]
T = os.path.dirname(__file__) + '/'
SENTS = {2: ("From restaurants and retail stores to professional services, over 150 businesses are already benefiting from the {B} network.", "Welcome to Barakah, Montreal's largest Muslim-friendly loyalty program, connecting local businesses with our growing community.", "Simply offer an exclusive discount."),
 3: ("Joining {B} is FREE and takes just one minute!", "and our members can discover your business, visit your location and redeem your offers.", "Visit join Barakah dot com"),
 4: ("Visit join {B} dot com and click on Sign Up as a Business.", "Joining Barakah is FREE and takes just one minute!", "Once approved, you can easily manage your business profile"),
 5: ("The {B} program was created by the CYD Center to help support youth programs and community initiatives.", "And the best part? You're making a difference!", "So, while you're growing your business,"),
 6: ("Join {B} today. Grow your business. Strengthen our community. Together.", "you're also investing in the next generation.", "")}
res = {}
for n, (s, prev, nxt) in SENTS.items():
    for vi, B in enumerate(['/ˈbɑɹəkə/', '/ˈbɑːɹəkə/']):
        for take in range(3):
            body = {'text': s.format(B=B), 'model_id': 'eleven_v4_turbo', 'voice_settings': {'speed': 1.06}, 'previous_text': prev}
            if nxt: body['next_text'] = nxt
            r = urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/tnSpp4vdxKPjI9w0GnoV/with-timestamps?output_format=mp3_44100_128',
                data=json.dumps(body).encode(), headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
            try: d = json.load(urllib.request.urlopen(r, timeout=180))
            except urllib.error.HTTPError as e: print('ERR', e.code, e.read()[:200]); sys.exit(1)
            name = f'c{n}_v{vi}_{take}'; open(T + name + '.mp3', 'wb').write(base64.b64decode(d['audio_base64']))
            al = d['alignment']; json.dump(al, open(T + name + '.json', 'w', encoding='utf-8'), ensure_ascii=False)
            ch = ''.join(al['characters']); i = ch.find('/ˈ'); j = ch.find('/', i + 1)
            sc = score(dec(T + name + '.mp3'), al['character_start_times_seconds'][i] - 0.02, al['character_end_times_seconds'][j] + 0.03)
            res[name] = sc; print(name, sc, flush=True)
json.dump({k: (float(v[0]) if v else None) for k, v in res.items()}, open(T + 'scores.json', 'w'))
