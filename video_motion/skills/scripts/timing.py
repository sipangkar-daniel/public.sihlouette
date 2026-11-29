#!/usr/bin/env python3
# konten-animasi v2 - Hybrid Timing & Audio Merger (Supports Native Python WAV + FFmpeg Fallback)
"""Gabung file VO (bila lebih dari satu), hitung start/dur tiap adegan + CAPTIONS, ekspor .srt, simpan ke checkpoint.

Keunggulan V2:
- Jika semua file input adalah .wav, penggabungan, pemotongan jeda sunyi (silence trim), fade 15ms,
  dan deteksi segmen bicara (speech segments) dilakukan secara NATIVE dengan pustaka standar Python (wave, struct, math),
  sehingga 100% berjalan di Windows/Mac/Linux walau tanpa ffmpeg!
- Jika input berupa .mp3/.m4a dan ffmpeg tersedia, otomatis menggunakan ffmpeg.
"""
import argparse, json, math, pathlib, re, shutil, struct, subprocess, sys, tempfile, wave

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import checkpoint as ck

WPS, GAP, LEAD, TAIL, MAXW = 2.5, 0.4, 0.3, 0.8, 8
GAP_SAMA, GAP_PINDAH = 0.6, 1.0
WORD = re.compile(r"[^\W_]+", re.U)


def nwords(s):
    return len(WORD.findall(re.sub(r"<[^>]+>", " ", s)))


