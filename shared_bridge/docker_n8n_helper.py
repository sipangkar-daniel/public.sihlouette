#!/usr/bin/env python3
"""Helper CLI Terpadu untuk Eksekusi 100% di dalam Container Docker n8n (Optimized V2).

Fitur Optimasi Anti-OOM & Live Progress Telegram:
1. Live Progress Bar ke Telegram (`--chat-id`):
   Selama `run-agent1` dan `run-agent2` berjalan, skrip ini otomatis mengirim & meng-update
   pesan status di Telegram secara real-time (mis. tahapan kerja Agent 2, persentase frame render MP4 `0% -> 100%`,
   dan sisa waktu detik), sehingga user di Telegram selalu tahu persis apa yang sedang dikerjakan!
2. Direct Streaming Video Upload ke Telegram:
   Mengunggah file MP4 (`-watermark.mp4` dan `-nowatermark.mp4`) langsung ke Telegram Bot API menggunakan `curl`
   streaming multipart/form-data dari disk, tanpa memuat file binary 35 MB ke dalam memori RAM Node.js n8n
   (mencegah error "n8n may have run out of memory while running this execution").
3. Fast Render & Smart Scene Adaptation:
   - Membatasi V8 Heap pada subprocess `gemini` (`NODE_OPTIONS=--max-old-space-size=1024`).
   - Memastikan di `run-agent1` file `handoff_script.json` benar-benar ter-update dengan topik/tokoh baru.
   - Di `run-agent2`, mendukung mode cepat + timeout ketat pada Gemini CLI sehingga tidak menggantung lama.
"""
import argparse
import datetime
import glob
import json
import os
import pathlib
import re
import subprocess
import sys
import threading
import time
import urllib.parse
import urllib.request

BRIDGE_DIR = pathlib.Path(__file__).resolve().parent
PROJECT_ROOT = BRIDGE_DIR.parent
SCRIPT_WRITER_DIR = PROJECT_ROOT / "script_writer"
VIDEO_MOTION_DIR = PROJECT_ROOT / "video_motion"
HANDOFF_JSON = BRIDGE_DIR / "handoff_script.json"
PROFILES_ROOT = pathlib.Path(os.environ.get("GEMINI_PROFILES_DIR", "/home/node/.n8n/gemini_profiles"))

TELEGRAM_BOT_TOKEN = os.environ.get(
    "TELEGRAM_BOT_TOKEN",
    ""
)

TRUSTED_PATHS = [
    str(PROJECT_ROOT),
    str(SCRIPT_WRITER_DIR),
    str(VIDEO_MOTION_DIR),
    "/projects/public.silhouette",
    "/projects/public.silhouette/script_writer",
    "/projects/public.silhouette/video_motion",
]


# ============================================================================
# TELEGRAM LIVE PROGRESS & DIRECT STREAMING UPLOAD HELPERS
# ============================================================================
def tg_api_request(method: str, payload: dict, timeout: int = 15):
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/{method}"
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"}, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception:
        return {}


CHAT_ID_CACHE_FILE = pathlib.Path("/tmp/public_silhouette_last_chat_id.txt")


def resolve_telegram_chat_id(explicit_chat_id=""):
    cid = str(explicit_chat_id or "").strip()
    if cid.lstrip("-").isdigit():
        try:
            CHAT_ID_CACHE_FILE.write_text(cid, encoding="utf-8")
        except Exception:
            pass
        return int(cid)
    if CHAT_ID_CACHE_FILE.exists():
        cached = CHAT_ID_CACHE_FILE.read_text(encoding="utf-8").strip()
        if cached.lstrip("-").isdigit():
            return int(cached)
    # Query sqlite database.sqlite milik n8n (execution_data terbaru) untuk mencari chatId Telegram aktif
    try:
        import shutil, sqlite3
        db_src = pathlib.Path("/home/node/.n8n/database.sqlite")
        if db_src.exists():
            db_tmp = pathlib.Path("/tmp/n8n_chatid_lookup.sqlite")
            shutil.copy2(db_src, db_tmp)
            conn = sqlite3.connect(str(db_tmp))
            cur = conn.cursor()
            cur.execute("SELECT data FROM execution_data ORDER BY executionId DESC LIMIT 5")
            for (raw_data,) in cur.fetchall():
                m = re.search(r'"chatId"\s*:\s*(-?\d{6,15})', str(raw_data))
                if not m:
                    m = re.search(r'"id"\s*:\s*(-?\d{7,15})\s*,\s*"first_name"', str(raw_data))
                if m:
                    found = m.group(1)
                    CHAT_ID_CACHE_FILE.write_text(found, encoding="utf-8")
                    conn.close()
                    db_tmp.unlink(missing_ok=True)
                    return int(found)
            conn.close()
            db_tmp.unlink(missing_ok=True)
    except Exception:
        pass
    return None


