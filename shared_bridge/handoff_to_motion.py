#!/usr/bin/env python3
"""Jembatan Otomatis Agent 1 (script_writer) -> Agent 2 (video_motion).

Membaca `shared_bridge/handoff_script.json` yang dihasilkan oleh Agent 1 (Scriptwriter),
lalu menginisialisasi folder proyek baru dan `CHECKPOINT-<slug>.md` di dalam
`output/video_motion/<no>-<slug>-<DD-MM-YYYY>/` agar siap diproduksi oleh Agent 2 (Video Motion).

Cara pakai:
  python shared_bridge/handoff_to_motion.py
  python shared_bridge/handoff_to_motion.py --run-pipeline [--skip-vo]
"""
import argparse
import datetime
import json
import pathlib
import sys

BRIDGE_DIR = pathlib.Path(__file__).resolve().parent
WORKSPACE_ROOT = BRIDGE_DIR.parent
HANDOFF_JSON = BRIDGE_DIR / "handoff_script.json"
VIDEO_MOTION_DIR = WORKSPACE_ROOT / "video_motion"
SCRIPTS_DIR = VIDEO_MOTION_DIR / "skills" / "scripts"
OUTPUT_RENDERS_DIR = WORKSPACE_ROOT / "output" / "video_motion"
PROFIL_PATH = VIDEO_MOTION_DIR / "profil-lembaga.json"

sys.path.insert(0, str(SCRIPTS_DIR))
import checkpoint as ck
import pipeline as pipe


def convert_handoff_to_checkpoint(handoff_path=HANDOFF_JSON, force_new=False):
    handoff_path = pathlib.Path(handoff_path).resolve()
    if not handoff_path.exists():
        raise FileNotFoundError(f"File handoff tidak ditemukan: {handoff_path}")

    raw = handoff_path.read_text(encoding="utf-8").strip()
    if not raw:
        raise ValueError(f"File handoff masih kosong: {handoff_path}")

    data = json.loads(raw)
    title = data.get("judul") or "Proyek Blind Item"
    slug = data.get("slug") or pipe.slugify(title)
    kep = data.get("keputusan", {})
    scenes = data.get("scenes", [])
    if not scenes:
        raise ValueError("handoff_script.json tidak memiliki array 'scenes'.")

    # Pastikan tiap adegan memiliki format yang kompatibel dengan checkpoint.py & timing.py
    norm_scenes = []
    for idx, s in enumerate(scenes, 1):
        no = int(s.get("no", idx))
        norm_scenes.append({
            "no": no,
            "bagian": s.get("bagian", f"bagian-{no}"),
            "waktu": s.get("waktu") or s.get("waktu_target") or f"{(no-1)*5}-{no*5} dtk",
            "vo": s.get("vo", "").strip(),
            "teks": s.get("teks", f"ADEGAN {no}").strip(),
            "visual": s.get("visual", "-").strip()
        })

    OUTPUT_RENDERS_DIR.mkdir(parents=True, exist_ok=True)

    # Cek apakah sudah ada folder dengan slug yang sama (kecuali force_new)
    existing_dir = None
    if not force_new:
        for d in sorted(OUTPUT_RENDERS_DIR.iterdir(), reverse=True):
            if d.is_dir() and f"-{slug}-" in d.name:
                existing_dir = d
                break

    if existing_dir:
        project_dir = existing_dir
    else:
        num = pipe.next_project_number()
        date_str = datetime.datetime.now().strftime("%d-%m-%Y")
        project_dir = OUTPUT_RENDERS_DIR / f"{num}-{slug}-{date_str}"
        project_dir.mkdir(parents=True, exist_ok=True)

    profil = json.loads(PROFIL_PATH.read_text(encoding="utf-8")) if PROFIL_PATH.exists() else None
    ckpt_path = project_dir / f"CHECKPOINT-{slug}.md"

    existing_state = ck.load(ckpt_path) if ckpt_path.exists() else {}
    state = {
        "judul": title,
        "slug": slug,
        "tahap": max(1, existing_state.get("tahap", 1)),
        "diperbarui": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
        "next": "Tahap 2 & 3: Generate Voicebox VO, Musik + 14 SFX, dan Tulis Animasi Sinematik (scenes-*.js)",
        "keputusan": {
            "jenis_naskah": kep.get("jenis_naskah", "storytelling"),
            "teknik_storytelling": kep.get("teknik_storytelling", kep.get("jenis_naskah", "blind-item")),
            "platform": kep.get("platform", "TikTok / YouTube Shorts / Instagram Reels"),
            "rasio": kep.get("rasio", "9:16"),
            "durasi_target": kep.get("durasi_target", "55-65 dtk"),
            "style_animasi": kep.get("style_animasi", "kolase-dokumenter"),
            "mood_musik": kep.get("mood_musik", "chill"),
            "caption": kep.get("caption", True),
            "voice": kep.get("voice", "pocketpick-master-id")
        },
        "profil": profil,
        "sumber_fakta": data.get("sumber_fakta", []),
        "naskah": {
            "fakta": data.get("sumber_fakta", []),
            "scenes": norm_scenes,
            "cek_fakta": data.get("cek_fakta", []),
            "caption": data.get("caption_postingan", f"{title} — @public.silhouette"),
            "tagar": data.get("tagar", ["#publicsilhouette", "#blinditem"])
        },
        "files": {
            "checkpoint": ckpt_path.name,
            "handoff_source": str(handoff_path)
        }
    }

    state = ck.merge(existing_state, state)
    ckpt_path.write_text(ck.render(state), encoding="utf-8")

    # Simpan juga story.txt gabungan VO di folder proyek
    full_vo = "\n\n".join(s["vo"] for s in norm_scenes if s["vo"])
    (project_dir / "story.txt").write_text(full_vo + "\n", encoding="utf-8")

    # Update status di handoff_script.json
    data["status"] = "transferred_to_video_motion"
    data["last_transferred_at"] = datetime.datetime.now().isoformat(timespec="seconds")
    data["target_project_dir"] = str(project_dir)
    data["target_checkpoint"] = str(ckpt_path)
    handoff_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    return ckpt_path, project_dir, state


def main():
    ap = argparse.ArgumentParser(description="Handoff Bridge: script_writer -> video_motion")
    ap.add_argument("--handoff", default=str(HANDOFF_JSON), help="Path ke handoff_script.json")
    ap.add_argument("--force-new", action="store_true", help="Selalu buat folder nomor urut baru di output_renders/")
    ap.add_argument("--run-pipeline", action="store_true", help="Langsung jalankan audio timing, musik+SFX, dan starter HTML")
    ap.add_argument("--skip-vo", action="store_true", help="Lewati Voicebox TTS (gunakan estimasi timing cepat)")
    args = ap.parse_args()

    ckpt_path, project_dir, state = convert_handoff_to_checkpoint(args.handoff, force_new=args.force_new)
    print(f"[Bridge OK] Naskah '{state['judul']}' ({len(state['naskah']['scenes'])} adegan) berhasil ditransfer ke Agent 2!")
    print(f"  -> Folder Proyek : {project_dir}")
    print(f"  -> Checkpoint    : {ckpt_path}")

    if args.run_pipeline:
        mood = state.get("keputusan", {}).get("mood_musik", "chill")
        res = pipe.run_audio_and_build(ckpt_path, mood=mood, skip_vo=args.skip_vo)
        print(f"[Pipeline OK] Preview HTML siap di: {res['html']}")


if __name__ == "__main__":
    main()
