(function () {
  "use strict";

  const BUNDLE = window.VOLLEY_TWO_DATA || {};
  const FRAME_W = 426, FRAME_H = 240, SHEET_COLS = 4, FRAMES_PER_SHEET = 24;
  const H_NET = 2.35;
  const SLOW_TRACK_SCALE = 0.25;
  const SILENT_WAV_URI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  const CLIPS = {
    v1: {
      id: "v1",
      title: "видео #1 · 30 fps · 0 мс синк",
      subtitle: "удар #1 · 82 км/ч (22.8 м/с) · попадание глубоко в площадку (~5.8 м)",
      verdict: "IN · 97%",
      tMin: 7.40, tMax: 9.00, tDefault: 8.05, tReplay: 7.75,
      tTakeoff: 7.77, tHit: 8.200, tAudioHit: 8.2045, tBounce: 8.545, tAudioBounce: 8.555,
      flightDt: 0.351,
      hContact: 2.60, aboveNetCm: 25, v0Kmh: 82, angleDeg: -16,
      xContact: -0.25, yContact: 0.2,
      xLand: 5.8, yLand: 0.65,
      singleLegLanding: false,
      chips: [
        { t: 7.77, label: "7.77с отрыв" },
        { t: 8.20, label: "8.20с удар · 82 км/ч" },
        { t: 8.545, label: "8.55с отскок IN" },
        { t: 8.66, label: "8.66с вылет" }
      ],
      tracked: [
        { t: 8.200, u: 0.466, v: 0.297 },
        { t: 8.267, u: 0.466, v: 0.318 },
        { t: 8.333, u: 0.467, v: 0.344 },
        { t: 8.400, u: 0.476, v: 0.388 },
        { t: 8.467, u: 0.494, v: 0.465 },
        { t: 8.533, u: 0.514, v: 0.572 },
        { t: 8.633, u: 0.556, v: 0.372 }
      ],
      tech: [
        { start: 7.40, end: 7.90, jump: 7.77, time: "00:07.40–07.77", tag: "разбег", warn: true,
          title: "короткий разбег без напрыжки",
          desc: "подход почти с места рядом с сеткой — горизонтальный импульс не переходит в максимальную высоту прыжка." },
        { start: 7.91, end: 8.35, jump: 8.20, time: "00:08.13–08.23", tag: "82 км/ч", ok: true,
          title: "высокий контакт ~2.60 м, но мало скручивания",
          desc: "мяч снят выше троса (~25–30 см), вылет 82 км/ч, но корпус идёт плоско вперёд — запас по мощности в развороте плеч." },
        { start: 8.36, end: 9.00, jump: 8.46, time: "00:08.40–08.55", tag: "сетка", warn: true,
          title: "близкое приземление у сетки",
          desc: "из-за старта слишком близко к сетке при приземлении рука и корпус идут вплотную к тросу (видно лёгкое колебание сетки)." }
      ]
    },
    v2: {
      id: "v2",
      title: "видео #2 · 60 fps (40 fps плеер) · 0 мс синк",
      subtitle: "удар #2 · 86 км/ч (23.9 м/с) · крутой «гвоздь» в 3-метровую зону (~3.6 м)",
      verdict: "IN · 99%",
      tMin: 11.20, tMax: 12.70, tDefault: 11.85, tReplay: 11.55,
      tTakeoff: 11.62, tHit: 12.117, tAudioHit: 12.1273, tBounce: 12.333, tAudioBounce: 12.3428,
      flightDt: 0.215,
      hContact: 2.55, aboveNetCm: 20, v0Kmh: 86, angleDeg: -30,
      xContact: -0.20, yContact: 0.5,
      xLand: 3.6, yLand: -0.25,
      singleLegLanding: true,
      chips: [
        { t: 11.62, label: "11.62с отрыв" },
        { t: 12.117, label: "12.12с удар · 86 км/ч" },
        { t: 12.333, label: "12.34с гвоздь IN" },
        { t: 12.43, label: "12.43с отскок" }
      ],
      tracked: [
        { t: 12.100, u: 0.620, v: 0.258 },
        { t: 12.150, u: 0.608, v: 0.300 },
        { t: 12.200, u: 0.594, v: 0.353 },
        { t: 12.250, u: 0.578, v: 0.455 },
        { t: 12.300, u: 0.561, v: 0.586 },
        { t: 12.400, u: 0.525, v: 0.326 }
      ],
      tech: [
        { start: 11.20, end: 11.95, jump: 11.65, time: "00:11.60–11.95", tag: "тайминг", warn: true,
          title: "ранний выпрыг и прогиб в ожидании",
          desc: "прыжок заметно выше, чем в видео #1, но отрыв чуть раньше — в воздухе приходится прогибаться и ждать опускания мяча." },
        { start: 11.96, end: 12.20, jump: 12.117, time: "00:12.08–12.15", tag: "86 км/ч", ok: true,
          title: "жёсткий кистевой захлёст под −30°",
          desc: "мяч пробит резко вниз (~86 км/ч / 23.9 м/с), полёт занял всего 0.215 с — чистое попадание сразу за 3-метровой линией." },
        { start: 12.21, end: 12.70, jump: 12.30, time: "00:12.25–12.36", tag: "колено!", warn: true,
          title: "приземление на одну прямую левую ногу",
          desc: "из-за завала корпуса вправо правая нога уходит в сторону, и весь вес принимает левое колено — на резине это главный риск травмы." }
      ]
    }
  };

  let activeClipId = "v1";
  let clip = CLIPS[activeClipId];
  let currentTime = clip.tDefault;
  let isPlaying = false;
  let speed = 0.15;
  let soundEnabled = true;
  let volume = 0.95;

  let playAnchorPerfMs = 0;
  let playAnchorTime = currentTime;

  const sheetCache = { v1: [], v2: [] };
  const loadedCount = { v1: 0, v2: 0 };

  function loadClipSheets(cid) {
    const info = BUNDLE[cid];
    if (!info || sheetCache[cid].length) return;
    const count = info.sheetCount || 0;
    sheetCache[cid] = new Array(count).fill(null);
    const uris = info.sheetUris || null;
    for (let i = 0; i < count; i++) {
      const img = new Image();
      img.onload = () => { sheetCache[cid][i] = img; loadedCount[cid]++; render(); };
      img.src = uris ? uris[i] : `media/${cid}_sheet_${i}.jpg?v=2`;
    }
  }

  // Dual-track pitch-preserved audio engine + iOS silent-switch bypass + HTMLAudio fallback
  let audioCtx = null, gainNode = null, audioSource = null, audioUnlocked = false;
  let audioAnchorCtxTime = 0, audioAnchorVideoTime = currentTime;
  const decoded = { v1: { norm: null, slow: null, prom: null }, v2: { norm: null, slow: null, prom: null } };
  const fallbackEls = { v1: { norm: null, slow: null }, v2: { norm: null, slow: null } };
  let iosSessionEl = null, activeFallbackEl = null;

  function b64ToBuf(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }

  function decodeCompat(ctx, ab) {
    return new Promise((resolve, reject) => {
      let done = false;
      const fin = (fn) => (v) => { if (!done) { done = true; fn(v); } };
      try {
        const p = ctx.decodeAudioData(ab.slice(0), fin(resolve), fin(reject));
        if (p && typeof p.then === "function") p.then(fin(resolve), fin(reject));
      } catch (e) { fin(reject)(e); }
    });
  }

  function ensureFallback(cid) {
    const info = BUNDLE[cid];
    if (!info) return;
    if (!fallbackEls[cid].norm && info.audioB64) {
      const a = new Audio("data:audio/mpeg;base64," + info.audioB64);
      a.preload = "auto"; a.playsInline = true; fallbackEls[cid].norm = a;
    }
    if (!fallbackEls[cid].slow && info.audioSlowB64) {
      const a = new Audio("data:audio/mpeg;base64," + info.audioSlowB64);
      a.preload = "auto"; a.playsInline = true; fallbackEls[cid].slow = a;
    }
  }

  function unlockAudioSync() {
    if (typeof navigator !== "undefined" && navigator.audioSession) {
      try { navigator.audioSession.type = "playback"; } catch (_) {}
    }
    try {
      if (!iosSessionEl) {
        iosSessionEl = new Audio(SILENT_WAV_URI);
        iosSessionEl.setAttribute("playsinline", "");
        iosSessionEl.playsInline = true;
      }
      const p = iosSessionEl.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}

    ensureFallback(activeClipId);

    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) {
      audioCtx = new AC();
      gainNode = audioCtx.createGain();
      gainNode.gain.value = soundEnabled ? volume : 0;
      gainNode.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch (_) {}
    }
    if (!audioUnlocked) {
      try {
        const s = audioCtx.createBufferSource();
        s.buffer = audioCtx.createBuffer(1, 1, 22050);
        s.connect(audioCtx.destination);
        s.start(0);
      } catch (_) {}
    }
  }

  async function ensureClipAudio(cid) {
    unlockAudioSync();
    if (audioCtx && audioCtx.state === "suspended") {
      try { await audioCtx.resume(); } catch (_) {}
    }
    const info = BUNDLE[cid];
    const dec = decoded[cid];
    if (audioCtx && audioCtx.state === "running" && info) {
      if (!dec.prom) {
        dec.prom = (async () => {
          if (!dec.norm && info.audioB64) {
            try { dec.norm = await decodeCompat(audioCtx, b64ToBuf(info.audioB64)); } catch (_) {}
          }
          if (!dec.slow && info.audioSlowB64) {
            try { dec.slow = await decodeCompat(audioCtx, b64ToBuf(info.audioSlowB64)); } catch (_) {}
          }
        })();
      }
      try { await dec.prom; } catch (_) {}
      if (dec.norm || dec.slow) { audioUnlocked = true; updateSoundHud(); return true; }
    }
    ensureFallback(cid);
    if (fallbackEls[cid].norm || fallbackEls[cid].slow) { audioUnlocked = true; updateSoundHud(); return true; }
    updateSoundHud();
    return false;
  }

  function stopAudio() {
    if (audioSource) {
      try { audioSource.stop(); } catch (_) {}
      try { audioSource.disconnect(); } catch (_) {}
      audioSource = null;
    }
    if (activeFallbackEl) {
      try { activeFallbackEl.pause(); } catch (_) {}
      activeFallbackEl = null;
    }
  }

  function startAudioAt(t) {
    stopAudio();
    if (!isPlaying || !soundEnabled) return;
    const dec = decoded[activeClipId];
    const useSlow = speed < 0.45;

    if (audioCtx && audioCtx.state === "running" && (dec.slow || dec.norm)) {
      const buf = (useSlow && dec.slow) ? dec.slow : (dec.norm || dec.slow);
      const scale = (buf === dec.slow) ? SLOW_TRACK_SCALE : 1.0;
      const offset = Math.max(0, Math.min(buf.duration - 0.04, (t - clip.tMin) / scale));
      const rate = Math.max(0.25, Math.min(2.5, speed / scale));
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = rate;
      src.connect(gainNode);
      gainNode.gain.setValueAtTime(soundEnabled ? volume : 0, audioCtx.currentTime);
      try {
        src.start(0, offset);
        audioSource = src;
        audioAnchorCtxTime = audioCtx.currentTime;
        audioAnchorVideoTime = clip.tMin + offset * scale;
        return;
      } catch (_) {}
    }

    ensureFallback(activeClipId);
    const fb = fallbackEls[activeClipId];
    const el = (useSlow && fb.slow) ? fb.slow : (fb.norm || fb.slow);
    if (!el) return;
    const scale = (el === fb.slow) ? SLOW_TRACK_SCALE : 1.0;
    try {
      el.volume = soundEnabled ? volume : 0;
      el.playbackRate = Math.max(0.5, Math.min(2.0, speed / scale));
      if ("preservesPitch" in el) el.preservesPitch = true;
      el.currentTime = Math.max(0, (t - clip.tMin) / scale);
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
      activeFallbackEl = el;
    } catch (_) {}
  }

  // DOM refs
  const clipSubtitle = document.getElementById("clipSubtitle");
  const videoPanelTitle = document.getElementById("videoPanelTitle");
  const verdictPill = document.getElementById("verdictPill");
  const videoCanvas = document.getElementById("videoCanvas");
  const videoWrap = document.getElementById("videoWrap");
  const hudSpeed = document.getElementById("hudSpeed");
  const hudSound = document.getElementById("hudSound");
  const hudLiveKmh = document.getElementById("hudLiveKmh");
  const hudLiveMs = document.getElementById("hudLiveMs");
  const sideCanvas = document.getElementById("sideCanvas");
  const topCanvas = document.getElementById("topCanvas");
  const chartCanvas = document.getElementById("chartCanvas");
  const chartWrap = document.getElementById("chartWrap");
  const audioCanvas = document.getElementById("audioCanvas");
  const audioStripWrap = document.getElementById("audioStripWrap");
  const timeText = document.getElementById("timeText");
  const timeSlider = document.getElementById("timeSlider");
  const playBtn = document.getElementById("playBtn");
  const stepBackBtn = document.getElementById("stepBackBtn");
  const stepFwdBtn = document.getElementById("stepFwdBtn");
  const replayBtn = document.getElementById("replayBtn");
  const soundBtn = document.getElementById("soundBtn");
  const volSlider = document.getElementById("volSlider");
  const csvBtn = document.getElementById("csvBtn");
  const phaseChipsEl = document.getElementById("phaseChips");
  const techCardsEl = document.getElementById("techCards");
  const compareGrid = document.getElementById("compareGrid");
  const mPhase = document.getElementById("mPhase");
  const mHeight = document.getElementById("mHeight");
  const mAboveNet = document.getElementById("mAboveNet");
  const mDist = document.getElementById("mDist");
  const mAngle = document.getElementById("mAngle");
  const mSpeed = document.getElementById("mSpeed");
  const mSpeedMs = document.getElementById("mSpeedMs");
  const mFlight = document.getElementById("mFlight");
  const mZone = document.getElementById("mZone");

  const clipBtns = Array.from(document.querySelectorAll(".clip-btn"));
  const speedBtns = Array.from(document.querySelectorAll(".speed-btn"));
  const mobTabs = Array.from(document.querySelectorAll(".mob-tab"));
  const mobPanels = Array.from(document.querySelectorAll(".mobile-tab-panel"));

  function ballStateFor(c, t) {
    if (t <= c.tHit) {
      const u = Math.max(0, Math.min(1, (t - c.tMin) / (c.tHit - c.tMin)));
      const z = 1.65 + (c.hContact - 1.65) * Math.sin(u * Math.PI * 0.5) + 0.55 * Math.sin(u * Math.PI);
      const v = 14 + 6 * Math.sin(u * Math.PI);
      return { x: c.xContact - 0.8 * (1 - u), y: c.yContact, z: Math.max(1.2, z), v };
    }
    if (t <= c.tBounce) {
      const p = (t - c.tHit) / (c.tBounce - c.tHit);
      const x = c.xContact + (c.xLand - c.xContact) * p;
      const y = c.yContact + (c.yLand - c.yContact) * p;
      const z = c.hContact * (1 - p) + 0.11 * p - 0.18 * p * (1 - p);
      // Aerodynamic drag slows ball ~10% over flight
      const v = c.v0Kmh * (1 - 0.10 * p);
      return { x, y, z: Math.max(0.11, z), v };
    }
    const dt = t - c.tBounce;
    const x = c.xLand + dt * (c.id === "v2" ? 10.5 : 13.5);
    const y = c.yLand + dt * (c.id === "v2" ? -1.4 : 1.0);
    const z = Math.max(0.11, 0.11 + (c.id === "v2" ? 11.5 : 8.5) * dt - 4.9 * dt * dt);
    const v = Math.max(28, c.v0Kmh * 0.62 - dt * 16);
    return { x, y, z, v };
  }

  function resizeCanvas(cv) {
    const rect = cv.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: rect.width, h: rect.height };
  }

  function drawLimb(ctx, x0, y0, x1, y1, r0, r1, fill) {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x0 + nx * r0, y0 + ny * r0);
    ctx.lineTo(x1 + nx * r1, y1 + ny * r1);
    ctx.arc(x1, y1, r1, Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
    ctx.lineTo(x0 - nx * r0, y0 - ny * r0);
    ctx.arc(x0, y0, r0, Math.atan2(-ny, -nx), Math.atan2(ny, nx), false);
    ctx.closePath();
    ctx.fill();
  }

  function drawVideo(t) {
    const r = resizeCanvas(videoCanvas);
    if (!r) return;
    const { ctx, w, h } = r;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    const info = BUNDLE[activeClipId] || { fps: 30, totalFrames: 48, sheetCount: 2 };
    const idx = Math.max(0, Math.min(info.totalFrames - 1, Math.round((t - clip.tMin) * info.fps)));
    const sIdx = Math.floor(idx / FRAMES_PER_SHEET);
    const lIdx = idx % FRAMES_PER_SHEET;
    const col = lIdx % SHEET_COLS;
    const row = Math.floor(lIdx / SHEET_COLS);

    const sheets = sheetCache[activeClipId] || [];
    const img = sheets[sIdx] || sheets.find((s) => s !== null);
    if (img) {
      const sx = sheets[sIdx] ? col * FRAME_W : 0;
      const sy = sheets[sIdx] ? row * FRAME_H : 0;
      ctx.drawImage(img, sx, sy, FRAME_W, FRAME_H, 0, 0, w, h);
    } else {
      ctx.fillStyle = "#888";
      ctx.font = "600 12px -apple-system, Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`загрузка кадров (${loadedCount[activeClipId]}/${info.sheetCount})…`, w / 2, h / 2);
      ctx.textAlign = "left";
    }

    // Strobe motion trail during flight + impact ripple
    if (t >= clip.tHit - 0.02 && t <= clip.tBounce + 0.16) {
      const pts = clip.tracked;
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].t > t + 0.015) break;
        const px = pts[i].u * w, py = pts[i].v * h;
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Strobe dots along path
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].t > t + 0.015) break;
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.beginPath();
        ctx.arc(pts[i].u * w, pts[i].v * h, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Impact ripple right at bounce
      const dtB = t - clip.tBounce;
      if (dtB >= -0.04 && dtB <= 0.12) {
        const bp = pts[pts.length - 2];
        const prog = Math.max(0, (dtB + 0.04) / 0.16);
        ctx.strokeStyle = `rgba(255,255,255,${(1 - prog * 0.7).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bp.u * w, bp.v * h, 10 + prog * 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.font = "800 11px -apple-system, sans-serif";
        ctx.fillText("IN", bp.u * w + 22, bp.v * h + 4);
      }
      ctx.restore();
    }
  }

  function drawSideView(t, ball) {
    const r = resizeCanvas(sideCanvas);
    if (!r) return;
    const { ctx, w, h } = r;
    ctx.clearRect(0, 0, w, h);

    const xMin = -3.0, xMax = 10.0, zMin = 0, zMax = 3.7;
    const padL = 34, padR = 14, padT = 18, padB = 26;
    const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
    const toY = (z) => h - padB - ((z - zMin) / (zMax - zMin)) * (h - padT - padB);

    // Subtle monochrome height grid
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let z = 1; z <= 3; z++) {
      const py = toY(z);
      ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(w - padR, py); ctx.stroke();
      ctx.fillStyle = "#666"; ctx.font = "10px ui-monospace, monospace";
      ctx.fillText(`${z}м`, 6, py + 3);
    }

    const gy = toY(0);
    ctx.strokeStyle = "#404040"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(w - padR, gy); ctx.stroke();

    for (const xm of [0, 3, 9]) {
      const px = toX(xm);
      ctx.strokeStyle = xm === 9 ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.14)";
      ctx.setLineDash(xm === 0 ? [] : [3, 3]);
      ctx.beginPath(); ctx.moveTo(px, gy); ctx.lineTo(px, padT); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = xm === 9 ? "#d4d4d4" : "#737373";
      ctx.font = "10px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText(xm === 0 ? "сетка" : `${xm}м`, px, h - 8);
    }
    ctx.textAlign = "left";

    // Net
    const nx = toX(0);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(nx, gy); ctx.lineTo(nx, toY(H_NET)); ctx.stroke();

    // Ghost comparison trajectory
    const other = CLIPS[activeClipId === "v1" ? "v2" : "v1"];
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.setLineDash([4, 4]); ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const ts = other.tHit + (i / 40) * (other.tBounce - other.tHit);
      const b = ballStateFor(other, ts);
      const px = toX(b.x), py = toY(b.z);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.setLineDash([]);

    // Active clip trajectory + strobe ticks
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const ts = clip.tHit + (i / 50) * (clip.tBounce - clip.tHit);
      const b = ballStateFor(clip, ts);
      const px = toX(b.x), py = toY(b.z);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Landing halo
    const lx = toX(clip.xLand);
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath(); ctx.arc(lx, gy, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(lx, gy, 4, 0, Math.PI * 2); ctx.fill();
    ctx.font = "700 10px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText(`+${clip.xLand.toFixed(1)}м IN`, lx, gy - 14);
    ctx.textAlign = "left";

    // Smooth anatomical monochrome silhouette
    const jumpAir = (t >= clip.tTakeoff && t <= clip.tHit + 0.25)
      ? Math.max(0, Math.sin(((t - clip.tTakeoff) / (clip.tHit + 0.25 - clip.tTakeoff)) * Math.PI))
      : 0;
    const hJump = jumpAir * (clip.id === "v2" ? 0.68 : 0.52);
    const pxH = toX(clip.xContact - 0.35 + (t > clip.tTakeoff ? 0.22 : 0));
    const pyFeet = toY(hJump);
    const pyKnee = toY(hJump + 0.48);
    const pyHip = toY(hJump + 0.94);
    const pySh = toY(hJump + 1.48);
    const lean = (clip.id === "v2" && t > clip.tHit - 0.14) ? 9 : 4;

    // Back leg (or kicked-out leg in v2 single-leg landing)
    if (clip.singleLegLanding && t > clip.tHit + 0.05 && t < clip.tBounce + 0.14) {
      drawLimb(ctx, pxH, pyHip, pxH - 14, pyHip + 7, 4.5, 3.2, "#737373");
      drawLimb(ctx, pxH - 14, pyHip + 7, pxH - 26, pyHip + 14, 3.2, 2.2, "#737373");
      // Highlight knee load ring on supporting left leg
      ctx.strokeStyle = "rgba(255,255,255,0.7)";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(pxH - 3, pyKnee, 8, 0, Math.PI * 2); ctx.stroke();
    } else {
      drawLimb(ctx, pxH, pyHip, pxH + 4, pyKnee, 4.5, 3.2, "#737373");
      drawLimb(ctx, pxH + 4, pyKnee, pxH + 6, pyFeet, 3.2, 2.2, "#737373");
    }
    // Front supporting leg
    drawLimb(ctx, pxH, pyHip, pxH - 3, pyKnee, 4.8, 3.4, "#d4d4d4");
    drawLimb(ctx, pxH - 3, pyKnee, pxH - 4, pyFeet, 3.4, 2.3, "#d4d4d4");
    // Torso
    drawLimb(ctx, pxH, pyHip, pxH + lean, pySh, 6.2, 7.2, "#e5e5e5");
    // Head
    ctx.fillStyle = "#f5f5f5";
    ctx.beginPath(); ctx.arc(pxH + lean + 1, pySh - 9, 5.8, 0, Math.PI * 2); ctx.fill();
    // Hitting arm
    const swing = t < clip.tHit ? -0.75 : Math.min(1, (t - clip.tHit) / 0.14);
    const elbowX = pxH + lean + 10 * Math.cos(-1.35 + swing * 1.1);
    const elbowY = pySh + 13 * Math.sin(-1.35 + swing * 1.1);
    const handX = elbowX + 10 * Math.cos(-1.2 + swing * 1.6);
    const handY = elbowY + 13 * Math.sin(-1.2 + swing * 1.6);
    drawLimb(ctx, pxH + lean, pySh, elbowX, elbowY, 3.4, 2.6, "#ffffff");
    drawLimb(ctx, elbowX, elbowY, handX, handY, 2.6, 1.9, "#ffffff");

    // Live ball + speed tag
    const bx = toX(ball.x), by = toY(ball.z);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(bx, by, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#050505"; ctx.lineWidth = 1.6; ctx.stroke();
  }

  function drawTopView(t, ball) {
    const r = resizeCanvas(topCanvas);
    if (!r) return;
    const { ctx, w, h } = r;
    ctx.clearRect(0, 0, w, h);

    const padX = 22, padY = 22;
    const cw = w - padX * 2, ch = h - padY * 2;
    const toX = (x) => padX + ((x + 9) / 18) * cw;
    const toY = (y) => padY + ((y + 4.5) / 9) * ch;

    ctx.fillStyle = "#0c0c0c";
    ctx.fillRect(padX, padY, cw, ch);
    ctx.strokeStyle = "#525252"; ctx.lineWidth = 1.6;
    ctx.strokeRect(padX, padY, cw, ch);

    for (const xm of [-3, 3]) {
      ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(toX(xm), padY); ctx.lineTo(toX(xm), padY + ch); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(toX(0), padY - 5); ctx.lineTo(toX(0), padY + ch + 5); ctx.stroke();

    ctx.fillStyle = "#666"; ctx.font = "10px ui-monospace, monospace";
    ctx.fillText("бьющий", padX + 6, padY + 13);
    ctx.textAlign = "right";
    ctx.fillText("приём 9×9 м", padX + cw - 6, padY + 13);
    ctx.textAlign = "left";

    // Ghost landing (other clip)
    const other = CLIPS[activeClipId === "v1" ? "v2" : "v1"];
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.setLineDash([3, 3]); ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(toX(other.xContact), toY(other.yContact));
    ctx.lineTo(toX(other.xLand), toY(other.yLand));
    ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#525252";
    ctx.beginPath(); ctx.arc(toX(other.xLand), toY(other.yLand), 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#737373"; ctx.font = "10px ui-monospace, monospace";
    ctx.fillText(`${other.id === "v1" ? "#1" : "#2"} · ${other.v0Kmh} км/ч`, toX(other.xLand) + 8, toY(other.yLand) + 3);

    // Active clip path & landing
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(toX(clip.xContact), toY(clip.yContact));
    ctx.lineTo(toX(clip.xLand), toY(clip.yLand));
    ctx.stroke();

    const lx = toX(clip.xLand), ly = toY(clip.yLand);
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath(); ctx.arc(lx, ly, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(lx, ly, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.font = "700 10.5px ui-monospace, monospace";
    ctx.fillText(`+${clip.xLand.toFixed(1)}м IN`, lx + 11, ly - 7);

    if (ball.x >= -9 && ball.x <= 9.5) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(toX(ball.x), toY(ball.y), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#050505"; ctx.lineWidth = 1.6; ctx.stroke();
    }
  }

  function drawTelemetryChart(t) {
    const r = resizeCanvas(chartCanvas);
    if (!r) return;
    const { ctx, w, h } = r;
    ctx.clearRect(0, 0, w, h);

    const padL = 38, padR = 38, padT = 18, padB = 22;
    const toX = (ts) => padL + ((ts - clip.tMin) / (clip.tMax - clip.tMin)) * (w - padL - padR);
    const toYV = (v) => h - padB - (Math.min(100, Math.max(0, v)) / 100) * (h - padT - padB);
    const toYZ = (z) => h - padB - (Math.min(3.5, Math.max(0, z)) / 3.5) * (h - padT - padB);

    ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const y = padT + (i / 3) * (h - padT - padB);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    }

    // Speed curve (solid white)
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const ts = clip.tMin + (i / 100) * (clip.tMax - clip.tMin);
      const b = ballStateFor(clip, ts);
      const px = toX(ts), py = toYV(b.v);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Height curve (dashed gray)
    ctx.strokeStyle = "#8a8a8a"; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const ts = clip.tMin + (i / 100) * (clip.tMax - clip.tMin);
      const b = ballStateFor(clip, ts);
      const px = toX(ts), py = toYZ(b.z);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.setLineDash([]);

    // Axis labels
    ctx.font = "9.5px ui-monospace, monospace";
    ctx.fillStyle = "#e5e5e5";
    ctx.fillText("100", 4, padT + 4);
    ctx.fillText("км/ч", 4, h - padB + 3);
    ctx.fillStyle = "#8a8a8a"; ctx.textAlign = "right";
    ctx.fillText("3.5м", w - 4, padT + 4);
    ctx.fillText("0м", w - 4, h - padB + 3);
    ctx.textAlign = "left";

    // Hit & bounce markers
    for (const mk of [{ t: clip.tHit, lbl: `удар ${clip.v0Kmh} км/ч` }, { t: clip.tBounce, lbl: "отскок" }]) {
      const mx = toX(mk.t);
      ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.setLineDash([2, 2]);
      ctx.beginPath(); ctx.moveTo(mx, padT); ctx.lineTo(mx, h - padB); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#a3a3a3"; ctx.font = "9.5px ui-monospace, monospace";
      ctx.fillText(mk.lbl, mx + 4, padT + 10);
    }

    // Playhead
    const px = toX(t);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px, padT - 4); ctx.lineTo(px, h - padB + 4); ctx.stroke();
  }

  function drawAudioStrip(t) {
    const r = resizeCanvas(audioCanvas);
    if (!r) return;
    const { ctx, w, h } = r;
    ctx.clearRect(0, 0, w, h);

    const wave = (BUNDLE[activeClipId] && BUNDLE[activeClipId].waveform) || [];
    const toX = (ts) => ((ts - clip.tMin) / (clip.tMax - clip.tMin)) * w;
    const midY = h * 0.62;

    ctx.strokeStyle = "#1f1f1f"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, midY); ctx.lineTo(w, midY); ctx.stroke();

    // Highlight Δt span between hit and bounce
    const xHit = toX(clip.tAudioHit), xBnc = toX(clip.tAudioBounce);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(xHit, 0, Math.max(2, xBnc - xHit), h);
    ctx.fillStyle = "#a3a3a3"; ctx.font = "9.5px ui-monospace, monospace"; ctx.textAlign = "center";
    ctx.fillText(`Δt ${clip.flightDt.toFixed(3)}с`, (xHit + xBnc) / 2, 12);
    ctx.textAlign = "left";

    const n = wave.length;
    if (n > 0) {
      const bw = Math.max(1.5, w / n - 1);
      for (let i = 0; i < n; i++) {
        const bt = clip.tMin + ((i + 0.5) / n) * (clip.tMax - clip.tMin);
        const isPeak = Math.abs(bt - clip.tAudioHit) < 0.03 || Math.abs(bt - clip.tAudioBounce) < 0.03;
        ctx.fillStyle = isPeak ? "#ffffff" : "#404040";
        const bh = Math.max(2, wave[i] * (h * 0.72));
        ctx.fillRect((i / n) * w, midY - bh / 2, bw, bh);
      }
    }

    const px = toX(t);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke();
  }

  function renderCompareStrip() {
    const metrics = [
      { label: "скорость вылета", v1: 82, v2: 86, max: 100, fmt: (v) => `${v} км/ч` },
      { label: "время полёта Δt", v1: 0.351, v2: 0.215, max: 0.45, fmt: (v) => `${v.toFixed(3)} с` },
      { label: "крутизна угла", v1: 16, v2: 30, max: 40, fmt: (v) => `−${v}°` },
      { label: "дистанция от сетки", v1: 5.8, v2: 3.6, max: 9.0, fmt: (v) => `${v.toFixed(1)} м` }
    ];
    compareGrid.innerHTML = metrics.map((m) => `
      <div class="cmp-item">
        <div class="cmp-label">${m.label}</div>
        <div class="cmp-bars">
          <div class="cmp-row ${activeClipId === "v1" ? "is-active" : ""}">
            <span class="cmp-tag">#1</span>
            <div class="cmp-track"><div class="cmp-fill" style="width:${Math.round((m.v1 / m.max) * 100)}%"></div></div>
            <span class="cmp-val">${m.fmt(m.v1)}</span>
          </div>
          <div class="cmp-row ${activeClipId === "v2" ? "is-active" : ""}">
            <span class="cmp-tag">#2</span>
            <div class="cmp-track"><div class="cmp-fill" style="width:${Math.round((m.v2 / m.max) * 100)}%"></div></div>
            <span class="cmp-val">${m.fmt(m.v2)}</span>
          </div>
        </div>
      </div>`).join("");
  }

  function updateSoundHud() {
    if (!soundEnabled) {
      hudSound.textContent = "звук выкл";
      hudSound.classList.remove("sound-hint");
    } else if (!audioUnlocked) {
      hudSound.textContent = "тап «старт» для звука";
      hudSound.classList.add("sound-hint");
    } else {
      hudSound.textContent = `звук ${speed}×`;
      hudSound.classList.remove("sound-hint");
    }
  }

  function rebuildClipUi() {
    clipSubtitle.textContent = clip.subtitle;
    videoPanelTitle.textContent = clip.title;
    verdictPill.textContent = clip.verdict;
    timeSlider.min = clip.tMin.toFixed(2);
    timeSlider.max = clip.tMax.toFixed(2);
    mFlight.textContent = `${clip.flightDt.toFixed(3)} с`;
    mZone.textContent = `+${clip.xLand.toFixed(1)} м`;
    mAboveNet.textContent = `+${clip.aboveNetCm} см сетка`;
    mAngle.textContent = `угол ${clip.angleDeg}°`;

    phaseChipsEl.innerHTML = clip.chips.map(
      (c) => `<button class="chip" data-t="${c.t}" type="button">${c.label}</button>`
    ).join("");
    phaseChipsEl.querySelectorAll(".chip").forEach((ch) => {
      ch.addEventListener("click", () => seekTo(parseFloat(ch.dataset.t), false));
    });

    techCardsEl.innerHTML = clip.tech.map(
      (tc) => `<div class="tech-card" data-start="${tc.start}" data-end="${tc.end}" data-jump="${tc.jump}">
        <div class="tc-head">
          <span class="tc-time">${tc.time}</span>
          <span class="tc-tag ${tc.warn ? "warn" : "ok"}">${tc.tag}</span>
        </div>
        <h3>${tc.title}</h3>
        <p>${tc.desc}</p>
      </div>`
    ).join("");
    techCardsEl.querySelectorAll(".tech-card").forEach((card) => {
      card.addEventListener("click", () => seekTo(parseFloat(card.dataset.jump), false));
    });
    renderCompareStrip();
  }

  function render() {
    const ball = ballStateFor(clip, currentTime);
    drawVideo(currentTime);
    drawSideView(currentTime, ball);
    drawTopView(currentTime, ball);
    drawTelemetryChart(currentTime);
    drawAudioStrip(currentTime);

    let ph = "подход";
    if (currentTime >= clip.tTakeoff && currentTime < clip.tHit) ph = "прыжок";
    else if (currentTime >= clip.tHit && currentTime < clip.tBounce) ph = "полёт";
    else if (currentTime >= clip.tBounce) ph = "отскок · IN";

    const liveKmh = Math.round(ball.v);
    const liveMs = (ball.v / 3.6).toFixed(1);
    const showKmh = currentTime < clip.tHit ? clip.v0Kmh : liveKmh;
    const showMs = currentTime < clip.tHit ? (clip.v0Kmh / 3.6).toFixed(1) : liveMs;

    hudLiveKmh.textContent = String(showKmh);
    hudLiveMs.textContent = `${showMs} м/с · пик ${clip.v0Kmh}`;
    mPhase.textContent = ph;
    mHeight.textContent = `${ball.z.toFixed(2)} м`;
    mDist.textContent = `${ball.x >= 0 ? "+" : ""}${ball.x.toFixed(2)} м`;
    mSpeed.textContent = `${showKmh} км/ч`;
    mSpeedMs.textContent = `${showMs} м/с`;
    timeText.textContent = `00:${currentTime.toFixed(3).padStart(6, "0")}`;
    hudSpeed.textContent = `${speed}× · 00:${currentTime.toFixed(3).padStart(6, "0")}`;
    timeSlider.value = currentTime.toFixed(3);

    phaseChipsEl.querySelectorAll(".chip").forEach((ch) => {
      ch.classList.toggle("active", Math.abs(currentTime - parseFloat(ch.dataset.t)) < 0.04);
    });
    techCardsEl.querySelectorAll(".tech-card").forEach((card) => {
      const s = parseFloat(card.dataset.start), e = parseFloat(card.dataset.end);
      card.classList.toggle("active", currentTime >= s && currentTime <= e);
    });
  }

  async function setPlaying(next) {
    isPlaying = next;
    playBtn.textContent = isPlaying ? "Пауза" : "Старт";
    playAnchorPerfMs = performance.now();
    playAnchorTime = currentTime;

    if (isPlaying) {
      unlockAudioSync();
      const ok = await ensureClipAudio(activeClipId);
      if (!isPlaying) return;
      playAnchorPerfMs = performance.now();
      playAnchorTime = currentTime;
      if (ok && soundEnabled) startAudioAt(currentTime);
    } else {
      stopAudio();
    }
    updateSoundHud();
  }

  function seekTo(t, keepPlaying) {
    currentTime = Math.max(clip.tMin, Math.min(clip.tMax, t));
    playAnchorPerfMs = performance.now();
    playAnchorTime = currentTime;
    if (keepPlaying && isPlaying) startAudioAt(currentTime);
    else if (!keepPlaying && isPlaying) setPlaying(false);
    render();
  }

  function switchClip(cid) {
    if (!CLIPS[cid] || cid === activeClipId) return;
    stopAudio();
    isPlaying = false;
    playBtn.textContent = "Старт";
    activeClipId = cid;
    clip = CLIPS[cid];
    currentTime = clip.tDefault;
    playAnchorPerfMs = performance.now();
    playAnchorTime = currentTime;
    clipBtns.forEach((b) => b.classList.toggle("active", b.dataset.clip === cid));
    loadClipSheets(cid);
    rebuildClipUi();
    updateSoundHud();
    render();
  }

  function tick() {
    if (isPlaying) {
      if (audioSource && audioCtx && audioCtx.state === "running") {
        currentTime = audioAnchorVideoTime + (audioCtx.currentTime - audioAnchorCtxTime) * speed;
      } else {
        currentTime = playAnchorTime + ((performance.now() - playAnchorPerfMs) / 1000) * speed;
      }
      if (currentTime >= clip.tMax) {
        currentTime = clip.tMin;
        playAnchorPerfMs = performance.now();
        playAnchorTime = clip.tMin;
        if (soundEnabled && audioUnlocked) startAudioAt(clip.tMin);
      }
    }
    render();
    requestAnimationFrame(tick);
  }

  function bindScrub(el, padL, padR) {
    let active = false;
    const calc = (cx) => {
      const rect = el.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (cx - rect.left - padL) / Math.max(1, rect.width - padL - padR)));
      seekTo(clip.tMin + ratio * (clip.tMax - clip.tMin), false);
    };
    el.addEventListener("pointerdown", (e) => {
      active = true;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      calc(e.clientX);
    });
    el.addEventListener("pointermove", (e) => { if (active) calc(e.clientX); });
    el.addEventListener("pointerup", () => { active = false; });
    el.addEventListener("pointercancel", () => { active = false; });
  }

  clipBtns.forEach((b) => b.addEventListener("click", () => switchClip(b.dataset.clip)));
  playBtn.addEventListener("click", () => setPlaying(!isPlaying));
  videoWrap.addEventListener("click", () => setPlaying(!isPlaying));
  stepBackBtn.addEventListener("click", () => seekTo(currentTime - 1 / ((BUNDLE[activeClipId] && BUNDLE[activeClipId].fps) || 30), false));
  stepFwdBtn.addEventListener("click", () => seekTo(currentTime + 1 / ((BUNDLE[activeClipId] && BUNDLE[activeClipId].fps) || 30), false));

  replayBtn.addEventListener("click", () => {
    currentTime = clip.tReplay;
    playAnchorPerfMs = performance.now();
    playAnchorTime = currentTime;
    setPlaying(true);
  });

  soundBtn.addEventListener("click", async () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? "Звук" : "Без зв.";
    soundBtn.classList.toggle("sound-on", soundEnabled);
    if (soundEnabled) {
      unlockAudioSync();
      const ok = await ensureClipAudio(activeClipId);
      if (ok && isPlaying) startAudioAt(currentTime);
    } else {
      stopAudio();
      playAnchorPerfMs = performance.now();
      playAnchorTime = currentTime;
    }
    updateSoundHud();
  });

  volSlider.addEventListener("input", (e) => {
    volume = parseFloat(e.target.value);
    if (gainNode && audioCtx) gainNode.gain.setValueAtTime(soundEnabled ? volume : 0, audioCtx.currentTime);
    if (activeFallbackEl) activeFallbackEl.volume = soundEnabled ? volume : 0;
  });

  csvBtn.addEventListener("click", () => {
    const rows = ["time_s,x_from_net_m,y_lateral_m,height_m,speed_kmh,speed_ms"];
    const step = 0.02;
    for (let ts = clip.tMin; ts <= clip.tMax + 1e-6; ts += step) {
      const b = ballStateFor(clip, ts);
      rows.push(`${ts.toFixed(3)},${b.x.toFixed(2)},${b.y.toFixed(2)},${b.z.toFixed(2)},${b.v.toFixed(1)},${(b.v / 3.6).toFixed(2)}`);
    }
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `volley_${clip.id}_telemetry.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  timeSlider.addEventListener("input", (e) => seekTo(parseFloat(e.target.value), false));
  bindScrub(audioStripWrap, 0, 0);
  bindScrub(chartWrap, 38, 38);

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      speed = parseFloat(btn.dataset.speed);
      speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
      playAnchorPerfMs = performance.now();
      playAnchorTime = currentTime;
      if (isPlaying && soundEnabled && audioUnlocked) startAudioAt(currentTime);
      updateSoundHud();
      render();
    });
  });

  mobTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tabTarget;
      mobTabs.forEach((t) => t.classList.toggle("active", t === tab));
      mobPanels.forEach((p) => p.classList.toggle("is-active", p.dataset.tab === target));
      render();
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") { e.preventDefault(); setPlaying(!isPlaying); }
    else if (e.code === "ArrowRight") { e.preventDefault(); stepFwdBtn.click(); }
    else if (e.code === "ArrowLeft") { e.preventDefault(); stepBackBtn.click(); }
  });
  window.addEventListener("resize", render);

  window.onload = () => {
    loadClipSheets("v1");
    loadClipSheets("v2");
    rebuildClipUi();
    updateSoundHud();
    render();
    requestAnimationFrame(tick);
  };
})();
