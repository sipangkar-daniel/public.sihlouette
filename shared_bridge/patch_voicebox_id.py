#!/usr/bin/env python3
"""Auto-Patcher: Menambahkan Bahasa Indonesia (id) ke jamiepine/voicebox.

Secara bawaan, repositori https://github.com/jamiepine/voicebox menggunakan engine
OmniVoice (yang sebenarnya sudah mendukung 600+ bahasa termasuk Bahasa Indonesia 'id'),
tetapi regex validasi Pydantic di `backend/models.py`, konfigurasi model di
`backend/backends/__init__.py`, dan daftar bahasa UI di `app/src/lib/constants/languages.ts`
belum mencantumkan kode `'id'`.

Cara Pakai:
  python shared_bridge/patch_voicebox_id.py --voicebox-dir "D:/Project/voicebox"
"""
import argparse
import pathlib
import re
import sys


def patch_models_py(p: pathlib.Path) -> bool:
    if not p.exists():
        print(f"  [SKIP] File tidak ditemukan: {p}")
        return False
    txt = p.read_text(encoding="utf-8")
    if "|id|" in txt:
        print(f"  [OK] {p.name} sudah memiliki kode bahasa 'id'.")
        return True

    # Tambahkan |id| ke dalam regex pattern bahasa (sebelum |ms|)
    new_txt = re.sub(
        r"(\^\(zh\|en\|ja\|ko\|de\|fr\|ru\|pt\|es\|it\|he\|ar\|da\|el\|fi\|hi)(\|ms\|)",
        r"\1|id\2",
        txt,
    )
    if new_txt == txt:
        new_txt = txt.replace("|hi|ms|", "|hi|id|ms|")

    if new_txt != txt:
        p.write_text(new_txt, encoding="utf-8")
        print(f"  [PATCHED] {p}: berhasil menambahkan '|id|' ke validasi bahasa Pydantic.")
        return True
    print(f"  [WARN] Pola regex bahasa tidak ditemukan di {p}.")
    return False


def patch_backends_init_py(p: pathlib.Path) -> bool:
    if not p.exists():
        print(f"  [SKIP] File tidak ditemukan: {p}")
        return False
    txt = p.read_text(encoding="utf-8")
    if '"id",' in txt:
        print(f"  [OK] {p.name} sudah mendaftarkan 'id' di ModelConfig.")
        return True

    target = '                "hi",\n                "ms",'
    replacement = '                "hi",\n                "id",\n                "ms",'
    if target in txt:
        p.write_text(txt.replace(target, replacement), encoding="utf-8")
        print(f"  [PATCHED] {p}: berhasil menambahkan '\"id\"' ke daftar bahasa backend.")
        return True
    print(f"  [WARN] Target baris bahasa tidak ditemukan di {p}.")
    return False


def patch_languages_ts(p: pathlib.Path) -> bool:
    if not p.exists():
        print(f"  [SKIP] File tidak ditemukan: {p}")
        return False
    txt = p.read_text(encoding="utf-8")
    changed = False

    if "id: 'Indonesian'," not in txt:
        txt = txt.replace(
            "  hi: 'Hindi',\n  it: 'Italian',",
            "  hi: 'Hindi',\n  id: 'Indonesian',\n  it: 'Italian',",
        )
        changed = True

    if "    'hi',\n    'id',\n    'it'," not in txt:
        txt = txt.replace(
            "    'hi',\n    'it',",
            "    'hi',\n    'id',\n    'it',",
        )
        changed = True

    if changed:
        p.write_text(txt, encoding="utf-8")
        print(f"  [PATCHED] {p}: berhasil menambahkan 'id: Indonesian' ke UI frontend.")
        return True

    print(f"  [OK] {p.name} sudah memiliki 'id: Indonesian'.")
    return True


def patch_requirements_txt(p: pathlib.Path) -> bool:
    if not p.exists():
        return False
    txt = p.read_text(encoding="utf-8")
    if "misaki[en,ja,zh]" in txt:
        p.write_text(txt.replace("misaki[en,ja,zh]", "misaki[en,zh]"), encoding="utf-8")
        print(f"  [PATCHED] {p}: mengubah misaki[en,ja,zh] -> misaki[en,zh] agar instalasi Windows lancar.")
    return True


def main():
    ap = argparse.ArgumentParser(description="Auto-patch Bahasa Indonesia (id) untuk jamiepine/voicebox")
    ap.add_argument("--voicebox-dir", required=True, help="Path ke folder clone jamiepine/voicebox")
    args = ap.parse_args()

    vb_dir = pathlib.Path(args.voicebox_dir).resolve()
    if not vb_dir.exists():
        sys.exit(f"Folder Voicebox tidak ditemukan: {vb_dir}")

    print(f"[Voicebox Indonesian Patcher] Memeriksa & mem-patch: {vb_dir}")
    ok1 = patch_models_py(vb_dir / "backend" / "models.py")
    ok2 = patch_backends_init_py(vb_dir / "backend" / "backends" / "__init__.py")
    ok3 = patch_languages_ts(vb_dir / "app" / "src" / "lib" / "constants" / "languages.ts")
    patch_requirements_txt(vb_dir / "backend" / "requirements.txt")

    if ok1 and ok2:
        print("\n[SUKSES] Voicebox sekarang mendukung Bahasa Indonesia (language='id' + engine='omnivoice')!")
    else:
        print("\n[PERHATIAN] Beberapa file tidak ter-patch sempurna, silakan cek pesan di atas.")


if __name__ == "__main__":
    main()
