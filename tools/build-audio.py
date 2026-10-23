"""Original synthesized wooden clicks and a restrained final chime (no sampled media)."""
from pathlib import Path
import math, random, struct, wave
root = Path(__file__).resolve().parent.parent
rate, duration = 48000, 3.4
samples = [0.0] * round(rate * duration)
rng = random.Random(4444)
for start, freq, amp in [(0.34,420,.24),(.56,530,.22),(.78,630,.21),(1.0,800,.20)]:
    for j in range(round(.14*rate)):
        t=j/rate
        attack=min(1,t/.002)
        sound=(math.sin(2*math.pi*freq*t)*math.exp(-48*t)+.23*rng.uniform(-1,1)*math.exp(-90*t))*attack*amp
        samples[round(start*rate)+j] += sound
for j in range(round(.58*rate)):
    t=j/rate
    samples[round(1.25*rate)+j] += .065*min(1,t/.008)*math.exp(-7*t)*(math.sin(2*math.pi*1046.5*t)+.35*math.sin(2*math.pi*1568*t))
target=root/'brand'/'quad-d-intro.wav'
target.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(target),'wb') as out:
    out.setnchannels(1); out.setsampwidth(2); out.setframerate(rate)
    out.writeframes(b''.join(struct.pack('<h',round(max(-1,min(1,s)) * 32767)) for s in samples))
print(target)