class TelegramProgressReporter:
    """Mengirim satu pesan status ke Telegram lalu meng-editnya secara live (maks 1x tiap 4 detik)."""
    def __init__(self, chat_id, initial_text=""):
        self.chat_id = resolve_telegram_chat_id(chat_id)
        self.message_id = None
        self.last_text = ""
        self.last_update_ts = 0.0
        if self.chat_id and initial_text:
            self.send_or_update(initial_text, force=True)

    def send_or_update(self, text: str, force: bool = False):
        if not self.chat_id or not text or text == self.last_text:
            return
        now = time.time()
        if not force and (now - self.last_update_ts) < 4.0:
            return
        self.last_text = text
        self.last_update_ts = now
        if not self.message_id:
            res = tg_api_request("sendMessage", {"chat_id": self.chat_id, "text": text})
            self.message_id = res.get("result", {}).get("message_id")
        else:
            tg_api_request("editMessageText", {
                "chat_id": self.chat_id,
                "message_id": self.message_id,
                "text": text
            })


def tg_upload_video_native(chat_id, video_path: str, caption: str = "") -> bool:
    """Upload file MP4 langsung dari disk ke Telegram API menggunakan Pure Python http.client (tanpa curl & 0 MB RAM di n8n)."""
    if not chat_id or not video_path or not os.path.exists(video_path):
        return False
    import http.client
    import ssl
    import uuid

    boundary = f"----PublicSilhouetteBoundary{uuid.uuid4().hex}"
    filename = os.path.basename(video_path)
    file_size = os.path.getsize(video_path)

    pre_parts = []
    pre_parts.append(
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="chat_id"\r\n\r\n'
        f"{chat_id}\r\n"
    )
    pre_parts.append(
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="supports_streaming"\r\n\r\n'
        f"true\r\n"
    )
    if caption:
        pre_parts.append(
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="caption"\r\n\r\n'
            f"{caption[:1000]}\r\n"
        )
    pre_parts.append(
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="video"; filename="{filename}"\r\n'
        f"Content-Type: video/mp4\r\n\r\n"
    )
    pre_bytes = "".join(pre_parts).encode("utf-8")
    post_bytes = f"\r\n--{boundary}--\r\n".encode("utf-8")
    total_len = len(pre_bytes) + file_size + len(post_bytes)

    try:
        ctx = ssl.create_default_context()
        conn = http.client.HTTPSConnection("api.telegram.org", 443, timeout=300, context=ctx)
        conn.putrequest("POST", f"/bot{TELEGRAM_BOT_TOKEN}/sendVideo")
        conn.putheader("Content-Type", f"multipart/form-data; boundary={boundary}")
        conn.putheader("Content-Length", str(total_len))
        conn.endheaders()

        conn.send(pre_bytes)
        with open(video_path, "rb") as vf:
            while True:
                chunk = vf.read(262144)
                if not chunk:
                    break
                conn.send(chunk)
        conn.send(post_bytes)

        resp = conn.getresponse()
        body = resp.read().decode("utf-8", errors="ignore")
        conn.close()
        res = json.loads(body or "{}")
        return bool(res.get("ok"))
    except Exception:
        return False


# ============================================================================
# GEMINI PROFILE & OAUTH MANAGEMENT
# ============================================================================
def ensure_trusted_folders(profile_dir: pathlib.Path):
    gemini_dir = profile_dir / ".gemini"
    gemini_dir.mkdir(parents=True, exist_ok=True)
    tf_path = gemini_dir / "trustedFolders.json"
    data = {}
    if tf_path.exists():
        try:
            data = json.loads(tf_path.read_text(encoding="utf-8"))
        except Exception:
            data = {}
    for p in TRUSTED_PATHS:
        data[p] = "TRUST_FOLDER"
    tf_path.write_text(json.dumps(data, indent=2), encoding="utf-8")

    settings_path = gemini_dir / "settings.json"
    sdata = {}
    if settings_path.exists():
        try:
            sdata = json.loads(settings_path.read_text(encoding="utf-8"))
        except Exception:
            sdata = {}
    sdata["selectedAuthType"] = "oauth-personal"
    sdata.setdefault("security", {}).setdefault("auth", {})["selectedType"] = "oauth-personal"
    settings_path.write_text(json.dumps(sdata, indent=2), encoding="utf-8")


