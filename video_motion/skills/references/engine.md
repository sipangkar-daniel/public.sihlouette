# Kontrak Timeline & Cinematic Camera Rig (Engine V3)

Semua animasi adalah fungsi murni dari waktu (`t`). Player browser dan renderer MP4 (`v3/scripts/render_mp4.py`) memanggil `seek(t)` yang sama, sehingga hasil preview di browser dan hasil render MP4 100% identik.

## 1. Bentuk Adegan (`S(no, { ... })`)
```js
S(no, {
  fadeIn: 0.25,
  fadeOut: 0.35,
  setup(root) {
    /* Dipanggil sekali: bangun 3 layer kedalaman + atmosfer + karakter */
    this.layers = createStageLayers(root);
    this.atm = createAtmosphere(this.layers.fg, { seed: no * 17, dustCount: 16, vignette: true, godRays: true });
  },
  update(dt, root, p) {
    /* dt = detik sejak awal adegan, p = dt/this.dur (0..1). */
    applyTransitionFX(root, dt, this.dur, 'zoom-pull', 'whip-left');
    applyCameraRig(dt, this.dur, this.layers, {
      x0: -20, x1: 20, zoom0: 1.0, zoom1: 1.08, tilt: 0, handheld: 1.0
    });
    this.atm.update(dt);
  }
});
```
- `S(no, ...)` mengambil `start` dan `dur` adegan nomor `no` dari `T` (timing di checkpoint) dan menambah `0.28` dtk tumpang tindih untuk crossfade halus.
- `CAPTIONS = [{a, b, text}]` menampilkan subtitle di waktu global `a..b`.
- `PROFIL` menampilkan watermark `@ceritasejenak` di kanan tengah (`#wm`).

## 2. Aturan Deterministik (Wajib)
- **Dilarang:** CSS `animation`/`transition`, `Math.random()`, `Date.now()`, `performance.now()`, `setTimeout`/`setInterval`, `requestAnimationFrame` di dalam kode adegan.
- **Acak Deterministik:** Gunakan `rng(seed)` di `setup(root)`, atau `rng(seed + Math.floor(dt * 12))` di `update()` untuk efek *boil* / *glitch*.
- **Idempoten:** `update(dt, root, p)` hanya boleh bergantung pada `dt` dan `p`, bukan state dari frame sebelumnya (jangan memakai `x += ...`).
- **ID SVG Unik:** Selalu gunakan `uid('prefix')` untuk setiap `<filter>`, `<linearGradient>`, `<radialGradient>`, `<pattern>`, atau `<clipPath>` di dalam `setup(root)` agar tidak terjadi bug elemen hilang ketika adegan sebelumnya berstatus `display: none`.

## 3. Daftar Lengkap Helper Global di `v3/assets/engine-template.html`

### A. Matematika, Kurva Easing & Fisika Pegas
- `clamp(x, a=0, b=1)`, `lerp(a, b, t)`, `prog(t, a, b)`
- `ease.linear`, `ease.out`, `ease.in`, `ease.inOut`, `ease.expoOut`, `ease.expoIn`, `ease.back`, `ease.backOut`, `ease.bounce`
- `spring(t, t0=0, freq=14, damp=0.76)` — Pegas *underdamped* deterministik dengan *overshoot* halus.
- `squash(t, t0=0, amp=0.24, dur=0.35)` — Mengembalikan `{sx, sy}` untuk efek gepeng-memanjang saat mendarat/kaget.
- `shake(t, t0=0, amp=14, dur=0.4)` — Mengembalikan `{dx, dy, rot}` untuk getaran kamera meluruh.
- `uid(prefix='id')` — Generator ID unik untuk elemen `<defs>` SVG per adegan.
- `rng(seed)` — PRNG deterministik (`0..1`).
- `h(tag, attrs, parent)` — Pembuat elemen DOM HTML maupun SVG otomatis; mendukung atribut khusus `style` dan `text`.

### B. Hollywood Camera Rig & Editing After Effects (`window.CinematicRig`)
- `createStageLayers(root)` — Membangun `{ svg, defs, bg, world, fg, ui }` siap pakai di dalam `root`.
- `applyCameraRig(dt, dur, layers, opts)` — Menggerakkan 3 layer kedalaman (`bg: 0.28x`, `world/mid: 1.0x`, `fg: 1.55x`; mendukung elemen SVG `<g>` maupun HTML `<div>`) dengan:
  - *Handheld organic drift* (`handheld: 1.0`)
  - *Dolly zoom compression* pada `bg` (`zoom0`, `zoom1`)
  - *Dutch angle* (`tilt` dalam derajat)
  - *Camera inertia / braking overshoot* (`inertiaT`, `inertiaX`, `inertiaY`)
  - *Impact shake* (`shakeT`, `shakeAmp`, `shakeDur`)
- `applyRackFocus(dt, tSwitch, dur, elFrom, elTo, maxBlur=5)` — Perpindahan fokus lensa antar-layer.
- `applyTransitionFX(root, dt, dur, inType, outType, trDur=0.22)` — Transisi editor: `'whip-left'`, `'whip-right'`, `'whip-up'`, `'zoom-pull'`, `'zoom-push'`, `'none'`.
- `applyImpactFlash(flashEl, dt, tHit, dur=0.14, maxOp=0.42)` — Kilatan cahaya benturan singkat.
- `createAtmosphere(parentSvg, opts)` — Membuat partikel debu melayang, *god rays*, *vignette*, dan `flash` rect; panggil `.update(dt)` tiap frame.
- `getMicroExpression(dt, opts)` — Menghasilkan `{ eyeScaleY, breathScaleY, walkBobY, walkTilt }` untuk akting mikro karakter kustom.
- `spawnCharacter(parent, charId, opts)` — (Otomatis disematkan dari `v3/assets/characters-master.js` saat dipanggil) Merender karakter dengan anatomi wajah unik dan method `.animate(dt, state)`.
