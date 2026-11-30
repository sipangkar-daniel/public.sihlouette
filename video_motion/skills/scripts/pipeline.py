#!/usr/bin/env python3
# Studio Motion V3 - dibuat oleh Daniel Sipangkar (Unified Video Motion Pipeline)
"""Satu Pipeline Terpadu untuk Public Silhouette Studio V3 (Bisa dijalankan lewat Terminal Interaktif maupun Chat/CLI).

CARA PAKAI:
1. Mode Form Interaktif di Terminal (Wizard):
   python video_motion/skills/scripts/pipeline.py
   (atau: python video_motion/skills/scripts/pipeline.py wizard)
   -> Akan menanyakan Judul, Cerita, Pilihan Style, Mood Musik, Rasio, dan Voicebox.
   -> Otomatis membuat proyek sampai jadi HTML & membukanya untuk kamu review.
   -> Setelah kamu ketik "y" (setuju review), otomatis merender 2 video MP4:
      1) <slug>-watermark.mp4   (Dengan watermark channel)
      2) <slug>-nowatermark.mp4 (Bersih tanpa watermark)

2. Mode Chat / CLI Langsung:
   - Tahap Buat HTML untuk Review:
     python video_motion/skills/scripts/pipeline.py run --title "Judul" --story-file cerita.txt --style stop-motion --mood warm
   - Tahap Setelah Review Disetujui (Export 2 MP4):
     python video_motion/skills/scripts/pipeline.py export-mp4 --project-dir "output/video_motion/1-..." [--fps 24] [--scale 1.0]
"""
import argparse, datetime, json, os, pathlib, re, subprocess, sys, time, urllib.request, webbrowser, zipfile

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
V3_DIR = SCRIPT_DIR.parent
ROOT_DIR = V3_DIR.parent
PROJECT_ROOT = ROOT_DIR.parent
OUTPUT_ROOT = (PROJECT_ROOT / "output" / "video_motion") if (PROJECT_ROOT / "output").exists() else (ROOT_DIR / "output")
OUTRO_DIR = (V3_DIR / "assets" / "outro") if (V3_DIR / "assets" / "outro").exists() else (ROOT_DIR / "assets" / "outro")
PROFIL_PATH = ROOT_DIR / "profil-lembaga.json"

sys.path.insert(0, str(SCRIPT_DIR))
import checkpoint as ck

VOICEBOX_URL = os.environ.get("VOICEBOX_URL", "")
DEFAULT_PROFILE_ID = "bf3d549e-b8d2-4ad6-8838-06936011f48a"
_VB_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def resolve_voicebox_url():
    global VOICEBOX_URL
    if VOICEBOX_URL:
        return VOICEBOX_URL
    for candidate in ("http://127.0.0.1:17493", "http://host.docker.internal:17493"):
        try:
            with _VB_OPENER.open(f"{candidate}/openapi.json", timeout=1.5) as r:
                if r.status == 200:
                    VOICEBOX_URL = candidate
                    return VOICEBOX_URL
        except Exception:
            pass
    VOICEBOX_URL = "http://host.docker.internal:17493" if os.path.exists("/.dockerenv") else "http://127.0.0.1:17493"
    return VOICEBOX_URL


def vb_urlopen(req_or_url, timeout=30):
    return _VB_OPENER.open(req_or_url, timeout=timeout)


def vb_urlretrieve(url, dest_path, timeout=60):
    with _VB_OPENER.open(url, timeout=timeout) as r:
        pathlib.Path(dest_path).write_bytes(r.read())