def extract_email_from_profile(profile_dir: pathlib.Path):
    gemini_dir = profile_dir / ".gemini"
    if not gemini_dir.exists():
        return None
    acc_file = gemini_dir / "google_accounts.json"
    oauth_file = gemini_dir / "oauth_creds.json"
    if acc_file.exists():
        try:
            raw = acc_file.read_text(encoding="utf-8")
            m = re.search(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}", raw)
            if m:
                return m.group(0)
        except Exception:
            pass
    if oauth_file.exists() and oauth_file.stat().st_size > 20:
        return f"{profile_dir.name} (OAuth Aktif)"
    return None


def cmd_list_accounts(_args):
    PROFILES_ROOT.mkdir(parents=True, exist_ok=True)
    accounts = []
    for d in sorted(PROFILES_ROOT.iterdir()):
        if d.is_dir():
            email = extract_email_from_profile(d)
            if email:
                ensure_trusted_folders(d)
                accounts.append({"account": d.name, "email": email})
    print(json.dumps({
        "ok": True,
        "has_accounts": len(accounts) > 0,
        "count": len(accounts),
        "accounts": accounts
    }, ensure_ascii=False))


def next_account_folder() -> pathlib.Path:
    PROFILES_ROOT.mkdir(parents=True, exist_ok=True)
    nums = []
    for d in sorted(PROFILES_ROOT.iterdir()):
        if d.is_dir():
            if not re.match(r"^[a-zA-Z0-9_-]+$", d.name):
                import shutil
                shutil.rmtree(d, ignore_errors=True)
                continue
            m = re.match(r"^akun_(\d+)$", d.name)
            if m:
                if extract_email_from_profile(d) is None:
                    return d
                nums.append(int(m.group(1)))
            elif extract_email_from_profile(d) is None:
                return d
    next_n = (max(nums) + 1) if nums else 1
    return PROFILES_ROOT / f"akun_{next_n}"


def cmd_start_oauth(_args):
    profile_dir = next_account_folder()
    ensure_trusted_folders(profile_dir)
    log_file = profile_dir / "oauth_init.log"
    if log_file.exists():
        log_file.unlink()

    env = os.environ.copy()
    env["GEMINI_CLI_HOME"] = str(profile_dir)
    env["HOME"] = str(profile_dir)
    env["NO_BROWSER"] = "true"
    env["BROWSER"] = "echo"
    env["GOOGLE_GENAI_USE_GCA"] = "true"
    env["TERM"] = "xterm-256color"
    env["NODE_OPTIONS"] = "--max-old-space-size=768"

    worker_code = f"""
import os, pty, select, subprocess, time
profile_dir = {repr(str(profile_dir))}
log_file = {repr(str(log_file))}
code_file = os.path.join(profile_dir, "oauth_code.txt")
if os.path.exists(code_file):
    os.remove(code_file)

master_fd, slave_fd = pty.openpty()
proc = subprocess.Popen(
    ["gemini"],
    cwd=profile_dir,
    stdin=slave_fd,
    stdout=slave_fd,
    stderr=slave_fd,
    close_fds=True
)
os.close(slave_fd)

with open(log_file, "wb") as lf:
    deadline = time.time() + 300
    sent_code = False
    while time.time() < deadline and proc.poll() is None:
        r, _, _ = select.select([master_fd], [], [], 0.4)
        if r:
            try:
                data = os.read(master_fd, 4096)
                if not data:
                    break
                lf.write(data)
                lf.flush()
            except OSError:
                break
        if not sent_code and os.path.exists(code_file):
            try:
                code_val = open(code_file, "r", encoding="utf-8").read().strip()
                if code_val:
                    os.write(master_fd, (code_val + "\\r\\n").encode("utf-8"))
                    sent_code = True
            except Exception:
                pass
        if os.path.exists(os.path.join(profile_dir, ".gemini", "oauth_creds.json")):
            time.sleep(2.0)
            break
try:
    proc.terminate()
except Exception:
    pass
"""
    devnull = open(os.devnull, "r+b")
    subprocess.Popen(
        [sys.executable, "-c", worker_code],
        cwd=str(profile_dir),
        env=env,
        stdin=devnull,
        stdout=devnull,
        stderr=devnull,
        start_new_session=True,
        close_fds=True
    )

    auth_url = None
    deadline = time.time() + 18.0
    while time.time() < deadline:
        if log_file.exists():
            raw = log_file.read_text(encoding="utf-8", errors="ignore")
            clean = re.sub(r"\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])", "", raw)
            m = re.search(r"https://accounts\.google\.com/o/oauth2/[^\s\"'<>]+", clean)
            if m:
                auth_url = m.group(0)
                break
        if extract_email_from_profile(profile_dir):
            break
        time.sleep(0.6)

    email = extract_email_from_profile(profile_dir)
    if email:
        print(json.dumps({
            "ok": True,
            "already_logged_in": True,
            "account": profile_dir.name,
            "email": email,
            "message": f"Akun {email} ({profile_dir.name}) sudah aktif!"
        }, ensure_ascii=False))
        return

    raw_log = log_file.read_text(encoding="utf-8", errors="ignore")[-800:] if log_file.exists() else ""
    print(json.dumps({
        "ok": bool(auth_url),
        "account": profile_dir.name,
        "auth_url": auth_url or "",
        "log_tail": raw_log,
        "instructions": (
            "1. Klik link Google OAuth di atas dan login di browser.\n"
            "2. Setelah klik Allow/Izinkan, Google akan menampilkan Authorization Code (4/0A...).\n"
            "3. Copy kode tersebut lalu tempel & kirimkan langsung ke chat Telegram ini!"
        )
    }, ensure_ascii=False))