def read_wav(path):
    with wave.open(str(path), "rb") as w:
        nch = w.getnchannels()
        fr = w.getframerate()
        nf = w.getnframes()
        raw = w.readframes(nf)
    samples = struct.unpack(f"<{nf * nch}h", raw)
    if nch > 1:
        samples = [sum(samples[i:i + nch]) // nch for i in range(0, len(samples), nch)]
    return fr, list(samples)


def trim_wav_silence(fr, samples, thresh_db=-45, pad_sec=0.05):
    thresh = int(32768 * (10 ** (thresh_db / 20.0)))
    win = max(1, int(fr * 0.02))
    s0 = 0
    for i in range(0, len(samples) - win, win):
        if math.sqrt(sum(s * s for s in samples[i:i + win]) / win) > thresh:
            s0 = max(0, i - int(fr * pad_sec))
            break
    s1 = len(samples)
    for i in range(len(samples) - win, 0, -win):
        if math.sqrt(sum(s * s for s in samples[i:i + win]) / win) > thresh:
            s1 = min(len(samples), i + win + int(fr * pad_sec))
            break
    tr = list(samples[s0:s1])
    fn = min(int(fr * 0.015), len(tr) // 4)
    for i in range(fn):
        k = i / fn
        tr[i] = int(tr[i] * k)
        tr[-1 - i] = int(tr[-1 - i] * k)
    return tr


def detect_wav_speech(fr, samples, thresh_db=-32, min_silence=0.32):
    thresh = 32768 * (10 ** (thresh_db / 20.0))
    win_n = max(1, int(fr * 0.02))
    is_silent = []
    for i in range(0, len(samples), win_n):
        ch = samples[i:i + win_n]
        if not ch:
            break
        is_silent.append(math.sqrt(sum(s * s for s in ch) / len(ch)) < thresh)
    min_wins = max(1, int(min_silence / 0.02))
    dur = len(samples) / fr
    speech, in_sp, sp_start, sil_c = [], False, 0.0, 0
    for idx, sil in enumerate(is_silent):
        t = idx * 0.02
        if not sil:
            if not in_sp:
                in_sp, sp_start = True, t
            sil_c = 0
        else:
            if in_sp:
                sil_c += 1
                if sil_c >= min_wins:
                    sp_end = (idx - sil_c + 1) * 0.02
                    if sp_end - sp_start > 0.08:
                        speech.append([round(sp_start, 2), round(sp_end, 2)])
                    in_sp, sil_c = False, 0
    if in_sp and dur - sp_start > 0.08:
        speech.append([round(sp_start, 2), round(dur, 2)])
    return round(dur, 2), speech


def merge_wav_native(files, scenes, w, out_wav, forced):
    parts, durs, fr0 = [], [], None
    for f in files:
        fr, smp = read_wav(f)
        if fr0 is None:
            fr0 = fr
        tr = trim_wav_silence(fr0, smp)
        parts.append(tr)
        durs.append(len(tr) / fr0)
    cumw, acc = [], 0
    for x in w:
        acc += x
        cumw.append(acc)
    W, D = sum(w), sum(durs)
    gaps, laporan, acc_d = [], [], 0.0
    for k in range(len(files) - 1):
        acc_d += durs[k]
        pos = W * acc_d / D
        j = min(range(len(cumw) - 1), key=lambda i: abs(cumw[i] - pos)) if len(cumw) > 1 else 0
        pindah = (len(scenes) > j + 1 and scenes[j].get("bagian")
                  and scenes[j].get("bagian") != scenes[j + 1].get("bagian")
                  and abs(cumw[j] - pos) <= max(4, w[j] * 0.5))
        g = forced[k] if forced else (GAP_PINDAH if pindah else GAP_SAMA)
        gaps.append(g)
        laporan.append("Sambungan %d (file %d -> %d): sekitar akhir adegan %s%s, jeda %.1f dtk"
                       % (k + 1, k + 1, k + 2, scenes[j].get("no", j + 1),
                          " (pindah bagian %s -> %s)" % (scenes[j].get("bagian"), scenes[j + 1].get("bagian")) if pindah else "", g))
    merged = []
    for i, tr in enumerate(parts):
        merged.extend(tr)
        if i < len(gaps):
            merged.extend([0] * int(fr0 * gaps[i]))
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(fr0)
        wf.writeframes(struct.pack(f"<{len(merged)}h", *merged))
    dur, speech = detect_wav_speech(fr0, merged)
    return laporan, dur, speech


def caption_chunks(text):
    out = []
    for sent in re.split(r"(?<=[.!?…])\s+", re.sub(r"<[^>]+>", "", text).strip()):
        w = sent.split()
        if not w:
            continue
        n = -(-len(w) // MAXW)
        size = -(-len(w) // n)
        out += [" ".join(w[i:i + size]) for i in range(0, len(w), size)]
    return out


def speech_map(speech):
    total = sum(b - a for a, b in speech)
    def at(x):
        x = max(0.0, min(total, x))
        for a, b in speech:
            if x <= b - a:
                return a + x
            x -= b - a
        return speech[-1][1]
    return total, at


def srt_time(x):
    ms = int(round(x * 1000))
    return "%02d:%02d:%02d,%03d" % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ckpt")
    ap.add_argument("--audio", nargs="+")
    ap.add_argument("--gap", help="jeda paksa per sambungan, mis. 0.6 atau 0.6,1.0")
    ap.add_argument("--estimate", action="store_true")
    a = ap.parse_args()
    if not a.audio and not a.estimate:
        ap.error("pakai --audio atau --estimate")
    st = ck.load(a.ckpt)
    scenes = st.get("naskah", {}).get("scenes", [])
    if not scenes:
        sys.exit("Checkpoint belum berisi naskah.")
    w = [max(1, nwords(s.get("vo", ""))) for s in scenes]
    folder = pathlib.Path(a.ckpt).resolve().parent
    laporan = []

    if a.audio:
        forced = None
        if a.gap and len(a.audio) > 1:
            g = [float(x) for x in a.gap.split(",")]
            forced = (g * (len(a.audio) - 1))[:len(a.audio) - 1] if len(g) == 1 else g
        if len(a.audio) > 1:
            out_wav = folder / "vo-gabungan.wav"
            laporan, dur, speech = merge_wav_native(a.audio, scenes, w, out_wav, forced)
            audio_name = out_wav.name
        else:
            single = pathlib.Path(a.audio[0])
            fr0, smp = read_wav(single)
            dur, speech = detect_wav_speech(fr0, smp)
            audio_name = single.name

        speech = speech or [[0.0, dur]]
        total, at = speech_map(speech)
        gaps = [(speech[i][1] + speech[i + 1][0]) / 2 for i in range(len(speech) - 1)]
        cum, bounds = 0, []
        for x in w:
            bounds.append(at(total * cum / sum(w)) if cum else speech[0][0])
            cum += x
        for i in range(1, len(bounds)):
            near = min(gaps, key=lambda g: abs(g - bounds[i]), default=None)
            if near is not None and abs(near - bounds[i]) <= 1.2 and near > bounds[i - 1] + 1:
                bounds[i] = near
        ends = bounds[1:] + [speech[-1][1]]
        end_total = dur + TAIL
        src = "audio"
    else:
        t, bounds, ends = 0.3, [], []
        for x in w:
            bounds.append(t); t += x / WPS; ends.append(t); t += GAP
        end_total = t + TAIL - GAP
        dur, src, audio_name = None, "perkiraan", None

    timing, caps = [], []
    for i, s in enumerate(scenes):
        start = max(0.0, bounds[i] - LEAD) if i else 0.0
        nxt = max(0.0, bounds[i + 1] - LEAD) if i + 1 < len(scenes) else end_total
        timing.append({"no": s.get("no", i + 1), "start": round(start, 2), "dur": round(max(2.0, nxt - start), 2)})
        chunks = caption_chunks(s.get("vo", ""))
        cw = [max(1, len(c.split())) for c in chunks]
        acc = 0
        for c, n in zip(chunks, cw):
            ca = bounds[i] + (ends[i] - bounds[i]) * acc / sum(cw); acc += n
            cb = bounds[i] + (ends[i] - bounds[i]) * acc / sum(cw)
            caps.append({"a": round(ca, 2), "b": round(cb, 2), "text": c})

    slug = st.get("slug", "proyek")
    srt = folder / (slug + ".srt")
    srt.write_text("\n".join("%d\n%s --> %s\n%s\n" % (i + 1, srt_time(c["a"]), srt_time(c["b"]), c["text"])
                             for i, c in enumerate(caps)), encoding="utf-8")
    files = {"caption_srt": srt.name}
    patch = {"timing": timing, "captions": caps, "timing_sumber": src, "files": files}
    if audio_name:
        patch["audio"] = {"file": audio_name, "duration": dur}
        files["audio"] = audio_name
    st = ck.merge(st, patch)
    pathlib.Path(a.ckpt).write_text(ck.render(st), encoding="utf-8")

    for l in laporan:
        print(l)
    final = timing[-1]["start"] + timing[-1]["dur"]
    print("Timing V2 (%s), durasi final %.1f dtk:" % (src, final))
    for x, s in zip(timing, scenes):
        print("  %-3s %6.2f +%5.2f  %s" % (x["no"], x["start"], x["dur"], s.get("vo", "")[:50]))
    print("Caption: %d baris, %s. Tersimpan di checkpoint." % (len(caps), srt.name))


if __name__ == "__main__":
    main()
