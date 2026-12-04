import json, urllib.request, base64, os
WS = r'C:\Users\minec\OneDrive\Desktop\animation-voice-workspace-2026-09-29\animation-voice-workspace'
KEY = [l.split('=', 1)[1].strip() for l in open(WS + r'\.env') if l.startswith('ELEVEN_API_KEY=')][0]
B = '/ˈbɑɹəkə/'
SCRIPT = ("Looking to attract new customers, increase sales and grow your business? "
 f"Welcome to {B}, Montreal's largest Muslim-friendly loyalty program, connecting local businesses with our growing community. "
 f"From restaurants and retail stores to professional services, over 150 businesses are already benefiting from the {B} network. "
 "Simply offer an exclusive discount, and our members can discover your business, visit your location and redeem your offers. "
 f"Joining {B} is FREE and takes just one minute! Visit join {B} dot com and click on Sign Up as a Business. "
 "Once approved, you can easily manage your business profile, update your offers, add multiple discounts and upload photos to showcase your business. "
 f"And the best part? You're making a difference! The {B} program was created by the CYD Center to help support youth programs and community initiatives. "
 "So, while you're growing your business, you're also investing in the next generation. "
 f"Join {B} today. Grow your business. Strengthen our community. Together.")
r = urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/tnSpp4vdxKPjI9w0GnoV/with-timestamps?output_format=mp3_44100_128',
    data=json.dumps({'text': SCRIPT, 'model_id': 'eleven_v4_turbo', 'voice_settings': {'speed': 1.1}}).encode(), headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
d = json.load(urllib.request.urlopen(r, timeout=300))
T = os.environ['TEMP'] + '/bv5/'
open(T + 'v4t.mp3', 'wb').write(base64.b64decode(d['audio_base64']))
al = d.get('alignment') or d.get('normalized_alignment'); json.dump(al, open(T + 'align.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('chars', len(al['characters']), 'end', al['character_end_times_seconds'][-1]); print(''.join(al['characters'])[60:200])