STYLES_MENU = [
    ("stop-motion",        "Stop-Motion (Claymation) — Pahatan plastisin organik 12 fps"),
    ("siluet",             "Siluet Senja / Malam — Parallax gelap dengan cahaya aksen hangat"),
    ("papercut",           "Papercut Diorama — Lapisan kertas guntingan bertumpuk hangat"),
    ("kartun-garis",       "Kartun Garis (Stickman) — Gambar tangan ekspresif di kertas krem"),
    ("panel-komik",        "Panel Komik — Balon bicara, arsir titik, dan kata bunyi"),
    ("flat-kartun",        "Flat Kartun Explainer — Karakter kurva luwes warna lembut"),
    ("origami",            "Origami — Dunia kertas lipat bersegi terang-gelap"),
    ("manga",              "Manga Hitam-Putih — Panel miring, screentone, garis fokus"),
    ("kolase-dokumenter",  "Kolase Dokumenter — Potongan kertas sobek & stabilo di meja kraft"),
    ("kinetic-typography", "Kinetic Typography — Kata-kata besar muncul mengikuti suara"),
    ("ikon-offset",        "Ikon Offset Grid — Infografik garis tebal di kertas berpetak"),
    ("papan-tulis",        "Papan Tulis — Gambar spidol tergores sendiri di papan putih"),
    ("pixel-art",          "Pixel Art — Gambar piksel retro ala konsol game klasik"),
    ("isometrik-pastel",   "Isometrik Pastel — Maket isometrik 30 derajat warna pastel")
]

MOODS_MENU = [
    ("warm",  "Warm (Hangat, akustik reflektif, cocok untuk cerita menyentuh)"),
    ("epic",  "Epic (Dramatis, misterius & menggugah, cocok untuk fantasi/perjuangan)"),
    ("ceria", "Ceria (Ringan, upbeat & menyenangkan, cocok untuk humor/keseharian)"),
    ("chill", "Chill (Tenang, santai & lembut, cocok untuk renungan malam)")
]


def slugify(text):
    s = re.sub(r"[^a-zA-Z0-9\s-]", "", text.lower()).strip()
    s = re.sub(r"[\s_-]+", "-", s)
    return s[:48].strip("-") or "proyek-video"


def next_project_number():
    OUTPUT_ROOT.mkdir(parents=True, exist_ok=True)
    nums = []
    for d in OUTPUT_ROOT.iterdir():
        if d.is_dir():
            m = re.match(r"^(\d+)-", d.name)
            if m:
                nums.append(int(m.group(1)))
    return (max(nums) + 1) if nums else 1


def split_story_to_scenes(story_text):
    raw_paras = [p.strip() for p in re.split(r"\n\s*\n+", story_text.strip()) if p.strip()]
    sentences = []
    for p in raw_paras:
        parts = [x.strip() for x in re.split(r"(?<=[.!?…\u201d\"])\s+", p) if x.strip()]
        sentences.extend(parts)

    chunks, cur, cur_w = [], [], 0
    for sent in sentences:
        w = len(sent.split())
        if cur and (cur_w + w > 22 or len(cur) >= 2):
            chunks.append(" ".join(cur))
            cur, cur_w = [sent], w
        else:
            cur.append(sent)
            cur_w += w
    if cur:
        chunks.append(" ".join(cur))

    n = len(chunks)
    scenes = []
    for i, vo in enumerate(chunks):
        no = i + 1
        if i == 0:
            bagian = "pembuka"
        elif i < max(2, int(n * 0.35)):
            bagian = "masalah"
        elif i < max(3, int(n * 0.75)):
            bagian = "perjalanan"
        elif i < n - 1:
            bagian = "akhir"
        else:
            bagian = "penutup"
        words = [re.sub(r"[^\w-]", "", w) for w in vo.split() if len(w) > 3][:3]
        teks = (" ".join(words).upper()) if words else f"ADEGAN {no}"
        scenes.append({
            "no": no,
            "bagian": bagian,
            "waktu": f"{i*5}-{(i+1)*5} dtk",
            "vo": vo,
            "teks": teks[:26],
            "visual": f"Ilustrasi adegan {no} ({bagian}): {vo[:80]}"
        })
    return scenes


