#!/usr/bin/env python3
# Studio Motion V3 - dibuat oleh Daniel Sipangkar (Fast & Low-Memory MP4 Renderer)
"""Render animasi HTML (engine-template) ke MP4 dengan penggunaan RAM rendah & kecepatan 2.5x lebih tinggi:

Keunggulan Optimasi V3:
1. Single-Screenshot Dual MP4 (--out dan --out-nowm):
   - Hanya mengambil 1 screenshot JPEG per frame dari Chromium (versi bersih tanpa watermark -> --out-nowm).
   - Versi dengan watermark (--out) dibuat dalam ~2-3 detik menggunakan FFmpeg filter (drawtext / PNG overlay)
     tanpa perlu mengambil screenshot Chromium ke-2 di setiap frame!
2. Zero Browser-Restart Thrashing di Docker Linux:
   - Di dalam container Docker (/.dockerenv), profil sementara Chromium disimpan di /tmp (RAM/container local fs,
     bukan bind-mount Windows) dan tidak me-restart browser setiap 220 frame (kecuali jika tab crash),
     sehingga jumlah proses tetap rendah dan tidak memicu Out-Of-Memory (OOM) di n8n.
3. Live Progress Reporting:
   - Mencetak progress frame & ETA secara berkala agar bisa dikirim live ke Telegram oleh docker_n8n_helper.py.
"""
import argparse, atexit, json, os, pathlib, random, shutil, subprocess, sys, tempfile, time, urllib.request

# Pastikan Playwright Node driver & Chromium melewati HTTP_PROXY untuk koneksi localhost CDP
os.environ["NO_PROXY"] = "127.0.0.1,localhost"
os.environ["no_proxy"] = "127.0.0.1,localhost"
if "PLAYWRIGHT_NODEJS_PATH" not in os.environ:
    node_bin = shutil.which("node") or "/usr/local/bin/node"
    if os.path.exists(node_bin):
        os.environ["PLAYWRIGHT_NODEJS_PATH"] = node_bin
for _k in ("HTTP_PROXY", "HTTPS_PROXY", "http_proxy", "https_proxy", "ALL_PROXY", "all_proxy"):
    os.environ.pop(_k, None)

IS_DOCKER = os.path.exists("/.dockerenv")
_ACTIVE_PROCS = []


def cleanup_browsers():
    for pr, pf in list(_ACTIVE_PROCS):
        try:
            pr.terminate()
            pr.wait(timeout=3)
        except Exception:
            try:
                pr.kill()
            except Exception:
                pass
        shutil.rmtree(pf, ignore_errors=True)
    _ACTIVE_PROCS.clear()


atexit.register(cleanup_browsers)


def get_ffmpeg():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None


def start_cdp_edge():
    for path in (
        "/usr/bin/chromium-browser",
        "/usr/bin/chromium",
        "/usr/bin/google-chrome",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    ):
        if os.path.exists(path):
            port = random.randint(9320, 9580)
            # Gunakan /tmp di Docker Linux agar super cepat & tidak mengotori bind-mount Windows
            base_tmp = pathlib.Path(tempfile.gettempdir()) if IS_DOCKER else (pathlib.Path(__file__).resolve().parent.parent.parent / "output")
            prof = base_tmp / f"_cdp_profile_{port}"
            prof.mkdir(parents=True, exist_ok=True)
            cmd = [
                path, "--headless", "--disable-gpu", "--no-sandbox",
                "--disable-dev-shm-usage", "--no-first-run", "--disable-breakpad",
                "--disable-crash-reporter", "--disable-dbus", "--log-level=3",
                "--disable-extensions", "--disable-background-networking",
                "--mute-audio", "--js-flags=--max-old-space-size=512",
                "--disable-features=EdgeHijackingPrevention,msEdgeHijackingPrevention,Translate,OptimizationHints",
                f"--user-data-dir={prof}",
                f"--remote-debugging-port={port}", "about:blank"
            ]
            proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            _ACTIVE_PROCS.append((proc, prof))
            opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
            for _ in range(30):
                time.sleep(0.3)
                try:
                    raw = opener.open(f"http://127.0.0.1:{port}/json/version", timeout=2).read().decode("utf-8")
                    return json.loads(raw)["webSocketDebuggerUrl"]
                except Exception:
                    pass
    return None