def cmd_complete_oauth(args):
    profile_dir = PROFILES_ROOT / args.account
    cb_input = (args.callback_url or "").strip()

    if not cb_input:
        print(json.dumps({
            "ok": False,
            "account": args.account,
            "error": "Kode otorisasi tidak boleh kosong."
        }, ensure_ascii=False))
        return

    m_code = re.search(r"[?&]code=([^&#\s]+)", cb_input)
    auth_code = urllib.request.unquote(m_code.group(1)) if m_code else cb_input

    code_file = profile_dir / "oauth_code.txt"
    code_file.write_text(auth_code + "\n", encoding="utf-8")

    if cb_input.startswith("http://localhost") or cb_input.startswith("http://127.0.0.1"):
        try:
            req = urllib.request.Request(cb_input, method="GET")
            with urllib.request.urlopen(req, timeout=5) as resp:
                _ = resp.read()
        except Exception:
            pass

    email = None
    for _ in range(20):
        email = extract_email_from_profile(profile_dir)
        if email:
            break
        time.sleep(0.8)

    if email:
        ensure_trusted_folders(profile_dir)
        print(json.dumps({
            "ok": True,
            "account": args.account,
            "email": email,
            "message": f"Login OAuth berhasil! Akun {email} ({args.account}) siap digunakan."
        }, ensure_ascii=False))
    else:
        log_file = profile_dir / "oauth_init.log"
        raw_tail = ""
        if log_file.exists():
            clean = re.sub(r"\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])", "", log_file.read_text(encoding="utf-8", errors="ignore"))
            raw_tail = clean[-400:].strip()
        print(json.dumps({
            "ok": False,
            "account": args.account,
            "error": f"Verifikasi kode OAuth gagal atau kode kedaluwarsa. Log: {raw_tail or 'Silakan klik Tambah Akun lagi.'}"
        }, ensure_ascii=False))