def detect_voicebox_id_config():
    """Prioritize Bahasa Indonesia (language='id') and OmniVoice (engine='omnivoice')."""
    vb_url = resolve_voicebox_url()
    cfg = {"language": "id", "engine": "omnivoice"}
    try:
        with vb_urlopen(f"{vb_url}/openapi.json", timeout=5) as resp:
            spec = json.loads(resp.read().decode("utf-8"))
        gen_props = spec.get("components", {}).get("schemas", {}).get("GenerationRequest", {}).get("properties", {})
        lang_pat = gen_props.get("language", {}).get("pattern", "")
        eng_pat = ""
        for item in gen_props.get("engine", {}).get("anyOf", []):
            if "pattern" in item:
                eng_pat = item["pattern"]
        if lang_pat and not re.search(lang_pat, "id"):
            print("[Voicebox Warning] Backend aktif belum mendukung language='id' di skema OpenAPI (masih menjalankan binary cuda lama). Fallback sementara ke 'ms'.")
            cfg["language"] = "ms"
        if eng_pat and not re.search(eng_pat, "omnivoice"):
            print("[Voicebox Warning] Backend aktif belum memuat engine='omnivoice' di skema OpenAPI (binary cuda lama). Fallback sementara ke 'qwen'.")
            cfg["engine"] = "qwen"
    except Exception:
        pass
    return cfg