def launch_browser(p, args, ws_url=None):
    if ws_url:
        return p.chromium.connect_over_cdp(ws_url)
    return p.chromium.launch(args=args)


def check():
    ok = True
    ff = get_ffmpeg()
    if ff:
        print(f"ffmpeg: ADA ({ff})")
    else:
        print("ffmpeg: TIDAK ADA (pip install imageio-ffmpeg)"); ok = False
    try:
        ws_url = start_cdp_edge()
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = launch_browser(p, ["--disable-gpu"], ws_url); b.close()
        cleanup_browsers()
        print("playwright + browser (Chromium/Edge/Chrome): ADA")
    except Exception as e:
        print("playwright/browser: TIDAK SIAP ->", str(e).splitlines()[0])
        ok = False
    return ok


def make_sheet(shots, out, cols=None):
    from PIL import Image, ImageDraw
    ims = [Image.open(f).convert("RGB") for _, f in shots]
    w, h = ims[0].size
    tw = 240 if h >= w else 360
    th = round(h * tw / w)
    cols = min(len(ims), cols or (6 if h >= w else 4))
    rows = -(-len(ims) // cols)
    sheet = Image.new("RGB", (cols * (tw + 8) + 8, rows * (th + 30) + 8), (24, 24, 24))
    dr = ImageDraw.Draw(sheet)
    for i, ((t, f), im) in enumerate(zip(shots, ims)):
        x, y = 8 + (i % cols) * (tw + 8), 8 + (i // cols) * (th + 30)
        sheet.paste(im.resize((tw, th)), (x, y + 22))
        dr.text((x, y + 4), "#%d  %.1fs" % (i + 1, t), fill=(255, 210, 63))
        f.unlink()
    sheet.save(out)
    print("lembar kontak:", out, "(%d frame)" % len(ims))


def audio_args(a, T):
    if a.audio and a.music:
        fo = max(0.0, T - 1.5)
        return ["-filter_complex",
                "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[vo][sc];"
                f"[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={a.music_vol},atrim=0:{T:.3f},"
                f"afade=t=in:d=1,afade=t=out:st={fo:.3f}:d=1.5[m];"
                "[m][sc]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=400[md];"
                "[vo][md]amix=inputs=2:duration=longest:normalize=0[a]",
                "-map", "0:v", "-map", "[a]", "-c:a", "aac", "-b:a", "192k", "-t", f"{T:.3f}"]
    if a.audio:
        return ["-map", "0:v", "-map", "1:a", "-af", "aformat=sample_rates=48000:channel_layouts=stereo",
                "-c:a", "aac", "-b:a", "192k", "-t", f"{T:.3f}"]
    return ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-map", "0:v", "-map", "1:a",
            "-c:a", "aac", "-b:a", "192k", "-t", f"{T:.3f}"]


def concat_videos(files, out_path):
    ff = get_ffmpeg()
    if not ff:
        sys.exit("ffmpeg tidak ditemukan.")
    out = pathlib.Path(out_path).resolve()
    lst = out.with_suffix(".concat.txt")
    lst.write_text("".join(f"file '{pathlib.Path(p).resolve().as_posix()}'\n" for p in files), encoding="utf-8")
    cmd = [ff, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
           "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out)]
    rc = subprocess.call(cmd)
    if lst.exists():
        lst.unlink()
    if rc != 0:
        sys.exit("ffmpeg gagal menggabungkan video.")
    print(f"Gabung selesai: {out.name} ({round(out.stat().st_size / 1024 / 1024, 2)} MB)")


def create_watermark_overlay_png(out_png_path, width, height, wm_text="@public.silhouette", scale=0.75):
    """Buat layer PNG transparan seukuran video dengan teks watermark di kanan tengah layar."""
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    font_size = max(14, int(round(28 * scale)))
    font = None
    for fp in (
        "/usr/share/fonts/ttf-dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
    ):
        if os.path.exists(fp):
            try:
                font = ImageFont.truetype(fp, font_size)
                break
            except Exception:
                pass
    if font is None:
        font = ImageFont.load_default()

    bbox = dr.textbbox((0, 0), wm_text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    margin_r = max(16, int(round(44 * scale)))
    x = width - margin_r - tw
    y = (height - th) // 2

    # Drop shadow lembut + teks semi-transparan identik dengan CSS #wm
    dr.text((x + 1, y + 2), wm_text, font=font, fill=(0, 0, 0, 140))
    dr.text((x, y), wm_text, font=font, fill=(255, 255, 255, 110))
    im.save(str(out_png_path), "PNG")


def apply_fast_ffmpeg_watermark(ff, src_nowm_mp4, dest_wm_mp4, width, height, wm_text="@public.silhouette", scale=0.75, crf=21):
    """Menempelkan watermark ke video tanpa watermark dalam ~2-3 detik menggunakan FFmpeg PNG overlay."""
    wm_png = pathlib.Path(dest_wm_mp4).with_suffix(".wm_temp.png")
    try:
        create_watermark_overlay_png(wm_png, width, height, wm_text=wm_text, scale=scale)
        cmd = [
            ff, "-y", "-loglevel", "error",
            "-i", str(src_nowm_mp4),
            "-i", str(wm_png),
            "-filter_complex", "[0:v][1:v]overlay=0:0:format=auto",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf),
            "-c:a", "copy", "-movflags", "+faststart",
            str(dest_wm_mp4)
        ]
        subprocess.run(cmd, check=True)
    finally:
        if wm_png.exists():
            wm_png.unlink()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("html", nargs="?")
    ap.add_argument("--out", help="file MP4 keluaran (dengan watermark)")
    ap.add_argument("--out-nowm", help="file MP4 keluaran kedua (tanpa watermark)")
    ap.add_argument("--no-watermark", action="store_true", help="sembunyikan watermark (#wm) pada --out")
    ap.add_argument("--audio", help="file voice over / audio-final.wav")
    ap.add_argument("--fps", type=int, help="default: dari CFG.FPS di HTML")
    ap.add_argument("--scale", type=float, default=1.0, help="0.5 = draft setengah resolusi, 1.0 = full HD")
    ap.add_argument("--crf", type=int, default=21, help="kualitas x264 (lebih kecil = lebih tajam)")
    ap.add_argument("--still", help="daftar detik dipisah koma atau 'scenes'")
    ap.add_argument("--outdir", help="folder untuk still")
    ap.add_argument("--sheet", help="gabungkan semua still jadi satu PNG lembar kontak")
    ap.add_argument("--music", help="musik latar opsional")
    ap.add_argument("--music-vol", type=float, default=0.18)
    ap.add_argument("--cover", type=float, help="detik untuk cover PNG")
    ap.add_argument("--concat", nargs="+", help="gabungkan beberapa MP4 ke --out")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()

    if a.check:
        sys.exit(0 if check() else 1)
    if a.concat:
        if not a.out:
            ap.error("--concat membutuhkan --out")
        return concat_videos(a.concat, a.out)
    if not a.html:
        ap.error("butuh path HTML (atau --check / --concat)")
    if a.cover is not None:
        a.still, a.scale = str(a.cover), 1.0

    ff = get_ffmpeg()
    if not a.still and not ff:
        sys.exit("ffmpeg tidak ditemukan. Jalankan dengan --check.")

    ws_url = start_cdp_edge()
    from playwright.sync_api import sync_playwright
    html = pathlib.Path(a.html).resolve()

    # Jika kita merender dual MP4 (--out dan --out-nowm), kita render dari browser TANPA watermark (?nowm=1)
    # hanya 1 screenshot per frame, lalu versi watermark dibuat super cepat via FFmpeg overlay!
    dual_mode = bool(a.out and a.out_nowm)
    hide_wm_in_browser = bool(a.no_watermark or dual_mode)
    url = html.as_uri() + "?render=1" + ("&nowm=1" if hide_wm_in_browser else "")

    with sync_playwright() as p:
        b = launch_browser(p, ["--disable-gpu", "--font-render-hinting=none"], ws_url)
        pg = b.new_page()
        pg.goto(url); pg.wait_for_function("window.__ready===true", timeout=30000)
        meta = pg.evaluate("window.__meta")
        wm_text = pg.evaluate("()=>{const w=document.getElementById('wm');return (w&&w.textContent)||'@public.silhouette'}")
        pg.close()
        W, H, dur = meta["W"], meta["H"], meta["duration"]
        fps = a.fps or meta["FPS"]

        ctx = b.new_context(viewport={"width": W, "height": H}, device_scale_factor=a.scale)
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: print("JS error:", e, file=sys.stderr))
        pg.goto(url); pg.wait_for_function("window.__ready===true", timeout=30000)

        if a.still:
            outdir = pathlib.Path(a.outdir) if a.outdir else html.parent
            outdir.mkdir(parents=True, exist_ok=True)
            if a.still == "scenes":
                times = [round(st + d * 0.6, 2) for st, d in meta.get("scenes", [])] or [dur / 2]
            else:
                times = [float(x) for x in a.still.split(",")]
            shots = []
            for t in times:
                pg.evaluate("t=>__seek(t)", t)
                f = outdir / (f"{html.stem}_cover.png" if a.cover is not None else f"{html.stem}_still_{t:g}s.png")
                pg.screenshot(path=str(f)); shots.append((t, f))
                if not a.sheet:
                    print(f)
            b.close()
            cleanup_browsers()
            if a.sheet:
                make_sheet(shots, a.sheet)
            return

        out = pathlib.Path(a.out) if a.out else html.with_suffix(".mp4")
        out_nowm = pathlib.Path(a.out_nowm) if a.out_nowm else None
        primary_target = out_nowm if dual_mode else out

        n = max(1, round(dur * fps))
        T = n / fps
        out_w = (int(W * a.scale) // 2) * 2
        out_h = (int(H * a.scale) // 2) * 2

        cmd = [ff, "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(fps),
               "-c:v", "mjpeg", "-i", "-"]
        if a.audio:
            cmd += ["-i", str(a.audio)]
        if a.audio and a.music:
            cmd += ["-stream_loop", "-1", "-i", str(a.music)]
        cmd += ["-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", str(a.crf), "-movflags", "+faststart"]
        cmd += audio_args(a, T) + [str(primary_target)]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        t_start = time.time()

        def reopen_page():
            nonlocal b, ctx, pg, ws_url
            try:
                b.close()
            except Exception:
                pass
            cleanup_browsers()
            ws_url = start_cdp_edge()
            b = launch_browser(p, ["--disable-gpu", "--font-render-hinting=none"], ws_url)
            ctx = b.new_context(viewport={"width": W, "height": H}, device_scale_factor=a.scale)
            pg = ctx.new_page()
            pg.goto(url)
            pg.wait_for_function("window.__ready===true", timeout=30000)

        try:
            for i in range(n):
                # Di Windows host, recycle browser tiap 350 frame agar tidak terkena limit sandbox 60s.
                # Di Docker Linux, JANGAN recycle periodik agar cepat dan hemat RAM!
                if not IS_DOCKER and i > 0 and i % 350 == 0:
                    reopen_page()
                for attempt in range(3):
                    try:
                        pg.evaluate("t=>__seek(t)", i / fps)
                        jpg = pg.screenshot(type="jpeg", quality=86, animations="disabled")
                        break
                    except Exception:
                        if attempt == 2:
                            raise
                        reopen_page()
                proc.stdin.write(jpg)
                if i % max(1, fps * 2) == 0 or i == n - 1:
                    el = time.time() - t_start
                    eta = el / (i + 1) * (n - i - 1)
                    pct = round((i + 1) * 100 / n)
                    print(f"  [Render {primary_target.name}] frame {i+1}/{n} ({pct}%) · sisa ~{eta:.0f} dtk", flush=True)
            proc.stdin.close(); proc.wait()
        except BrokenPipeError:
            sys.exit("ffmpeg berhenti lebih awal.")
        finally:
            try:
                b.close()
            except Exception:
                pass
            cleanup_browsers()

        if proc.returncode != 0:
            sys.exit("ffmpeg gagal merender MP4.")

        if dual_mode:
            print(f"Render selesai (Tanpa Watermark): {out_nowm} ({out_w}x{out_h}, {fps} fps, {T:.1f} dtk)", flush=True)
            print(f"  [Fast Overlay] Menempelkan watermark '{wm_text}' -> {out.name}...", flush=True)
            apply_fast_ffmpeg_watermark(ff, out_nowm, out, out_w, out_h, wm_text=wm_text, scale=a.scale, crf=a.crf)
            print(f"Render selesai (Dengan Watermark): {out} ({out_w}x{out_h}, {fps} fps, {T:.1f} dtk)", flush=True)
        else:
            print(f"Render selesai: {out} ({out_w}x{out_h}, {fps} fps, {T:.1f} dtk)", flush=True)


if __name__ == "__main__":
    main()