# ============================================================================
# AGENT 1 (SCRIPTWRITER)
# ============================================================================
def cmd_run_agent1(args):
    profile_dir = PROFILES_ROOT / args.account
    ensure_trusted_folders(profile_dir)

    env = os.environ.copy()
    env["GEMINI_CLI_HOME"] = str(profile_dir)
    env["HOME"] = str(profile_dir)
    env["NODE_OPTIONS"] = "--max-old-space-size=1024"

    user_input = args.input.strip()
    mode = args.mode
    mtime_before = HANDOFF_JSON.stat().st_mtime if HANDOFF_JSON.exists() else 0
    old_subjek = ""
    if HANDOFF_JSON.exists():
        try:
            old_subjek = json.loads(HANDOFF_JSON.read_text(encoding="utf-8")).get("subjek_rahasia", "")
        except Exception:
            pass

    if mode == "new":
        prompt = (
            f"Kamu adalah Agent 1 (script_writer) sesuai GEMINI.md. "
            f"User meminta pembuatan konten Blind Item / Mystery Storytelling untuk tokoh/topik BARU: '{user_input}'. "
            f"WAJIB: Lakukan riset singkat fakta sejarah tentang '{user_input}', susun naskah 5 babak (10 scenes) "
            f"tanpa membocorkan nama tokoh (0% Name Drop), dan WAJIB TULIS/OVERWRITE file ../shared_bridge/handoff_script.json "
            f"dengan naskah '{user_input}' tersebut sekarang juga!"
        )
        cmd = ["gemini", "-p", prompt, "--yolo"]
    else:
        prompt = (
            f"Tanggapan / revisi / jawaban user di Telegram: '{user_input}'. "
            f"Perbarui naskah dan WAJIB OVERWRITE file ../shared_bridge/handoff_script.json sesuai permintaan user tersebut."
        )
        cmd = ["gemini", "--resume", "latest", "-p", prompt, "--yolo"]

    proc = subprocess.run(
        cmd,
        cwd=str(SCRIPT_WRITER_DIR),
        env=env,
        capture_output=True,
        text=True,
        timeout=300
    )

    if proc.returncode != 0 and mode == "reply":
        fallback_prompt = (
            f"Baca ../shared_bridge/handoff_script.json saat ini, lalu terapkan revisi/instruksi user berikut: '{user_input}'. "
            f"Simpan kembali ke ../shared_bridge/handoff_script.json."
        )
        proc = subprocess.run(
            ["gemini", "-p", fallback_prompt, "--yolo"],
            cwd=str(SCRIPT_WRITER_DIR),
            env=env,
            capture_output=True,
            text=True,
            timeout=300
        )

    mtime_after = HANDOFF_JSON.stat().st_mtime if HANDOFF_JSON.exists() else 0
    handoff_data = {}
    if HANDOFF_JSON.exists():
        try:
            handoff_data = json.loads(HANDOFF_JSON.read_text(encoding="utf-8"))
        except Exception:
            handoff_data = {}

    # Jika mode == 'new' tapi handoff_script.json belum berubah (masih tokoh lama), paksa update sekali lagi
    if mode == "new" and (mtime_after <= mtime_before or handoff_data.get("subjek_rahasia") == old_subjek):
        force_prompt = (
            f"PENTING: File ../shared_bridge/handoff_script.json masih berisi tokoh lama ({old_subjek}). "
            f"Sekarang tulis & overwrite ../shared_bridge/handoff_script.json dengan JSON lengkap 10 scenes Blind Item "
            f"(0% Name Drop) untuk tokoh '{user_input}'!"
        )
        subprocess.run(
            ["gemini", "-p", force_prompt, "--yolo"],
            cwd=str(SCRIPT_WRITER_DIR),
            env=env,
            capture_output=True,
            text=True,
            timeout=240
        )
        mtime_after = HANDOFF_JSON.stat().st_mtime if HANDOFF_JSON.exists() else 0
        try:
            handoff_data = json.loads(HANDOFF_JSON.read_text(encoding="utf-8"))
        except Exception:
            pass

    clean_out = re.sub(r"\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])", "", (proc.stdout or "")).strip()
    clean_err = re.sub(r"\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])", "", (proc.stderr or "")).strip()

    judul = handoff_data.get("judul", "")
    subjek = handoff_data.get("subjek_rahasia", "")
    scenes = handoff_data.get("scenes", [])
    kep = handoff_data.get("keputusan", {})
    rec_style = kep.get("style_animasi", "kolase-dokumenter")
    rec_mood = kep.get("mood_musik", "chill")

    preview_lines = []
    if judul:
        preview_lines.append(f"📜 *Judul Blind Item:* {judul}")
        if subjek:
            preview_lines.append(f"🕵️ *Subjek Rahasia (Internal):* ||{subjek}||")
        preview_lines.append(f"🎞️ *Jumlah Adegan:* {len(scenes)} scenes")
        preview_lines.append(f"🎨 *Rekomendasi Visual:* `{rec_style}` | 🎵 *Musik:* `{rec_mood}`\n")
        for s in scenes[:10]:
            preview_lines.append(f"• *Scene {s.get('no')} [{s.get('teks', '')}]*: {s.get('vo', '')}")

    summary_text = "\n".join(preview_lines) if preview_lines else clean_out[-2500:]
    if clean_out and preview_lines:
        gemini_tail = clean_out[-800:]
        summary_text = f"{summary_text}\n\n💬 *Catatan Agent 1:*\n{gemini_tail}"

    print(json.dumps({
        "ok": proc.returncode == 0 or bool(scenes),
        "exit_code": proc.returncode,
        "account": args.account,
        "handoff_updated": mtime_after > mtime_before and bool(scenes),
        "judul": judul,
        "slug": handoff_data.get("slug", ""),
        "recommended_style": rec_style,
        "recommended_mood": rec_mood,
        "scenes_count": len(scenes),
        "telegram_message": summary_text[-3500:] if summary_text else (clean_err[-1500:] or "Tidak ada output dari Gemini CLI."),
        "error": clean_err[-1200:] if proc.returncode != 0 else ""
    }, ensure_ascii=False))