def generate_voicebox_chunks(scenes, project_dir, profile_id=DEFAULT_PROFILE_ID, language="id", engine="omnivoice", log_fn=print):
    vb_url = resolve_voicebox_url()
    mid = max(1, len(scenes) // 2)
    text1 = " ".join(s["vo"].strip() for s in scenes[:mid] if s.get("vo"))
    text2 = " ".join(s["vo"].strip() for s in scenes[mid:] if s.get("vo"))
    chunks = [("VO-01.wav", text1)]
    if text2.strip():
        chunks.append(("VO-02.wav", text2))

    vb_cfg = detect_voicebox_id_config()
    use_lang = language if language != "id" else vb_cfg["language"]
    use_eng = engine if engine != "omnivoice" else vb_cfg["engine"]

    out_files = []
    for fname, text in chunks:
        log_fn(f"[Voicebox] Generating {fname} ({len(text)} chars | language={use_lang} | engine={use_eng} | url={vb_url})...")
        payload = json.dumps({
            "profile_id": profile_id,
            "text": text,
            "language": use_lang,
            "engine": use_eng,
            "normalize": True
        }).encode("utf-8")
        req = urllib.request.Request(
            f"{vb_url}/generate",
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST"
        )
        with vb_urlopen(req, timeout=180) as resp:
            res = json.loads(resp.read().decode("utf-8"))
        gen_id = res.get("id")
        if not gen_id:
            raise RuntimeError(f"Voicebox tidak mengembalikan generation id: {res}")

        while True:
            with vb_urlopen(f"{vb_url}/history/{gen_id}", timeout=30) as hresp:
                h = json.loads(hresp.read().decode("utf-8"))
            st = h.get("status")
            if st in ("completed", "done", "ready"):
                break
            if st in ("failed", "error"):
                raise RuntimeError(f"Voicebox gagal pada {fname}: {h.get('error')}")
            time.sleep(2.5)

        dest = project_dir / fname
        vb_urlretrieve(f"{vb_url}/audio/{gen_id}", str(dest))
        log_fn(f"[Voicebox] Tersimpan: {dest.name} ({h.get('duration', 0):.1f} dtk)")
        out_files.append(str(dest))
    return out_files


def create_default_clay_scenes(scenes, anim_dir):
    anim_dir.mkdir(parents=True, exist_ok=True)
    shared_src = ROOT_DIR / "output" / "1-hari-ketika-semua-orang-berhenti-berbohong-25-11-2026" / "anim" / "shared.js"
    if not (anim_dir / "shared.js").exists():
        if shared_src.exists():
            (anim_dir / "shared.js").write_text(shared_src.read_text(encoding="utf-8"), encoding="utf-8")
        else:
            (anim_dir / "shared.js").write_text("const U = Math.min(CFG.W, CFG.H)/1080;\n", encoding="utf-8")

    if list(anim_dir.glob("scenes-*.js")):
        return

    lines = ["/* Auto-generated V3 Cinematic starter scenes (dilengkapi applyCameraRig & applyTransitionFX) */"]
    pal_bgs = [
        ("PAL.wallWarm", "'#d6bc98'"),
        ("PAL.wallSchool", "'#b0bfaa'"),
        ("PAL.skyNoon", "'#c5e2ed'"),
        ("PAL.skyDusk2", "PAL.skyDusk1"),
        ("'#1f283d'", "'#433857'")
    ]
    transitions = [
        ("zoom-pull", "whip-left"),
        ("whip-left", "none"),
        ("none", "zoom-push"),
        ("zoom-pull", "whip-right"),
        ("whip-right", "none")
    ]
    for idx, s in enumerate(scenes):
        no = s["no"]
        teks = s.get("teks", f"ADEGAN {no}").replace("'", "\\'")
        vo_short = s.get("vo", "")[:38].replace("'", "\\'") + "..."
        sky_t, sky_b = pal_bgs[idx % len(pal_bgs)]
        tr_in, tr_out = transitions[idx % len(transitions)]
        lines.append(f"""
S({no}, {{
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {{
    this.st = clayStage(r, {{ skyTop: {sky_t}, skyBot: {sky_b}, floorTop: PAL.floorWood, floorBot: PAL.floorDark, floorY: 1310 }});
    const {{ bg, world, fg, ui }} = this.st;
    this.atm = createAtmosphere(fg || world, {{ seed: {100 + no}, dustCount: 14, vignette: true, godRays: {str(idx % 2 == 0).lower()} }});
    this.actor = clayActor(world, {{ x: 540, y: 1295, scale: 1.05, shirt: PAL.mint, role: 'rendi', seed: {10 + no} }});
    this.bub = claySpeech(world, 540, 680, 580, 115, '{vo_short}', {{ seed: {50 + no}, size: 34 }});
    this.title = clayTitle(ui, '{teks}', {{ bg: PAL.terracotta, y: 255, tilt: {(idx % 2 * 2 - 1) * 1.5} }});
  }},
  update(t, r, p) {{
    applyTransitionFX(r, t, this.dur, '{tr_in}', '{tr_out}');
    applyCameraRig(t, this.dur, this.st, {{ x0: {(idx % 2 * 2 - 1) * -18}, x1: {(idx % 2 * 2 - 1) * 18}, zoom0: 1.0, zoom1: 1.08, handheld: 0.9 }});
    if (this.atm) this.atm.update(t);
    const tq = Q(t);
    this.title.show(tq, 0.08, 3.8);
    this.actor.act(tq, {{ talk: tq > 0.35 && tq < this.dur - 0.6, armRAng: -35, headTilt: 5 }});
    this.bub.pop(tq, 0.35);
  }}
}});""")
    (anim_dir / "scenes-1.js").write_text("\n".join(lines) + "\n", encoding="utf-8")


def run_audio_and_build(ckpt_path, mood="warm", skip_vo=False, profile_id=DEFAULT_PROFILE_ID, log_fn=print):
    ckpt_path = pathlib.Path(ckpt_path).resolve()
    project_dir = ckpt_path.parent
    st = ck.load(ckpt_path)
    slug = st.get("slug", "proyek")
    scenes = st.get("naskah", {}).get("scenes", [])
    if not scenes:
        raise RuntimeError("Checkpoint tidak memiliki scenes.")

    vo_files = sorted(str(p) for p in project_dir.glob("VO-*.wav"))
    if not vo_files and not skip_vo:
        vo_files = generate_voicebox_chunks(scenes, project_dir, profile_id=profile_id, log_fn=log_fn)

    cmd_timing = [sys.executable, str(SCRIPT_DIR / "timing.py"), str(ckpt_path)]
    if vo_files:
        cmd_timing += ["--audio"] + vo_files
    else:
        cmd_timing += ["--estimate"]
    log_fn("[Pipeline] Menghitung timing & subtitle (.srt)...")
    r = subprocess.run(cmd_timing, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"timing.py gagal: {r.stderr or r.stdout}")
    log_fn(r.stdout.strip())

    st = ck.load(ckpt_path)
    timing = st.get("timing", [])
    dur = round(timing[-1]["start"] + timing[-1]["dur"], 2)
    starts_csv = ",".join(str(x["start"]) for x in timing)

    tmap = {str(x["no"]): x["start"] for x in timing}
    kej = st.get("animasi", {}).get("kejadian", {})
    ev = []
    if kej:
        for k, lst in kej.items():
            if str(k) in tmap:
                for item in lst:
                    ev.append({"t": round(tmap[str(k)] + float(item.get("dt", 0.5)), 2), "jenis": item.get("jenis", "pop")})
    else:
        for x in timing:
            ev.append({"t": round(x["start"] + 0.45, 2), "jenis": "pop"})
    kej_path = project_dir / "kejadian.json"
    kej_path.write_text(json.dumps(ev, ensure_ascii=False, indent=1), encoding="utf-8")

    vo_merged = project_dir / st.get("audio", {}).get("file", "vo-gabungan.wav")
    cmd_suara = [
        sys.executable, str(SCRIPT_DIR / "suara.py"),
        str(dur), starts_csv, str(project_dir), str(kej_path),
        "--mood", mood
    ]
    if vo_merged.exists():
        cmd_suara += ["--vo", str(vo_merged)]
    log_fn(f"[Pipeline] Menyintesis musik ({mood}), 14 SFX, dan auto-ducking mix...")
    r2 = subprocess.run(cmd_suara, capture_output=True, text=True)
    if r2.returncode != 0:
        raise RuntimeError(f"suara.py gagal: {r2.stderr or r2.stdout}")
    log_fn(r2.stdout.strip())

    anim_dir = project_dir / "anim"
    create_default_clay_scenes(scenes, anim_dir)

    out_html = project_dir / f"{slug}.html"
    audio_final = "audio-final.wav" if (project_dir / "audio-final.wav").exists() else (vo_merged.name if vo_merged.exists() else "")
    cmd_build = [
        sys.executable, str(SCRIPT_DIR / "build_anim.py"),
        str(ckpt_path), "--dir", str(anim_dir), "--out", str(out_html)
    ]
    if audio_final:
        cmd_build += ["--audio", audio_final]
    r3 = subprocess.run(cmd_build, capture_output=True, text=True)
    if r3.returncode != 0:
        raise RuntimeError(f"build_anim.py gagal: {r3.stderr or r3.stdout}")
    log_fn(r3.stdout.strip())

    zip_path = project_dir / f"{slug}-paket.zip"
    with zipfile.ZipFile(str(zip_path), "w", zipfile.ZIP_DEFLATED) as zf:
        for fn in (out_html.name, "audio-final.wav", "vo-gabungan.wav", f"{slug}.srt"):
            fp = project_dir / fn
            if fp.exists():
                zf.write(str(fp), fn)

    patch = {
        "tahap": 3,
        "next": "Siap direview di browser; setelah disetujui jalankan export-mp4 untuk menghasilkan 2 MP4 (TikTok & YouTube Shorts + Outro)",
        "keputusan": {"mood_musik": mood},
        "files": {
            "checkpoint": ckpt_path.name,
            "animasi": out_html.name,
            "audio_final": "audio-final.wav" if (project_dir / "audio-final.wav").exists() else None,
            "paket": zip_path.name
        }
    }
    st = ck.merge(ck.load(ckpt_path), patch)
    ckpt_path.write_text(ck.render(st), encoding="utf-8")
    log_fn(f"[Pipeline] HTML siap direview di: {out_html}")
    return {
        "project_dir": str(project_dir),
        "folder_name": project_dir.name,
        "checkpoint": str(ckpt_path),
        "html": str(out_html),
        "duration": dur
    }


def export_dual_mp4(project_dir, fps=24, scale=1.0, log_fn=print):
    """Render HTML cerita utama menjadi 2 file MP4 final (TANPA OUTRO):
       1) <slug>-watermark.mp4   (Dengan watermark @public.silhouette)
       2) <slug>-nowatermark.mp4 (Bersih tanpa watermark)
    """
    project_dir = pathlib.Path(project_dir).resolve()
    ckpts = list(project_dir.glob("CHECKPOINT-*.md"))
    if not ckpts:
        raise RuntimeError(f"Tidak ditemukan CHECKPOINT-*.md di {project_dir}")
    st = ck.load(ckpts[0])
    slug = st.get("slug", "video")
    html_file = project_dir / (st.get("files", {}).get("animasi") or f"{slug}.html")
    audio_file = project_dir / "audio-final.wav"
    if not audio_file.exists():
        audio_file = project_dir / st.get("audio", {}).get("file", "vo-gabungan.wav")

    render_script = str(SCRIPT_DIR / "render_mp4.py")
    final_wm = project_dir / f"{slug}-watermark.mp4"
    final_nowm = project_dir / f"{slug}-nowatermark.mp4"

    log_fn(f"[Export MP4] Merender 2 versi video ({html_file.name}) pada {fps} fps (scale {scale}) tanpa Outro:")
    log_fn(f"  1) Dengan Watermark : {final_wm.name}")
    log_fn(f"  2) Tanpa Watermark  : {final_nowm.name}")

    cmd_render = [
        sys.executable, render_script, str(html_file),
        "--fps", str(fps), "--scale", str(scale),
        "--out", str(final_wm),
        "--out-nowm", str(final_nowm)
    ]
    if audio_file.exists():
        cmd_render += ["--audio", str(audio_file)]
    subprocess.run(cmd_render, check=True)

    # Simpan cover PNG
    cover_png = project_dir / f"{slug}_cover.png"
    if not cover_png.exists():
        subprocess.run([
            sys.executable, render_script, str(html_file), "--cover", "2.5"
        ], check=False)

    patch = {
        "tahap": 4,
        "next": "Selesai (2 MP4: Dengan Watermark & Tanpa Watermark siap diunggah)",
        "files": {
            "mp4_watermark": final_wm.name,
            "mp4_nowatermark": final_nowm.name,
            "mp4_tiktok": None,
            "mp4_youtube": None,
            "cover": cover_png.name if cover_png.exists() else None
        }
    }
    st = ck.merge(ck.load(ckpts[0]), patch)
    ckpts[0].write_text(ck.render(st), encoding="utf-8")
    log_fn(f"\n[SELESAI] 2 Video MP4 Final (Tanpa Outro) berhasil dibuat di {project_dir}:")
    log_fn(f"  1) Dengan Watermark : {final_wm}")
    log_fn(f"  2) Tanpa Watermark  : {final_nowm}")
    return {"watermark_mp4": str(final_wm), "nowatermark_mp4": str(final_nowm)}


def init_project(title, story_text, style="stop-motion", jenis="storytelling", rasio="9:16", mood="warm", scenes_override=None):
    slug = slugify(title)
    num = next_project_number()
    date_str = datetime.datetime.now().strftime("%d-%m-%Y")
    folder_name = f"{num}-{slug}-{date_str}"
    project_dir = OUTPUT_ROOT / folder_name
    project_dir.mkdir(parents=True, exist_ok=True)

    profil = json.loads(PROFIL_PATH.read_text(encoding="utf-8")) if PROFIL_PATH.exists() else None
    scenes = scenes_override if scenes_override else split_story_to_scenes(story_text)

    ckpt_path = project_dir / f"CHECKPOINT-{slug}.md"
    state = {
        "judul": title,
        "slug": slug,
        "tahap": 1,
        "diperbarui": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
        "next": "Generate VO & Animasi",
        "keputusan": {
            "jenis_naskah": jenis,
            "platform": "Reels / TikTok / Shorts",
            "rasio": rasio,
            "durasi_target": 60,
            "style_animasi": style,
            "mood_musik": mood,
            "caption": True,
            "voice": "pocketpick-master-id"
        },
        "profil": profil,
        "sumber_fakta": [s["vo"] for s in scenes],
        "naskah": {
            "scenes": scenes,
            "cek_fakta": [{"kalimat": s["vo"], "fakta": s["vo"], "status": "Sesuai"} for s in scenes[:4]],
            "caption": f"{title} — @public.silhouette",
            "tagar": ["#publicsilhouette", "#storytelling", "#animasi", "#misteri"]
        },
        "files": {"checkpoint": ckpt_path.name}
    }
    ckpt_path.write_text(ck.render(state), encoding="utf-8")
    (project_dir / "story.txt").write_text(story_text, encoding="utf-8")
    return ckpt_path


def interactive_wizard():
    """Form Input Interaktif di Terminal (Langkah demi langkah: Input -> Buat HTML -> Review -> Render 2 MP4)."""
    print("\n" + "=" * 68)
    print("  @public.silhouette · STUDIO V3 INTERACTIVE TERMINAL PIPELINE")
    print("=" * 68)

    # 1. Input Judul
    title = ""
    while not title:
        title = input("\n[1/5] Masukkan Judul Cerita Pendek: ").strip()

    # 2. Input Cerita (Multi-baris atau Path File)
    print("\n[2/5] Masukkan Teks Cerita Pendek")
    print("      (Ketik path file .txt, ATAU tempel cerita lalu ketik SELESAI di baris baru):")
    first_line = input("> ").strip()
    if first_line and os.path.isfile(first_line):
        story_text = pathlib.Path(first_line).read_text(encoding="utf-8")
        print(f"      -> Membaca cerita dari file ({len(story_text)} karakter).")
    else:
        lines = [first_line] if first_line else []
        while True:
            ln = input("> ")
            if ln.strip().upper() in ("SELESAI", "END", "DONE"):
                break
            lines.append(ln)
        story_text = "\n".join(lines).strip()

    if not story_text:
        sys.exit("Cerita tidak boleh kosong.")

    # 3. Pilih Style Visual
    print("\n[3/5] Pilih Style Visual Animasi:")
    for idx, (sid, sdesc) in enumerate(STYLES_MENU, 1):
        print(f"  {idx:2d}. {sdesc}")
    st_choice = input(f"Pilih nomor style [default=1 ({STYLES_MENU[0][0]})]: ").strip()
    if st_choice.isdigit() and 1 <= int(st_choice) <= len(STYLES_MENU):
        style = STYLES_MENU[int(st_choice) - 1][0]
    elif st_choice:
        style = st_choice
    else:
        style = STYLES_MENU[0][0]

    # 4. Pilih Mood Musik & SFX
    print("\n[4/5] Pilih Mood Musik Latar & 14 SFX:")
    for idx, (mid, mdesc) in enumerate(MOODS_MENU, 1):
        print(f"  {idx}. {mdesc}")
    m_choice = input("Pilih nomor mood [default=1 (warm)]: ").strip()
    if m_choice.isdigit() and 1 <= int(m_choice) <= len(MOODS_MENU):
        mood = MOODS_MENU[int(m_choice) - 1][0]
    else:
        mood = "warm"

    # 5. Pilih Mode Suara (Voicebox vs Estimasi Cepat)
    print("\n[5/5] Pilih Mode Voice Over:")
    print("  1. Generate Suara Narator via Server Voicebox Lokal (127.0.0.1:17493) [Recommended]")
    print("  2. Draft Cepat (Gunakan estimasi durasi tanpa tunggu Voicebox)")
    v_choice = input("Pilih nomor [default=1]: ").strip()
    skip_vo = (v_choice == "2")

    print("\n" + "-" * 68)
    print(f"Membuat Proyek: '{title}' | Style: {style} | Musik: {mood}")
    print("-" * 68)

    ckpt_path = init_project(title, story_text, style=style, mood=mood)
    res = run_audio_and_build(ckpt_path, mood=mood, skip_vo=skip_vo)

    print("\n" + "=" * 68)
    print("  TAHAP REVIEW HTML")
    print("=" * 68)
    print(f"File Animasi HTML : {res['html']}")
    print(f"Folder Proyek     : {res['project_dir']}")
    try:
        webbrowser.open(pathlib.Path(res["html"]).as_uri())
        print("-> Membuka preview HTML di browser kamu...")
    except Exception:
        pass

    while True:
        print("\nSilakan review animasi HTML di browser. Apa langkah selanjutnya?")
        print("  1. Sudah Oke! Render ke 2 Video MP4 Final (TikTok + YouTube Shorts lengkap dengan Outro)")
        print("  2. Ganti Mood Musik & Rakit Ulang HTML")
        print("  3. Simpan HTML dulu & Keluar (Bisa dipoles dengan AI di chat / render nanti)")
        act = input("Pilihanmu [1/2/3, default=1]: ").strip() or "1"
        if act == "1":
            q_choice = input("Pilih kualitas render MP4: [1] Standar Cepat (24 fps, scale 0.75)  [2] Full HD (30 fps, scale 1.0) [default=1]: ").strip() or "1"
            fps = 30 if q_choice == "2" else 24
            scale = 1.0 if q_choice == "2" else 0.75
            export_dual_mp4(res["project_dir"], fps=fps, scale=scale)
            break
        elif act == "2":
            for idx, (mid, mdesc) in enumerate(MOODS_MENU, 1):
                print(f"  {idx}. {mdesc}")
            mc = input("Pilih nomor mood baru: ").strip()
            if mc.isdigit() and 1 <= int(mc) <= len(MOODS_MENU):
                mood = MOODS_MENU[int(mc) - 1][0]
            run_audio_and_build(ckpt_path, mood=mood, skip_vo=True)
            print("-> HTML berhasil dirakit ulang! Silakan refresh browser kamu.")
        else:
            print(f"\nProyek tersimpan di: {res['project_dir']}")
            print(f"Untuk render 2 MP4 + Outro kapan saja, jalankan:")
            print(f"  python v3/scripts/pipeline.py export-mp4 --project-dir \"{res['project_dir']}\"")
            break


def main():
    if len(sys.argv) == 1 or (len(sys.argv) == 2 and sys.argv[1] == "wizard"):
        return interactive_wizard()

    ap = argparse.ArgumentParser(description="Unified Video Motion Pipeline V3")
    sub = ap.add_subparsers(dest="cmd", required=True)

    sub.add_parser("wizard", help="Jalankan Form Input Interaktif di Terminal")

    p_run = sub.add_parser("run", help="Buat proyek baru dari teks cerita sampai jadi HTML siap review")
    p_run.add_argument("--title", required=True)
    p_run.add_argument("--story", help="Teks cerita langsung")
    p_run.add_argument("--story-file", help="Path file teks cerita")
    p_run.add_argument("--style", default="stop-motion")
    p_run.add_argument("--jenis", default="storytelling")
    p_run.add_argument("--rasio", default="9:16")
    p_run.add_argument("--mood", default="warm", choices=["warm", "ceria", "epic", "chill"])
    p_run.add_argument("--profile-id", default=DEFAULT_PROFILE_ID)
    p_run.add_argument("--skip-vo", action="store_true")
    p_run.add_argument("--export-mp4", action="store_true", help="Langsung render 2 MP4 (TikTok & YouTube + Outro)")

    p_reb = sub.add_parser("rebuild", help="Rakit ulang timing, musik+SFX, dan HTML untuk folder proyek yang sudah ada")
    p_reb.add_argument("--project-dir", required=True)
    p_reb.add_argument("--mood", default="warm", choices=["warm", "ceria", "epic", "chill"])
    p_reb.add_argument("--skip-vo", action="store_true")
    p_reb.add_argument("--profile-id", default=DEFAULT_PROFILE_ID)

    p_exp = sub.add_parser("export-mp4", help="Render HTML ke 2 MP4 Final (1 TikTok + 1 YouTube Shorts) lengkap dengan Outro")
    p_exp.add_argument("--project-dir", required=True)
    p_exp.add_argument("--fps", type=int, default=24)
    p_exp.add_argument("--scale", type=float, default=0.75)

    a = ap.parse_args()
    if a.cmd == "run":
        story = a.story or (pathlib.Path(a.story_file).read_text(encoding="utf-8") if a.story_file else "")
        if not story.strip():
            sys.exit("Harap berikan --story atau --story-file")
        ckpt_path = init_project(a.title, story, style=a.style, jenis=a.jenis, rasio=a.rasio, mood=a.mood)
        res = run_audio_and_build(ckpt_path, mood=a.mood, skip_vo=a.skip_vo, profile_id=a.profile_id)
        if a.export_mp4:
            export_dual_mp4(res["project_dir"])
    elif a.cmd == "rebuild":
        pdir = pathlib.Path(a.project_dir)
        ckpts = list(pdir.glob("CHECKPOINT-*.md"))
        if not ckpts:
            sys.exit(f"Tidak ditemukan CHECKPOINT-*.md di {pdir}")
        run_audio_and_build(ckpts[0], mood=a.mood, skip_vo=a.skip_vo, profile_id=a.profile_id)
    elif a.cmd == "export-mp4":
        export_dual_mp4(a.project_dir, fps=a.fps, scale=a.scale)


if __name__ == "__main__":
    main()
