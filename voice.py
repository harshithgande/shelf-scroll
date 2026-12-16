# Reads lines aloud with Kokoro, a voice model that runs on this computer. Started by record.js.
# In:  one JSON object per line, {"wav": path, "json": path, "lines": [[text, how to say it], ...]}
# Out: the recording, and when each line and word is spoken: {text: [start, end, [from, length, start, end, ...]]}
import json, os, sys, warnings

HERE = os.path.dirname(os.path.abspath(__file__))
MODELS = os.path.join(HERE, ".voice", "models")
os.environ.update(HF_HOME=MODELS, HF_HUB_DISABLE_TELEMETRY="1", PYTORCH_ENABLE_MPS_FALLBACK="1")
if os.path.isdir(MODELS): os.environ["HF_HUB_OFFLINE"] = "1"
warnings.filterwarnings("ignore")
import numpy as np
import soundfile as sf
from kokoro import KPipeline

VOICE, RATE, GAP = sys.argv[1], 24000, 0.4
pipe = KPipeline(lang_code=VOICE[0], repo_id="hexgrad/Kokoro-82M")
# Names the voice gets wrong on its own, in its own sound alphabet.
pipe.g2p.lexicon.golds.update({
    "Feynman": "fˈInmən", "Sethi": "sˈATi", "Ramit": "ɹəmˈit", "Cabane": "kəbˈɑn", "Feuer": "fˈYəɹ", "Feingersh": "fˈInɡəɹʃ",
    "Whitefield": "wˈɪtfˌild", "Bethe": "bˈATə", "Disraeli": "dɪzɹˈAli", "Frédéric": "fɹˌɛdəɹˈik", "Brochet": "bɹOʃˈA",
    "Milne": "mˈɪln", "Jerome": "ʤəɹˈOm", "Dyrsmid": "dˈɜɹzmɪd", "Sivers": "sˈɪvəɹz", "Nah": "nˈɑ", "nah": "nˈɑ",
})
rest = np.zeros(int(RATE * GAP), dtype=np.float32)

for job in sys.stdin:
    job = json.loads(job)
    sound, times, at = [], {}, 0.0
    for text, spoken in job["lines"]:
        start, end, look, words = at, at, 0, []
        for r in pipe(spoken, voice=VOICE, speed=1):
            for t in r.tokens or []:
                w = t.text.strip()
                if t.start_ts is None or t.end_ts is None or not any(c.isalnum() for c in w): continue
                i = text.find(w, look)
                if i < 0 or i - look > 25: continue      # said differently from how it's written: no mark for this word
                words += [i, len(w), round(at + t.start_ts, 2), round(at + t.end_ts, 2)]
                look = i + len(w)
            a = r.audio.numpy()
            sound.append(a)
            at += len(a) / RATE
            end = at
            if "--show" in sys.argv: print("   ", r.graphemes, "|", r.phonemes, flush=True)
        times[text] = [round(start, 2), round(end, 2), words]
        sound.append(rest)
        at += GAP
    sf.write(job["wav"], np.concatenate(sound), RATE)
    with open(job["json"], "w") as f: json.dump(times, f, ensure_ascii=False, separators=(",", ":"))
    print("done " + job["json"], flush=True)