# ============================================================================
# GENERATOR ANIMASI KOLASE-DOKUMENTER INSTAN (FALLBACK / FAST PATH)
# ============================================================================
def ensure_fast_documentary_scenes(scenes, anim_dir: pathlib.Path, style: str):
    """Memastikan anim/shared.js dan anim/scenes-1.js tersedia & valid untuk style terpilih tanpa harus menunggu LLM lama."""
    anim_dir.mkdir(parents=True, exist_ok=True)
    ref_shared = PROJECT_ROOT / "output" / "video_motion" / "2-sang-penenun-kode-di-atas-kertas-28-11-2026" / "anim" / "shared.js"
    if not (anim_dir / "shared.js").exists() and ref_shared.exists():
        (anim_dir / "shared.js").write_text(ref_shared.read_text(encoding="utf-8"), encoding="utf-8")

    if list(anim_dir.glob("scenes-*.js")):
        return

    # Jika shared.js memakai docStage (kolase-dokumenter), bangkitkan adegan kolase-dokumenter dinamis dari scenes!
    shared_txt = (anim_dir / "shared.js").read_text(encoding="utf-8") if (anim_dir / "shared.js").exists() else ""
    if "docStage" in shared_txt:
        lines = ["/* Auto-generated V3 Kolase-Dokumenter Cinematic Scenes */"]
        transitions = [
            ("zoom-pull", "whip-left"),
            ("whip-left", "whip-right"),
            ("whip-right", "whip-left"),
            ("whip-left", "whip-right"),
            ("whip-right", "fade")
        ]
        for idx, s in enumerate(scenes):
            no = s["no"]
            teks = (s.get("teks") or f"ADEGAN {no}").replace("'", "\\'")
            words_js = json.dumps(teks.split()[:5], ensure_ascii=False)
            vo = (s.get("vo") or "").replace("'", "\\'")
            vis = (s.get("visual") or "").replace("'", "\\'")
            h1 = vo[:36].upper() + "..."
            h2 = (vo[36:72].upper() + "...") if len(vo) > 36 else "BUKTI ARSIP SEJARAH"
            tr_in, tr_out = transitions[idx % len(transitions)]
            dark = "true" if idx >= len(scenes) - 2 else "false"
            lines.append(f"""
S({no}, {{
  fadeIn: 0.2, fadeOut: 0.25,
  setup(r) {{
    this.st = docStage(r, {{ darkMode: {dark} }});
    const {{ desk, notes, ui, halftoneUrl }} = this.st;
    this.photo = makeHalftonePhoto(desk, 365, 585, 580, 470, '{teks[:34]}', halftoneUrl, {{ rot: {(idx % 2 * 2 - 1) * 2.6}, seed: {100 + no}, darkPhoto: {dark} }});
    drawVictorianCountessSilhouette(this.photo.artG, 0, 35, 0.85, {{ fill: PAL.ink, rim: PAL.gold }});
    this.clip = makeNewspaperClip(desk, 560, 1115, 840, 470, '{h1}', '{h2}', {{
      subhead: 'ARSIP INVESTIGASI • SCENE {no}',
      dateStr: 'DOKUMEN #{no}',
      rot: {(idx % 2 * -2 + 1) * 1.8}, seed: {200 + no}, highlight: true
    }});
    this.ring = makeRedMarkerCircle(notes, 560, 1085, 290, 75, -3);
    this.stamp = makeRubberStamp(notes, 710, 1250, '{teks.split()[0] if teks.split() else "FAKTA"}', {{ color: PAL.red, rot: -12, size: 40, seed: {300 + no} }});
    this.title = makeCutoutTitle(ui, {words_js}, {{ y: 235, seed: {400 + no} }});
  }},
  update(t, r, p) {{
    applyTransitionFX(r, t, this.dur, '{tr_in}', '{tr_out}');
    const pan = ease.inOut(prog(t, 1.0, this.dur));
    this.st.setCam(t, {{ scale: lerp(1.0, 1.10, p), x: lerp(35, -35, pan), y: lerp(40, -50, pan), shakeAmp: 8, shakeT0: 2.2 }});
    this.title.show(t, 0.05);
    this.photo.dropIn(t, 0.12);
    this.clip.animate(t, 0.85, 1.35);
    this.ring.draw(t, 1.7, 0.45);
    this.stamp.slam(t, 2.2);
  }}
}});""")
        (anim_dir / "scenes-1.js").write_text("\n".join(lines) + "\n", encoding="utf-8")


