# Full Barakah narration in Hope's voice with Suhail's pronunciation of "Barakah":
# 1) TTS with character timestamps  2) Suhail's "Barakah" (walkthrough 39.26 s) -> Hope via speech-to-speech
# 3) splice that word over every "Barakah"  4) speech-to-speech the whole spliced track -> one seamless Hope take.
import sys, json, base64, subprocess, urllib.request, numpy as np, uuid
KEY, OUT, REF = sys.argv[1], sys.argv[2], sys.argv[3]
VOICE, SR = 'tnSpp4vdxKPjI9w0GnoV', 44100
SCRIPT = ("Looking to attract new customers, increase sales and grow your business? "
 "Welcome to Barakah, Montreal's largest Muslim-friendly loyalty program, connecting local businesses with our growing community. "
 "From restaurants and retail stores to professional services, over 150 businesses are already benefiting from the Barakah network. "
 "Simply offer an exclusive discount, and our members can discover your business, visit your location and redeem your offers. "
 "Joining Barakah is FREE and takes just one minute! Visit join Barakah dot com and click on Sign Up as a Business. "
 "Once approved, you can easily manage your business profile, update your offers, add multiple discounts and upload photos to showcase your business. "
 "And the best part? You're making a difference! The Barakah program was created by the CYD Center to help support youth programs and community initiatives. "
 "So, while you're growing your business, you're also investing in the next generation. "
 "Join Barakah today. Grow your business. Strengthen our community. Together.")
def post(url, body=None, files=None):
    if files:
        bnd = uuid.uuid4().hex; parts = []
        for k, v in (body or {}).items(): parts.append(f'--{bnd}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
        for k, (fn, data) in files.items(): parts.append(f'--{bnd}\r\nContent-Disposition: form-data; name="{k}"; filename="{fn}"\r\nContent-Type: audio/wav\r\n\r\n'.encode() + data + b'\r\n')
        data = b''.join(parts) + f'--{bnd}--\r\n'.encode(); ct = f'multipart/form-data; boundary={bnd}'
    else: data, ct = json.dumps(body).encode(), 'application/json'
    return urllib.request.urlopen(urllib.request.Request(url, data=data, headers={'xi-api-key': KEY, 'Content-Type': ct}), timeout=300).read()
def dec(path):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
def wav(x, path): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', path], input=x.astype(np.float32).tobytes())
def sts(path, out):
    audio = post(f'https://api.elevenlabs.io/v1/speech-to-speech/{VOICE}?output_format=mp3_44100_128',
                 {'model_id': 'eleven_english_sts_v2', 'remove_background_noise': 'true'}, {'audio': ('in.wav', open(path, 'rb').read())})
    open(out, 'wb').write(audio)
# 1) TTS
d = json.loads(post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128',
    {'text': SCRIPT, 'model_id': 'eleven_multilingual_v2', 'voice_settings': {'stability': 0.45, 'similarity_boost': 0.8, 'style': 0.35, 'use_speaker_boost': True}}))
open(f'{OUT}/a_tts.mp3', 'wb').write(base64.b64decode(d['audio_base64'])); json.dump(d['alignment'], open(f'{OUT}/a_tts_align.json', 'w'))
base = dec(f'{OUT}/a_tts.mp3')
# 2) reference word: Suhail "welcome to Barakah" -> Hope
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '38.70', '-to', '39.75', '-i', REF, '-ac', '1', '-ar', str(SR), f'{OUT}/ref_phrase.wav'])
sts(f'{OUT}/ref_phrase.wav', f'{OUT}/ref_phrase_hope.mp3')
ref = dec(f'{OUT}/ref_phrase_hope.mp3')
w0, w1 = int((39.24 - 38.70) * SR), int((39.60 - 38.70) * SR)   # the word inside the phrase (whisper: 39.26-39.56)
word = ref[w0:min(w1, len(ref))]
# trim silence around the word
env = np.convolve(np.abs(word), np.ones(441) / 441, 'same'); on = np.where(env > env.max() * 0.08)[0]
word = word[max(0, on[0] - 220):on[-1] + 220]
wav(word, f'{OUT}/ref_word_hope.wav')
# 3) splice over each "Barakah" in the TTS, matched in length and loudness
al = d['alignment']; chars = ''.join(al['characters']); st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
out, pos, n = base.copy(), 0, 0
while True:
    i = chars.find('Barakah', pos)
    if i < 0: break
    pos = i + 1; a, b = st[i], en[i + 6]; A, B = int(a * SR), int(b * SR)
    tgt = B - A; ratio = len(word) / tgt
    stretched_path = f'{OUT}/w{n}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{OUT}/ref_word_hope.wav', '-af', f'atempo={min(2.0, max(0.5, ratio)):.4f}', stretched_path])
    w = dec(stretched_path)[:tgt]
    if len(w) < tgt: w = np.pad(w, (0, tgt - len(w)))
    g = np.sqrt(np.mean(base[A:B] ** 2)) / (np.sqrt(np.mean(w ** 2)) + 1e-9); w = w * g
    f = min(441, tgt // 4); ramp = np.linspace(0, 1, f)
    w[:f] = w[:f] * ramp + base[A:A + f] * (1 - ramp); w[-f:] = w[-f:] * ramp[::-1] + base[B - f:B] * (1 - ramp[::-1])
    out[A:B] = w; n += 1; print(f'spliced #{n} at {a:.2f}-{b:.2f}s (stretch x{1/ratio:.2f})')
wav(out, f'{OUT}/b_spliced.wav')
# 4) whole-track speech-to-speech for one seamless voice
sts(f'{OUT}/b_spliced.wav', f'{OUT}/c_final_sts.mp3')
print('tts', len(base) / SR, 's; final', len(dec(f'{OUT}/c_final_sts.mp3')) / SR, 's')
