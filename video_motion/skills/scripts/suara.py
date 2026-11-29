#!/usr/bin/env python3
# konten-animasi v2 - Hybrid Procedural Audio & SFX Synthesizer (Gabungan PANDUAN-VIDEO-MOTION + ScreenRecordID)
"""Synthesize multi-layered background music, procedural sound effects (SFX), and optional VO ducking mix.

Usage:
  python suara.py <durasi> <start1,start2,...> <folder_out> [kejadian.json] [--mood warm|epic|ceria|chill] [--vo vo-gabungan.wav]

Outputs in <folder_out>:
  - musik-sintetis.wav : Layered procedural music (bass, pluck arpeggio, warm stereo pad, gentle percussion)
  - sfx-sintetis.wav   : Procedural SFX synced to scene transitions and kejadian.json cues
  - audio-final.wav    : (If --vo is passed) Complete master mix of VO + SFX + Auto-Ducked Music!
"""
import argparse, json, math, pathlib, random, struct, sys, wave

SR = 32000
P = 2 * math.pi

NOTE_FREQ = {
    'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
    'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
    'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'G5': 783.99, 'A5': 880.00
}

PROGRESSIONS = {
    'warm':  [('A3','C4','E4'), ('F3','A3','C4'), ('C4','E4','G4'), ('G3','B3','D4')],
    'ceria': [('C4','E4','G4'), ('G3','B3','D4'), ('A3','C4','E4'), ('F3','A3','C4')],
    'epic':  [('A3','C4','E4'), ('F3','A3','C4'), ('D3','F3','A3'), ('E3','G3','B3')],
    'chill': [('F3','A3','C4','E4'), ('G3','B3','D4','F4'), ('E3','G3','B3','D4'), ('A3','C4','E4','G4')]
}

def save_wav(path, buf, sr=SR):
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1.0, min(1.0, v)) * 32000)) for v in buf))