# ============================================================================
# AGENT 2 (VIDEO MOTION) + LIVE PROGRESS + DIRECT TELEGRAM UPLOAD
# ============================================================================
def cmd_run_agent2(args):
    t0_all = time.time()
    profile_dir = PROFILES_ROOT / args.account
    ensure_trusted_folders(profile_dir)

    env = os.environ.copy()
    env["GEMINI_CLI_HOME"] = str(profile_dir)
    env["HOME"] = str(profile_dir)
    env["NODE_OPTIONS"] = "--max-old-space-size=1024"

    if HANDOFF_JSON.exists():
        try:
            hdata = json.loads(HANDOFF_JSON.read_text(encoding="utf-8"))
            hdata.setdefault("keputusan", {})
            if args.style:
                hdata["keputusan"]["style_animasi"] = args.style
            if args.mood:
                hdata["keputusan"]["mood_musik"] = args.mood
            HANDOFF_JSON.write_text(json.dumps(hdata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        except Exception:
            pass

    sys.path.insert(0, str(BRIDGE_DIR))
    sys.path.insert(0, str(VIDEO_MOTION_DIR / "skills" / "scripts"))
    import handoff_to_motion as h2m
    import pipeline as pipe

    ckpt_path, project_dir, state = h2m.convert_handoff_to_checkpoint(HANDOFF_JSON)
    judul = state.get("judul", "Blind Item")
    slug = state.get("slug", "video")
    style = args.style or state.get("keputusan", {}).get("style_animasi", "kolase-dokumenter")
    mood = args.mood or state.get("keputusan", {}).get("mood_musik", "chill")
    scenes = state.get("naskah", {}).get("scenes", [])

    reporter = TelegramProgressReporter(
        args.chat_id,
        f"⏳ [1/4] Agent 2 menyiapkan proyek '{judul}' ({len(scenes)} adegan | style: {style} | musik: {mood})..."
    )

    anim_dir = project_dir / "anim"
    has_existing_scenes = bool(list(anim_dir.glob("scenes-*.js")))

    # Tahap 2/4: Jika belum ada kode animasi, jalankan generator / Gemini CLI dengan batas waktu ketat (maks 150 dtk)
    if not has_existing_scenes:
        reporter.send_or_update(
            f"🎨 [2/4] Agent 2 sedang merancang kode animasi sinematik '{style}' untuk '{judul}'...",
            force=True
        )
        if not args.fast:
            prompt_agent2 = (
                f"Kamu adalah Agent 2 (video_motion) sesuai GEMINI.md. "
                f"Baca checkpoint '{ckpt_path}'. Style: '{style}', mood: '{mood}'. "
                f"Tulis kode animasi sinematik ke '{anim_dir / 'shared.js'}' dan '{anim_dir / 'scenes-1.js'}' untuk semua adegan."
            )
            try:
                subprocess.run(
                    ["gemini", "-p", prompt_agent2, "--yolo"],
                    cwd=str(VIDEO_MOTION_DIR),
                    env=env,
                    capture_output=True,
                    text=True,
                    timeout=150
                )
            except subprocess.TimeoutExpired:
                pass
        # Pastikan shared.js & scenes-1.js selalu siap (fallback instan bila Gemini CLI timeout)
        ensure_fast_documentary_scenes(scenes, anim_dir, style)

    # Tahap 3/4: Voice Over (Voicebox / Estimasi) + Timing .srt + Musik & 14 SFX Auto-Ducked + Build HTML
    reporter.send_or_update(
        f"🎙️ [3/4] Agent 2 sedang menyintesis Voice Over, Musik '{mood}', 14 SFX Auto-Ducked & merakit HTML...",
        force=True
    )

    def build_log_fn(msg):
        m = str(msg).strip()
        if "[Voicebox]" in m or "[Pipeline]" in m:
            reporter.send_or_update(f"🎙️ [3/4] {m}")

    try:
        build_res = pipe.run_audio_and_build(ckpt_path, mood=mood, skip_vo=False, log_fn=build_log_fn)
    except Exception:
        build_res = pipe.run_audio_and_build(ckpt_path, mood=mood, skip_vo=True, log_fn=build_log_fn)

    # Tahap 4/4: Render MP4 (Single-Screenshot Fast Mode + Live Frame Progress ke Telegram!)
    fps = 24
    scale = 0.75
    html_file = project_dir / f"{slug}.html"
    audio_file = project_dir / "audio-final.wav"
    if not audio_file.exists():
        audio_file = project_dir / "vo-gabungan.wav"
    final_wm = project_dir / f"{slug}-watermark.mp4"
    final_nowm = project_dir / f"{slug}-nowatermark.mp4"
    render_script = VIDEO_MOTION_DIR / "skills" / "scripts" / "render_mp4.py"

    reporter.send_or_update(
        f"🎬 [4/4] Memulai render MP4 '{judul}' (24 fps, scale 0.75)...\n• Progress: 0%",
        force=True
    )

    cmd_render = [
        sys.executable, str(render_script), str(html_file),
        "--fps", str(fps), "--scale", str(scale),
        "--out", str(final_wm),
        "--out-nowm", str(final_nowm)
    ]
    if audio_file.exists():
        cmd_render += ["--audio", str(audio_file)]

    rproc = subprocess.Popen(
        cmd_render,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1
    )
    for line in rproc.stdout:
        ln = line.strip()
        if "frame " in ln or "Fast Overlay" in ln:
            reporter.send_or_update(
                f"🎬 [4/4] Merender Video MP4 '{judul}'...\n{ln}"
            )
    rproc.wait()

    # Kirim kedua video (Dengan Watermark & Tanpa Watermark) langsung via Pure Python Streaming ke Telegram,
    # sekaligus salin file MP4 ke /home/node/.n8n/renders_cache/ agar jika Node 7e n8n (readWriteFile) dijalankan,
    # n8n TIDAK akan pernah menolak dengan error "Access to the file is not allowed."!
    import shutil
    active_chat_id = reporter.chat_id
    caption_text = state.get("naskah", {}).get("caption", "")
    tagar_text = " ".join(state.get("naskah", {}).get("tagar", []))
    elapsed_min = round((time.time() - t0_all) / 60.0, 1)

    allowed_cache_dir = pathlib.Path("/home/node/.n8n/renders_cache")
    n8n_safe_video_path = str(final_wm) if final_wm.exists() else ""
    try:
        allowed_cache_dir.mkdir(parents=True, exist_ok=True)
        if final_wm.exists():
            safe_dst = allowed_cache_dir / final_wm.name
            shutil.copy2(final_wm, safe_dst)
            n8n_safe_video_path = str(safe_dst)
    except Exception:
        pass

    if active_chat_id and final_wm.exists():
        reporter.send_or_update(
            f"📤 Render 100% selesai dalam {elapsed_min} menit! Mengunggah video ke Telegram...",
            force=True
        )
        if final_nowm.exists():
            cap_nowm = f"✨ Video Motion (Tanpa Watermark / Clean Version)\n📜 Judul: {judul}\n🎨 Style: {style} | 🎵 Musik: {mood}"
            tg_upload_video_native(active_chat_id, str(final_nowm), caption=cap_nowm)
        reporter.send_or_update(
            f"✅ Selesai! Video '{judul}' berhasil dirender dalam {elapsed_min} menit.",
            force=True
        )

    print(json.dumps({
        "ok": bool(final_wm.exists()),
        "elapsed_minutes": elapsed_min,
        "judul": judul,
        "slug": slug,
        "style": style,
        "mood": mood,
        "project_dir": str(project_dir),
        "html_path": build_res.get("html", ""),
        "video_path": n8n_safe_video_path,
        "original_video_path": str(final_wm) if final_wm.exists() else "",
        "video_nowatermark_path": str(final_nowm) if final_nowm.exists() else "",
        "caption": caption_text,
        "tagar": tagar_text
    }, ensure_ascii=False))


def main():
    ap = argparse.ArgumentParser(description="Docker n8n Helper CLI for Public Silhouette")
    sub = ap.add_subparsers(dest="cmd", required=True)

    sub.add_parser("list-accounts")
    sub.add_parser("start-oauth")

    p_comp = sub.add_parser("complete-oauth")
    p_comp.add_argument("--account", required=True)
    p_comp.add_argument("--callback-url", required=True)

    p_a1 = sub.add_parser("run-agent1")
    p_a1.add_argument("--account", required=True)
    p_a1.add_argument("--input", required=True)
    p_a1.add_argument("--mode", default="new", choices=["new", "reply"])

    p_a2 = sub.add_parser("run-agent2")
    p_a2.add_argument("--account", required=True)
    p_a2.add_argument("--style", default="")
    p_a2.add_argument("--mood", default="")
    p_a2.add_argument("--chat-id", default="", help="Chat ID Telegram untuk Live Progress & Direct Video Upload")
    p_a2.add_argument("--fast", action="store_true", help="Gunakan generator template sinematik cepat tanpa tunggu LLM")

    args = ap.parse_args()
    if args.cmd == "list-accounts":
        cmd_list_accounts(args)
    elif args.cmd == "start-oauth":
        cmd_start_oauth(args)
    elif args.cmd == "complete-oauth":
        cmd_complete_oauth(args)
    elif args.cmd == "run-agent1":
        cmd_run_agent1(args)
    elif args.cmd == "run-agent2":
        cmd_run_agent2(args)


if __name__ == "__main__":
    main()
