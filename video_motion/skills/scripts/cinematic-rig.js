/**
 * cinematic-rig.js (V3 Hollywood Camera Physics & After Effects Editing Module)
 * Mendukung layer SVG (<g>) maupun HTML (<div>) secara otomatis.
 * Tersedia sebagai global (window.CinematicRig) maupun CommonJS module.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    const api = factory();
    root.CinematicRig = api;
    if (!root.createStageLayers) root.createStageLayers = api.createStageLayers;
    if (!root.applyCameraRig) root.applyCameraRig = api.applyCameraRig;
    if (!root.applyRackFocus) root.applyRackFocus = api.applyRackFocus;
    if (!root.applyTransitionFX) root.applyTransitionFX = api.applyTransitionFX;
    if (!root.applyImpactFlash) root.applyImpactFlash = api.applyImpactFlash;
    if (!root.createAtmosphere) root.createAtmosphere = api.createAtmosphere;
    if (!root.getMicroExpression) root.getMicroExpression = api.getMicroExpression;
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const prog = (t, a, b) => clamp((t - a) / Math.max(1e-5, b - a));

  const ease = {
    linear: (t) => t,
    out: (t) => 1 - Math.pow(1 - t, 3),
    in: (t) => t * t * t,
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    expoOut: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    expoIn: (t) => (t <= 0 ? 0 : Math.pow(2, 10 * t - 10)),
    back: (t) => {
      const c = 1.70158;
      return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
    },
    backOut: (t) => {
      const c = 1.70158;
      return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
    }
  };

  function rng(seed) {
    let s = seed >>> 0;
    return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
  }

  function shakeImpulse(t, t0 = 0, amp = 14, dur = 0.4) {
    if (t < t0 || t > t0 + dur) return { dx: 0, dy: 0, rot: 0 };
    const p = (t - t0) / dur;
    const decay = Math.pow(1 - p, 1.6);
    return {
      dx: Math.sin(p * 38) * amp * decay,
      dy: Math.cos(p * 44) * amp * 0.7 * decay,
      rot: Math.sin(p * 32) * amp * 0.08 * decay
    };
  }

  function _setLayerTransform(el, cx0, cy0, tx, ty, rot, sc) {
    if (!el) return;
    const isSvgG = (el.namespaceURI === 'http://www.w3.org/2000/svg' && el.tagName !== 'svg');
    if (isSvgG) {
      el.setAttribute(
        'transform',
        `translate(${(cx0 + tx).toFixed(2)}, ${(cy0 + ty).toFixed(2)}) rotate(${rot.toFixed(3)}) scale(${sc.toFixed(4)}) translate(${-cx0}, ${-cy0})`
      );
    } else {
      el.style.transformOrigin = `${cx0}px ${cy0}px`;
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg) scale(${sc.toFixed(4)})`;
    }
  }

  function createStageLayers(root, opts = {}) {
    const W = opts.width || (typeof CFG !== 'undefined' ? CFG.W : 1080);
    const H = opts.height || (typeof CFG !== 'undefined' ? CFG.H : 1920);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', String(W));
    svg.setAttribute('height', String(H));
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:hidden';
    if (root) root.appendChild(svg);

    const defs = document.createElementNS(ns, 'defs');
    const bg = document.createElementNS(ns, 'g');
    bg.setAttribute('class', 'layer-bg');
    const world = document.createElementNS(ns, 'g');
    world.setAttribute('class', 'layer-world');
    const fg = document.createElementNS(ns, 'g');
    fg.setAttribute('class', 'layer-fg');
    fg.setAttribute('pointer-events', 'none');
    svg.appendChild(defs);
    svg.appendChild(bg);
    svg.appendChild(world);
    svg.appendChild(fg);

    const ui = document.createElement('div');
    ui.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:40';
    if (root) root.appendChild(ui);

    return { svg, defs, bg, world, fg, ui };
  }

  function applyCameraRig(dt, dur, layers, opts = {}) {
    const {
      width = (typeof CFG !== 'undefined' ? CFG.W : 1080),
      height = (typeof CFG !== 'undefined' ? CFG.H : 1920),
      x0 = 0, y0 = 0,
      x1 = 0, y1 = 0,
      zoom0 = 1.0, zoom1 = 1.06,
      tilt = 0,
      handheld = 1.0,
      shakeT = -1, shakeAmp = 14, shakeDur = 0.38,
      inertiaT = -1, inertiaX = 0, inertiaY = 0,
      easeFn = ease.inOut
    } = opts;

    const cx0 = width / 2;
    const cy0 = height / 2;
    const p = easeFn(prog(dt, 0, dur));

    const baseX = lerp(x0, x1, p);
    const baseY = lerp(y0, y1, p);
    const zoom = lerp(zoom0, zoom1, p);

    const driftX = handheld * (Math.sin(dt * 1.15) * 3.5 + Math.cos(dt * 0.63) * 2.0);
    const driftY = handheld * (Math.cos(dt * 0.92) * 3.0 + Math.sin(dt * 0.51) * 1.5);
    const driftR = handheld * (Math.sin(dt * 0.78) * 0.25);

    const sh = shakeT >= 0 ? shakeImpulse(dt, shakeT, shakeAmp, shakeDur) : { dx: 0, dy: 0, rot: 0 };

    let inX = 0, inY = 0;
    if (inertiaT >= 0 && dt > inertiaT && dt < inertiaT + 0.65) {
      const ip = (dt - inertiaT) / 0.65;
      const imp = Math.sin(ip * Math.PI) * Math.exp(-ip * 4);
      inX = inertiaX * imp;
      inY = inertiaY * imp;
    }

    const camX = baseX + driftX + sh.dx + inX;
    const camY = baseY + driftY + sh.dy + inY;
    const rot = tilt + driftR + sh.rot;

    if (layers.bg) {
      const bgZoom = 1.08 - (zoom - 1.0) * 0.4;
      _setLayerTransform(layers.bg, cx0, cy0, camX * 0.28, camY * 0.28, rot * 0.4, bgZoom);
    }
    if (layers.world || layers.mid) {
      _setLayerTransform(layers.world || layers.mid, cx0, cy0, camX, camY, rot, zoom);
    }
    if (layers.fg) {
      const fgZoom = 1.0 + (zoom - 1.0) * 1.45;
      _setLayerTransform(layers.fg, cx0, cy0, camX * 1.55, camY * 1.55, rot * 1.2, fgZoom);
    }
  }

  function applyRackFocus(dt, tSwitch, dur, elFrom, elTo, maxBlur = 5) {
    const sm = ease.inOut(prog(dt, tSwitch, tSwitch + dur));
    if (elFrom) elFrom.style.filter = sm * maxBlur > 0.05 ? `blur(${(sm * maxBlur).toFixed(2)}px)` : 'none';
    if (elTo) elTo.style.filter = (1 - sm) * maxBlur > 0.05 ? `blur(${((1 - sm) * maxBlur).toFixed(2)}px)` : 'none';
  }

  function applyTransitionFX(rootEl, dt, dur, inType = 'none', outType = 'none', trDur = 0.22) {
    let tx = 0, ty = 0, sx = 1, sy = 1, op = null, bl = 0, active = false;

    if (dt < trDur && inType !== 'none') {
      active = true;
      const p = ease.expoOut(dt / trDur);
      const rem = 1 - p;
      if (inType === 'whip-left') { tx = rem * 720; sx = 1 + rem * 0.18; bl = rem * 12; op = clamp(p * 2); }
      else if (inType === 'whip-right') { tx = -rem * 720; sx = 1 + rem * 0.18; bl = rem * 12; op = clamp(p * 2); }
      else if (inType === 'whip-up') { ty = rem * 950; sy = 1 + rem * 0.18; bl = rem * 12; op = clamp(p * 2); }
      else if (inType === 'zoom-pull') { sx = sy = 1.55 - 0.55 * p; bl = rem * 6; op = clamp(p * 2.2); }
    }

    if (dt > dur - trDur && outType !== 'none') {
      active = true;
      const p = ease.expoIn((dt - (dur - trDur)) / trDur);
      if (outType === 'whip-left') { tx = -p * 720; sx = 1 + p * 0.18; bl = p * 12; op = 1 - p * 0.4; }
      else if (outType === 'whip-right') { tx = p * 720; sx = 1 + p * 0.18; bl = p * 12; op = 1 - p * 0.4; }
      else if (outType === 'whip-up') { ty = -p * 950; sy = 1 + p * 0.18; bl = p * 12; op = 1 - p * 0.4; }
      else if (outType === 'zoom-push') { sx = sy = 1 + 0.65 * p; bl = p * 6; op = 1 - p; }
    }

    rootEl.style.transform = active ? `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})` : 'none';
    rootEl.style.filter = bl > 0.1 ? `blur(${bl.toFixed(1)}px)` : 'none';
    if (op !== null) {
      rootEl.style.opacity = op.toFixed(3);
    }
  }

  function applyImpactFlash(flashEl, dt, tHit, dur = 0.14, maxOp = 0.42) {
    if (!flashEl) return;
    if (dt < tHit || dt > tHit + dur) {
      flashEl.setAttribute('opacity', '0');
      return;
    }
    const op = (1 - prog(dt, tHit, tHit + dur)) * maxOp;
    flashEl.setAttribute('opacity', op.toFixed(3));
  }

  function getMicroExpression(dt, opts = {}) {
    const {
      blinkPeriod = 3.2,
      blinkOffset = 0.4,
      isWalking = false,
      walkFreq = 7.2
    } = opts;

    const cycle = (dt + blinkOffset) % blinkPeriod;
    const eyeScaleY = cycle < 0.12 ? 0.12 + 0.88 * Math.abs((cycle - 0.06) / 0.06) : 1.0;
    const breathScaleY = 1 + Math.sin(dt * 2.4) * 0.018;
    const walkBobY = isWalking ? -Math.abs(Math.sin(dt * walkFreq)) * 7 : 0;
    const walkTilt = isWalking ? Math.sin(dt * walkFreq) * 1.8 : 0;

    return {
      eyeScaleY: Number(eyeScaleY.toFixed(3)),
      breathScaleY: Number(breathScaleY.toFixed(4)),
      walkBobY: Number(walkBobY.toFixed(2)),
      walkTilt: Number(walkTilt.toFixed(2))
    };
  }

  function createAtmosphere(parentSvg, opts = {}) {
    const {
      width = 1080,
      height = 1920,
      seed = 42,
      dustCount = 16,
      dustColor = '#fff7d6',
      vignette = true,
      vignetteStrength = 0.45,
      godRays = false
    } = opts;

    const ns = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs, p) => {
      const n = document.createElementNS(ns, tag);
      for (const k in attrs) {
        if (k === 'style') n.style.cssText = attrs[k];
        else n.setAttribute(k, attrs[k]);
      }
      if (p) p.appendChild(n);
      return n;
    };

    const r = rng(seed);
    const uidLocal = (typeof uid === 'function') ? uid('atm') : `atm_${seed}_${Math.floor(r() * 99999)}`;
    const gAtm = el('g', { class: 'cinematic-atm', 'pointer-events': 'none' }, parentSvg);

    if (godRays) {
      const gid = `${uidLocal}_ray`;
      const lg = el('linearGradient', { id: gid, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, gAtm);
      el('stop', { offset: '0%', 'stop-color': dustColor, 'stop-opacity': '0.22' }, lg);
      el('stop', { offset: '100%', 'stop-color': dustColor, 'stop-opacity': '0' }, lg);
      el('polygon', {
        points: `0,0 ${width * 0.55},0 ${width},${height * 0.75} ${width * 0.35},${height}`,
        fill: `url(#${gid})`,
        style: 'mix-blend-mode:screen'
      }, gAtm);
    }

    const motes = [];
    for (let i = 0; i < dustCount; i++) {
      const cx = r() * width;
      const cy = r() * height;
      const rad = 1.5 + r() * 3.2;
      const spd = 0.4 + r() * 0.9;
      const ph = r() * Math.PI * 2;
      const op = 0.18 + r() * 0.38;
      const c = el('circle', { cx, cy, r: rad, fill: dustColor, opacity: op.toFixed(2) }, gAtm);
      motes.push({ el: c, cx, cy, spd, ph, op });
    }

    let vigEl = null;
    if (vignette) {
      const vid = `${uidLocal}_vig`;
      const rg = el('radialGradient', { id: vid, cx: '50%', cy: '48%', r: '68%' }, gAtm);
      el('stop', { offset: '55%', 'stop-color': '#000', 'stop-opacity': '0' }, rg);
      el('stop', { offset: '100%', 'stop-color': '#000', 'stop-opacity': String(vignetteStrength) }, rg);
      vigEl = el('rect', { x: 0, y: 0, width, height, fill: `url(#${vid})` }, gAtm);
    }

    const flashEl = el('rect', { x: 0, y: 0, width, height, fill: '#ffffff', opacity: '0' }, gAtm);

    return {
      group: gAtm,
      flash: flashEl,
      vignette: vigEl,
      update(dt) {
        for (const m of motes) {
          const nx = (m.cx + Math.sin(dt * m.spd + m.ph) * 28 + width) % width;
          const ny = (m.cy - dt * 18 * m.spd + height * 4) % height;
          m.el.setAttribute('cx', nx.toFixed(1));
          m.el.setAttribute('cy', ny.toFixed(1));
          m.el.setAttribute('opacity', (m.op * (0.65 + 0.35 * Math.sin(dt * 2.1 + m.ph))).toFixed(2));
        }
      }
    };
  }

  return {
    ease,
    createStageLayers,
    applyCameraRig,
    applyRackFocus,
    applyTransitionFX,
    applyImpactFlash,
    getMicroExpression,
    createAtmosphere
  };
}));