def read_wav_mono(path, target_sr=SR):
    with wave.open(str(path), 'rb') as w:
        nch = w.getnchannels()
        fr = w.getframerate()
        nf = w.getnframes()
        raw = w.readframes(nf)
    samples = struct.unpack(f'<{nf * nch}h', raw)
    if nch > 1:
        samples = [sum(samples[i:i+nch]) // nch for i in range(0, len(samples), nch)]
    floats = [s / 32768.0 for s in samples]
    if fr == target_sr:
        return floats
    # Linear resample to target_sr
    ratio = fr / target_sr
    out_len = int(len(floats) / ratio)
    out = [0.0] * out_len
    for i in range(out_len):
        pos = i * ratio
        idx = int(pos)
        frac = pos - idx
        if idx + 1 < len(floats):
            out[i] = floats[idx] * (1 - frac) + floats[idx + 1] * frac
        elif idx < len(floats):
            out[i] = floats[idx]
    return out

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('durasi', type=float)
    ap.add_argument('starts', help='comma-separated scene start times')
    ap.add_argument('out_dir')
    ap.add_argument('kejadian', nargs='?', default=None)
    ap.add_argument('--mood', default='warm', choices=['warm', 'ceria', 'epic', 'chill'])
    ap.add_argument('--vo', default=None, help='Optional VO wav file to auto-duck and mix into audio-final.wav')
    a = ap.parse_args()

    D = a.durasi
    ST = [float(x) for x in a.starts.split(',') if x.strip()]
    out_dir = pathlib.Path(a.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    EV = json.loads(pathlib.Path(a.kejadian).read_text(encoding='utf-8')) if a.kejadian and pathlib.Path(a.kejadian).exists() else []

    N = int(D * SR)
    rg = random.Random(7)

    # 1. SYNTHESIZE LAYERED MUSIC (Pad + Pluck Arpeggio + Warm Sub-Bass + Soft Beat)
    chords = PROGRESSIONS.get(a.mood, PROGRESSIONS['warm'])
    bpm = 100 if a.mood in ('warm', 'chill') else 116
    beat_sec = 60.0 / bpm
    bar_sec = beat_sec * 4

    m = [0.0] * N
    for i in range(N):
        t = i / SR
        bar_idx = int(t // bar_sec)
        ch = chords[bar_idx % len(chords)]
        freqs = [NOTE_FREQ[n] for n in ch]
        u = (t % bar_sec) / bar_sec
        env_bar = min(1.0, u * 8.0) * min(1.0, (1.0 - u) * 8.0)

        # Warm pad + overtone
        pad_v = sum(math.sin(P * f * t) + 0.35 * math.sin(2 * P * f * t) for f in freqs) / (len(freqs) * 1.6)
        # Sub bass on root note
        root_f = freqs[0] * 0.5
        bass_v = math.sin(P * root_f * t) * 0.35
        # Gentle arpeggio pluck every half-beat
        step_sec = beat_sec * 0.5
        arp_idx = int(t // step_sec)
        arp_t = t % step_sec
        arp_f = freqs[arp_idx % len(freqs)] * 2.0
        arp_env = math.exp(-arp_t * 9.0) * min(1.0, arp_t / 0.006)
        arp_v = (math.sin(P * arp_f * t) + 0.25 * math.sin(2 * P * arp_f * t)) * arp_env * 0.22

        fade_master = min(1.0, t / 1.2) * min(1.0, max(0.0, (D - t) / 1.8))
        m[i] = (pad_v * env_bar * 0.45 + bass_v * env_bar + arp_v) * fade_master * 0.65

    save_wav(out_dir / 'musik-sintetis.wav', m)

    # 2. SYNTHESIZE RICH TACTILE SFX (12 types from PANDUAN-VIDEO-MOTION + ScreenRecordID)
    s = [0.0] * N

    def nada(t0, f0, f1, d, g, kotak=False):
        idx0 = int(t0 * SR)
        dn = int(d * SR)
        ph = 0.0
        for j in range(dn):
            if 0 <= idx0 + j < N:
                p = j / dn
                ph += P * (f0 + (f1 - f0) * p) / SR
                v = math.sin(ph)
                if kotak:
                    v = (1.0 if v > 0 else -1.0) * 0.5
                s[idx0 + j] += v * ((1.0 - p) ** 2.1) * g

    def bising(t0, d, g, k0=0.3, k1=0.3, naik=False):
        idx0 = int(t0 * SR)
        dn = int(d * SR)
        lp = 0.0
        for j in range(dn):
            if 0 <= idx0 + j < N:
                p = j / dn
                lp += (rg.uniform(-1.0, 1.0) - lp) * (k0 + (k1 - k0) * p)
                env = (math.sin(math.pi * p) ** 2) if naik else ((1.0 - p) ** 2)
                s[idx0 + j] += lp * g * env

    B = {
        'desis':   lambda t: bising(t - 0.15, 0.35, 0.55, 0.05, 0.38, True),
        'whoosh':  lambda t: bising(t - 0.18, 0.40, 0.60, 0.04, 0.42, True),
        'pop':     lambda t: nada(t, 580, 260, 0.11, 0.32),
        'plink':   lambda t: (nada(t, 920, 1480, 0.14, 0.24), nada(t + 0.03, 1480, 1960, 0.18, 0.16)),
        'ketuk':   lambda t: (nada(t, 820, 820, 0.055, 0.22), bising(t, 0.02, 0.20, 0.8, 0.8)),
        'tick':    lambda t: bising(t, 0.025, 0.22, 0.75, 0.85),
        'gores':   lambda t: [bising(t + x * 0.05, 0.045, 0.13, 0.6, 0.6, True) for x in range(8)],
        'cap':     lambda t: (nada(t, 140, 42, 0.28, 0.52), bising(t, 0.07, 0.32, 0.2, 0.2)),
        'thud':    lambda t: (nada(t, 120, 38, 0.30, 0.55), bising(t, 0.08, 0.30, 0.18, 0.18)),
        'impact':  lambda t: (nada(t, 110, 32, 0.55, 0.65), bising(t, 0.25, 0.38, 0.25, 0.08)),
        'benar':   lambda t: (nada(t, 1046.5, 1046.5, 0.7, 0.18), nada(t + 0.08, 1568.0, 1568.0, 0.8, 0.16)),
        'salah':   lambda t: (nada(t, 220, 220, 0.15, 0.16, True), nada(t + 0.17, 174.6, 174.6, 0.26, 0.16, True)),
        'sparkle': lambda t: [nada(t + idx * 0.05, fq, fq, 0.45, 0.11) for idx, fq in enumerate((880, 1174.6, 1318.5, 1760, 2093))],
        'puncak':  lambda t: (nada(t, 130, 42, 0.32, 0.55), bising(t, 0.55, 0.24, 0.15, 0.03),
                              [nada(t, f, f, 1.5, 0.08) for f in (220, 329.63, 440, 523.25)])
    }

    # Always add subtle transition whoosh at scene boundaries
    for st_t in ST[1:]:
        B['desis'](st_t)
    # Trigger explicit scene cues from kejadian
    if EV:
        for e in EV:
            j = e.get('jenis') or e.get('type')
            if j in B:
                B[j](float(e['t']))
    else:
        for st_t in ST[1:]:
            B['ketuk'](st_t + 0.32)

    save_wav(out_dir / 'sfx-sintetis.wav', s)

    # 3. OPTIONAL MASTER MIX WITH VOICE-OVER + AUTO SIDECHAIN DUCKING
    if a.vo and pathlib.Path(a.vo).exists():
        vo_buf = read_wav_mono(a.vo, SR)
        mix = [0.0] * N
        # Compute voice envelope for smooth sidechain ducking (attack ~30ms, release ~350ms)
        env = 0.0
        att = 1.0 - math.exp(-1.0 / (0.03 * SR))
        rel = 1.0 - math.exp(-1.0 / (0.35 * SR))
        for i in range(N):
            v = vo_buf[i] if i < len(vo_buf) else 0.0
            av = abs(v)
            env += (av - env) * (att if av > env else rel)
            # Music ducks from 0.24 down to 0.09 when VO is speaking
            duck = max(0.35, 1.0 - min(1.0, env * 5.5) * 0.65)
            val = v * 0.95 + s[i] * 0.48 + m[i] * 0.24 * duck
            mix[i] = math.tanh(val)
        save_wav(out_dir / 'audio-final.wav', mix)
        print('Audio sintetis & master mix selesai: musik-sintetis.wav, sfx-sintetis.wav, audio-final.wav')
    else:
        print('Audio sintetis selesai: musik-sintetis.wav, sfx-sintetis.wav')

if __name__ == '__main__':
    main()
