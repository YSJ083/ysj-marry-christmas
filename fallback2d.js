(function () {
  'use strict';

  // Immediately hide pure-CSS no-JS guard since JS IS running!
  try {
    var ng = document.getElementById('nojs-guard');
    if (ng && ng.parentNode) ng.parentNode.removeChild(ng);
  } catch (e) {}

  window.__XMAS_BOOTED__ = false;
  window.__ES5_RUNNING__ = false;

  function startES5Fallback() {
    if (window.__ES5_RUNNING__) return;
    window.__ES5_RUNNING__ = true;
    window.__XMAS_BOOTED__ = true;

    try {
      var bl = document.getElementById('boot-loader');
      if (bl && bl.parentNode) bl.parentNode.removeChild(bl);
    } catch (e) {}

    var container = document.getElementById('stage');
    if (!container) return;
    var ASSETS = window.__BLENDER_ASSETS__ || {};
    var ASSET_URLS = window.__BLENDER_ASSET_URLS__ || {};

    container.innerHTML = '';
    var canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'pointer';
    container.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    function loadImg(b64, url) {
      var img = new Image();
      img._ready = false;
      img.onload = function () { img._ready = true; };
      if (b64) img.src = 'data:image/png;base64,' + b64;
      else if (url) img.src = url;
      return img;
    }
    var imgSnow = loadImg(ASSETS.cycles_snowflake_sprite, ASSET_URLS.cycles_snowflake_sprite);
    var imgLeaf = loadImg(ASSETS.cycles_pink_leaf_sprite, ASSET_URLS.cycles_pink_leaf_sprite);

    var seed = 20261225;
    function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    function randRange(a, b) { return a + (b - a) * rand(); }
    function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function smoothstep(e0, e1, x) { var t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
    function easeOutCubic(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3); }
    function easeInOutCubic(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    var ac = null, master = null, sndOn = true;
    function ensureAudio() {
      try {
        if (!ac) {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ac = new AC();
          master = ac.createGain();
          master.gain.value = sndOn ? 0.28 : 0.0;
          master.connect(ac.destination);
        }
        if (ac.state === 'suspended') ac.resume();
        return ac;
      } catch (e) { return null; }
    }
    function playChime(isPink) {
      if (!sndOn) return;
      var c = ensureAudio();
      if (!c) return;
      var notes = isPink ? [1318, 1046, 1568, 1975] : [523, 659, 784, 1046, 1318];
      for (var i = 0; i < notes.length; i++) {
        (function (freq, delay) {
          try {
            var now = c.currentTime + delay;
            var o = c.createOscillator();
            var g = c.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(freq, now);
            g.gain.setValueAtTime(0.0001, now);
            g.gain.exponentialRampToValueAtTime(0.1, now + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);
            o.connect(g); g.connect(master);
            o.start(now); o.stop(now + 2.1);
          } catch (e) {}
        })(notes[i], i * 0.11);
      }
    }

    var W = 1, H = 1, DPR = 1;
    function resize() {
      var w = Math.max(1, container.clientWidth || window.innerWidth || 390);
      var h = Math.max(1, container.clientHeight || window.innerHeight || 844);
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      if (w !== W || h !== H) {
        W = w; H = h;
        canvas.width = Math.round(W * DPR);
        canvas.height = Math.round(H * DPR);
      }
    }
    resize();
    window.addEventListener('resize', resize);

    var TREE_BASE_Y = -2.45, TREE_H = 5.55, TREE_MAX_R = 2.38;
    var treePts = [];
    var i;
    for (i = 0; i < 2000; i++) {
      var isSpire = i >= 1840;
      var t = isSpire ? lerp(0.84, 1.0, (i - 1840) / 160) : clamp(1 - Math.sqrt(1 - rand() * 0.985), 0, 0.94);
      var tierF = t * 15, inTier = tierF - Math.floor(tierF);
      var flare = isSpire ? 0.92 : (0.68 + 0.44 * Math.pow(1 - inTier, 0.55));
      var r = TREE_MAX_R * Math.pow(Math.max(1 - t, 0), 0.85) * flare * (isSpire ? randRange(0.2, 1.0) : (0.28 + 0.72 * Math.pow(rand(), 0.5)));
      var ang = rand() * Math.PI * 2;
      var scAng = ang + randRange(-1.1, 1.1), scR = randRange(2.4, 6.6);
      treePts.push({
        t: t, ang: ang,
        x: Math.cos(ang) * r,
        y: TREE_BASE_Y + t * TREE_H - (isSpire ? 0 : 0.22 * (1 - 0.5 * t)),
        z: Math.sin(ang) * r,
        sz: isSpire ? randRange(2.0, 4.2) : randRange(2.2, 6.2) * (1.05 - 0.45 * t),
        phase: rand() * Math.PI * 2,
        kind: rand(),
        isBauble: (i % 36 === 0) && !isSpire,
        scX: Math.cos(scAng) * scR, scY: randRange(-2.2, 3.0), scZ: Math.sin(scAng) * scR
      });
    }

    // Twinkling midnight sky stars
    var stars = [];
    for (i = 0; i < 150; i++) {
      stars.push({
        x: rand(), y: rand() * 0.85,
        r: rand() < 0.22 ? randRange(2.2, 4.0) : randRange(0.7, 1.6),
        cross: rand() < 0.22,
        phase: rand() * Math.PI * 2,
        spd: randRange(1.2, 3.0)
      });
    }

    // Abundant 3-layer photographic snowfall
    var snow = [];
    for (i = 0; i < 440; i++) {
      var lr = rand();
      var kind = lr < 0.18 ? 0 : (lr < 0.62 ? 1 : 2); // 0=fg bokeh, 1=mid crystal, 2=bg soft bokeh
      snow.push({
        x: rand(), y: rand(),
        r: kind === 0 ? randRange(7.0, 15.0) : (kind === 1 ? randRange(6.0, 14.0) : randRange(2.2, 5.8)),
        spd: kind === 0 ? randRange(0.055, 0.095) : (kind === 1 ? randRange(0.032, 0.068) : randRange(0.018, 0.042)),
        sway: randRange(0.015, 0.045),
        phase: rand() * Math.PI * 2,
        alpha: kind === 0 ? randRange(0.14, 0.28) : (kind === 1 ? randRange(0.38, 0.78) : randRange(0.18, 0.44)),
        kind: kind
      });
    }

    // Sparkling snow-ripple floor points
    var floorPts = [];
    for (i = 0; i < 360; i++) {
      var ringRoll = rand();
      var fr = ringRoll < 0.25 ? 2.3 + randRange(-0.15, 0.15) : (ringRoll < 0.45 ? 3.5 + randRange(-0.18, 0.18) : Math.pow(rand(), 0.72) * 4.8);
      var fa = rand() * Math.PI * 2;
      floorPts.push({
        x: Math.cos(fa) * fr,
        y: TREE_BASE_Y - 0.18,
        z: Math.sin(fa) * fr,
        rad: fr,
        phase: rand() * Math.PI * 2,
        sz: randRange(1.4, 3.4)
      });
    }

    var state = 'IDLE', seqTime = 0, morphTime = 0, totalTime = 0, burstMode = -1;
    var camYaw = 0, targetYaw = 0, camDist = 6.2, targetDist = 6.2, camLookY = 0.2, targetLookY = 0.2;
    var isDown = false, moved = false, dx0 = 0, dy0 = 0, lx = 0;

    function openGift() {
      if (state !== 'IDLE') return;
      ensureAudio(); playChime(false);
      state = 'WHITE'; seqTime = 0; morphTime = 0;
    }
    function toPink() { ensureAudio(); playChime(true); burstMode = (burstMode + 1) % 12; state = 'TO_PINK'; morphTime = 0; }
    function toWhite() { ensureAudio(); playChime(false); burstMode = (burstMode + 1) % 12; state = 'TO_WHITE'; morphTime = 0; }
    function replay() { state = 'IDLE'; seqTime = 0; morphTime = 0; targetYaw = 0; }

    var btnReplay = document.getElementById('btn-replay');
    if (btnReplay) btnReplay.onclick = replay;

    function onStart(x, y) { ensureAudio(); isDown = true; moved = false; dx0 = lx = x; dy0 = y; }
    function onMove(x, y) {
      if (!isDown) return;
      if (Math.sqrt((x - dx0) * (x - dx0) + (y - dy0) * (y - dy0)) > 8) moved = true;
      if (state !== 'IDLE') targetYaw -= (x - lx) * 0.006;
      lx = x;
    }
    function onEnd() {
      if (isDown && !moved) {
        if (state === 'IDLE') openGift();
        else if (state === 'WHITE' && seqTime >= 10.8) toPink();
        else if (state === 'TO_PINK' && morphTime >= 5.0) toWhite();
        else if (state === 'TO_WHITE' && morphTime >= 5.0) toPink();
      }
      isDown = false;
    }

    canvas.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) onStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener('touchend', function () { onEnd(); }, { passive: true });
    canvas.addEventListener('mousedown', function (e) { onStart(e.clientX, e.clientY); });
    window.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY); });
    window.addEventListener('mouseup', function () { onEnd(); });

    window.__whiteXmas = {
      open: openGift,
      replay: replay,
      seek: function (t) { state = 'WHITE'; seqTime = t; },
      seekPink: function (mt) { state = 'TO_PINK'; seqTime = 14.5; morphTime = mt; },
      getState: function () { return { state: state, seqTime: seqTime, morphTime: morphTime, isMobile: true, fallback2D: true }; }
    };

    function project(x, y, z) {
      var cy = Math.cos(camYaw), sy = Math.sin(camYaw);
      var rx = x * cy - z * sy;
      var rz = x * sy + z * cy;
      var dy = y - camLookY;
      var dz = camDist - rz;
      if (dz <= 0.3) return null;
      var focal = Math.min(W, H) * (W < H ? 1.50 : 1.12);
      return { sx: W * 0.5 + (rx * focal) / dz, sy: H * 0.52 - (dy * focal) / dz, sc: focal / dz, depth: dz };
    }

    function drawSilkBow(cx, cy, sc, pinkMix, alpha) {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = alpha;
      var earW = sc * 0.52, earH = sc * 0.22, tailLen = sc * 1.05;
      var cMain = pinkMix > 0.5 ? '#ffb4d8' : '#f4fbff';
      var cEdge = pinkMix > 0.5 ? '#ff7ab8' : '#b8e0ff';
      var cSatin = pinkMix > 0.5 ? '#ffe6f3' : '#ffffff';
      var sgns = [-1, 1], s;
      for (s = 0; s < 2; s++) {
        var sgn = sgns[s];
        ctx.beginPath();
        ctx.moveTo(sgn * sc * 0.03, sc * 0.02);
        ctx.quadraticCurveTo(sgn * sc * 0.22, tailLen * 0.45, sgn * sc * 0.42, tailLen);
        ctx.lineTo(sgn * sc * 0.33, tailLen * 0.90);
        ctx.lineTo(sgn * sc * 0.26, tailLen * 0.98);
        ctx.quadraticCurveTo(sgn * sc * 0.13, tailLen * 0.45, 0, sc * 0.04);
        ctx.closePath();
        var tg = ctx.createLinearGradient(0, 0, sgn * sc * 0.4, tailLen);
        tg.addColorStop(0, cSatin); tg.addColorStop(0.5, cMain); tg.addColorStop(1, cEdge);
        ctx.fillStyle = tg; ctx.fill();
      }
      ctx.shadowColor = pinkMix > 0.5 ? 'rgba(255,140,200,0.65)' : 'rgba(180,228,255,0.65)';
      ctx.shadowBlur = sc * 0.14;
      for (s = 0; s < 2; s++) {
        var sg = sgns[s];
        ctx.beginPath(); ctx.ellipse(sg * earW * 0.50, earH * 0.35, earW * 0.42, earH * 0.46, sg * 0.22, 0, Math.PI * 2); ctx.fillStyle = cEdge; ctx.fill();
        ctx.beginPath(); ctx.ellipse(sg * earW * 0.54, -earH * 0.14, earW * 0.50, earH * 0.60, -sg * 0.20, 0, Math.PI * 2); ctx.fillStyle = cMain; ctx.fill();
        ctx.beginPath(); ctx.ellipse(sg * earW * 0.34, -earH * 0.08, earW * 0.28, earH * 0.28, -sg * 0.14, 0, Math.PI * 2); ctx.fillStyle = cSatin; ctx.fill();
      }
      ctx.beginPath(); ctx.arc(0, 0, sc * 0.08, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.restore();
    }

    function drawGiftBox(t, openT, pinkMix, gx, gy, gz, gScale, isHero) {
      var bob = isHero ? Math.sin(t * 1.6) * 0.05 : 0;
      var descend = (!isHero || state === 'IDLE') ? 0 : easeInOutCubic(smoothstep(3.4, 6.0, openT));
      var boxY = isHero ? lerp(bob, TREE_BASE_Y - 0.08, descend) : gy;
      var boxSc = isHero ? lerp(1.0, 0.42, descend) : gScale;
      var p = project(gx, boxY, gz);
      if (!p) return;
      var sz = p.sc * 0.85 * boxSc;
      var lift = (!isHero || state === 'IDLE') ? 0 : easeOutCubic(clamp((openT - 0.2) / 0.8, 0, 1));
      var slide = (!isHero || state === 'IDLE') ? 0 : easeInOutCubic(clamp((openT - 0.6) / 1.2, 0, 1));
      ctx.save();
      ctx.translate(p.sx, p.sy);
      var bw = sz, bh = sz * 0.82;
      var grad = ctx.createLinearGradient(-bw * 0.5, -bh * 0.5, bw * 0.5, bh * 0.5);
      grad.addColorStop(0, pinkMix > 0.5 ? '#ffe0f0' : '#f2f7ff');
      grad.addColorStop(1, pinkMix > 0.5 ? '#e896be' : '#b8c9e0');
      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-bw * 0.5, -bh * 0.35, bw, bh);
      ctx.strokeRect(-bw * 0.5, -bh * 0.35, bw, bh);
      if (lift > 0.05) {
        ctx.fillStyle = '#121622';
        ctx.beginPath(); ctx.ellipse(0, -bh * 0.35, bw * 0.46, bh * 0.14, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-bw * 0.09, -bh * 0.35, bw * 0.18, bh);
      ctx.save();
      ctx.translate(-slide * bw * 0.72, -bh * 0.35 - lift * bh * 0.75);
      ctx.rotate(-slide * 0.45);
      ctx.fillStyle = pinkMix > 0.5 ? '#ffeaf5' : '#f8fbff';
      ctx.fillRect(-bw * 0.54, -bh * 0.20, bw * 1.08, bh * 0.24);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-bw * 0.095, -bh * 0.20, bw * 0.19, bh * 0.24);
      ctx.beginPath();
      ctx.ellipse(-bw * 0.18, -bh * 0.27, bw * 0.18, bh * 0.11, -0.3, 0, Math.PI * 2);
      ctx.ellipse(bw * 0.18, -bh * 0.27, bw * 0.18, bh * 0.11, 0.3, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.restore();
      ctx.restore();
    }

    var lastTs = null;
    function frame(now) {
      requestAnimationFrame(frame);
      resize();
      var dt = lastTs === null ? 0.016 : clamp((now - lastTs) * 0.001, 0, 0.05);
      lastTs = now;
      totalTime += dt;
      if (state === 'WHITE') seqTime += dt;
      else if (state === 'TO_PINK' || state === 'TO_WHITE') { seqTime += dt; morphTime += dt; }

      var isPortrait = W < H;
      var giftD = isPortrait ? 6.4 : 5.2;
      var treeD = isPortrait ? 13.8 : 10.6;
      if (state === 'IDLE') { targetDist = giftD; targetLookY = 0.0; }
      else {
        var z = easeInOutCubic(smoothstep(2.8, 8.6, seqTime));
        targetDist = lerp(giftD, treeD, z);
        targetLookY = lerp(0.0, 0.38, z);
      }
      camYaw = lerp(camYaw, targetYaw, 1 - Math.exp(-dt * 6));
      camDist = lerp(camDist, targetDist, 1 - Math.exp(-dt * 4));
      camLookY = lerp(camLookY, targetLookY, 1 - Math.exp(-dt * 4));

      var scatter = 0, pinkMix = 0, bowVis = 0;
      if (state === 'WHITE') {
        bowVis = smoothstep(11.3, 12.8, seqTime);
      } else if (state === 'TO_PINK') {
        var eO = easeOutCubic(clamp(morphTime / 1.7, 0, 1));
        var gB = easeInOutCubic(clamp((morphTime - 1.85) / 2.6, 0, 1));
        scatter = eO * (1 - gB);
        pinkMix = smoothstep(0.35, 2.35, morphTime);
        bowVis = Math.max(1 - smoothstep(0, 0.85, morphTime), smoothstep(3.9, 5.2, morphTime));
      } else if (state === 'TO_WHITE') {
        var eO2 = easeOutCubic(clamp(morphTime / 1.7, 0, 1));
        var gB2 = easeInOutCubic(clamp((morphTime - 1.85) / 2.6, 0, 1));
        scatter = eO2 * (1 - gB2);
        pinkMix = 1 - smoothstep(0.35, 2.35, morphTime);
        bowVis = Math.max(1 - smoothstep(0, 0.85, morphTime), smoothstep(3.9, 5.2, morphTime));
      }

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      if (state === 'IDLE') {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, W, H);
      } else {
        var skyG = ctx.createLinearGradient(0, 0, 0, H);
        if (pinkMix > 0.5) {
          skyG.addColorStop(0, '#14081a');
          skyG.addColorStop(0.58, '#2b1026');
          skyG.addColorStop(0.76, '#3a1b2d');
          skyG.addColorStop(1, '#1a0a18');
        } else {
          skyG.addColorStop(0, '#061022');
          skyG.addColorStop(0.58, '#0f2340');
          skyG.addColorStop(0.76, '#1f3650');
          skyG.addColorStop(1, '#081528');
        }
        ctx.fillStyle = skyG;
        ctx.fillRect(0, 0, W, H);
      }

      // 1. Crisp twinkling midnight stars
      for (i = 0; i < stars.length; i++) {
        var st = stars[i];
        var tw = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(totalTime * st.spd + st.phase), 2.2);
        var stx = st.x * W, sty = st.y * H;
        ctx.save();
        ctx.globalAlpha = tw * 0.85;
        ctx.fillStyle = pinkMix > 0.5 ? '#ffe4f2' : '#e6f5ff';
        if (st.cross) {
          ctx.fillRect(stx - st.r * 1.4, sty - 0.5, st.r * 2.8, 1.0);
          ctx.fillRect(stx - 0.5, sty - st.r * 1.4, 1.0, st.r * 2.8);
        }
        ctx.beginPath(); ctx.arc(stx, sty, st.r * 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Occasional delicate shooting star
      var mCyc = (totalTime * 0.16) % 1.0;
      if (mCyc < 0.18) {
        var mp = mCyc / 0.18;
        var mx0 = W * 0.14 + mp * W * 0.26, my0 = H * 0.10 + mp * H * 0.14;
        var mA = Math.sin(mp * Math.PI) * 0.85;
        ctx.save();
        var mg = ctx.createLinearGradient(mx0, my0, mx0 - 65, my0 - 34);
        mg.addColorStop(0, pinkMix > 0.5 ? 'rgba(255,220,242,' + mA + ')' : 'rgba(225,246,255,' + mA + ')');
        mg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.strokeStyle = mg; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(mx0, my0); ctx.lineTo(mx0 - 65, my0 - 34); ctx.stroke();
        ctx.restore();
      }

      // [Feature C] Distant soft out-of-focus fairy-light garlands along left & right horizon
      (function drawDistantGarlands() {
        var hy = H * 0.66;
        var gSpan = isPortrait ? 0.30 : 0.34;
        var sides = [0, 1], si, k;
        for (si = 0; si < 2; si++) {
          var sx0 = si === 0 ? 0 : W * (1.0 - gSpan);
          var sx1 = si === 0 ? W * gSpan : W;
          for (k = 0; k < 10; k++) {
            var u = (k + 0.5) / 10;
            var gx = lerp(sx0, sx1, u);
            var gy = hy - Math.sin(u * Math.PI) * -22 - (si === 0 ? (1 - u) * 24 : u * 24);
            var br = 4.5 + (k % 3) * 2.2;
            var twg = 0.45 + 0.55 * Math.sin(totalTime * 1.6 + k * 1.3 + si * 2.1);
            var gg = ctx.createRadialGradient(gx, gy, 0, gx, gy, br);
            gg.addColorStop(0, pinkMix > 0.5 ? 'rgba(255,205,225,' + (0.55 * twg) + ')' : 'rgba(255,236,195,' + (0.55 * twg) + ')');
            gg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gg;
            ctx.beginPath(); ctx.arc(gx, gy, br, 0, Math.PI * 2); ctx.fill();
          }
        }
      })();

      // [Feature B] Soft Mirror Snow-Lake Shimmer beneath the tree
      if (state !== 'IDLE') {
        var lkP = project(0, TREE_BASE_Y - 0.18, 0);
        if (lkP) {
          var lkA = smoothstep(5.0, 8.2, seqTime);
          if (lkA > 0.01) {
            ctx.save();
            ctx.globalAlpha = lkA * 0.42;
            var lkg = ctx.createRadialGradient(lkP.sx, lkP.sy + 18, 4, lkP.sx, lkP.sy + 18, W * 0.44);
            lkg.addColorStop(0, pinkMix > 0.5 ? 'rgba(255,150,205,0.65)' : 'rgba(170,220,255,0.65)');
            lkg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = lkg;
            ctx.beginPath(); ctx.ellipse(lkP.sx, lkP.sy + 18, W * 0.44, H * 0.10, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
        }
      }

      // 2. Background & mid-ground snowfall
      for (i = 0; i < snow.length; i++) {
        var s = snow[i];
        var sy = ((s.y + totalTime * s.spd) % 1.14 - 0.07) * H;
        var sx = ((s.x + Math.sin(totalTime * 0.65 + s.phase) * s.sway + totalTime * 0.01) % 1.0 + 1.0) % 1.0 * W;
        ctx.save();
        ctx.globalAlpha = s.alpha;
        if (s.kind !== 1) {
          var g = ctx.createRadialGradient(sx, sy, 0, sx, sy, s.r);
          g.addColorStop(0, pinkMix > 0.5 ? 'rgba(255,215,235,0.92)' : 'rgba(235,246,255,0.92)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(sx, sy, s.r, 0, Math.PI * 2); ctx.fill();
        } else {
          var sprite = pinkMix > 0.5 ? imgLeaf : imgSnow;
          if (sprite && sprite._ready) {
            ctx.translate(sx, sy); ctx.rotate(totalTime * 0.65 + s.phase);
            ctx.drawImage(sprite, -s.r, -s.r, s.r * 2, s.r * 2);
          } else {
            ctx.fillStyle = pinkMix > 0.5 ? '#ffb0d6' : '#e8f5ff';
            ctx.beginPath(); ctx.arc(sx, sy, s.r * 0.35, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();
      }

      // 3. Sparkling snow-ripple floor + miniature gifts when tree is forming
      if (state !== 'IDLE') {
        var flA = smoothstep(5.4, 8.2, seqTime);
        if (flA > 0.01) {
          for (i = 0; i < floorPts.length; i++) {
            var fp0 = floorPts[i];
            var fpr = project(fp0.x, fp0.y, fp0.z);
            if (!fpr) continue;
            var ftw = 0.5 + 0.5 * Math.sin(totalTime * 2.1 + fp0.phase);
            ctx.fillStyle = pinkMix > 0.5
              ? 'rgba(255, 175, 215, ' + (flA * ftw * 0.65) + ')'
              : 'rgba(200, 232, 255, ' + (flA * ftw * 0.65) + ')';
            ctx.beginPath(); ctx.arc(fpr.sx, fpr.sy, fp0.sz * (fpr.sc / 140), 0, Math.PI * 2); ctx.fill();
          }
          var mgA = smoothstep(9.0, 11.4, seqTime);
          if (mgA > 0.05) {
            drawGiftBox(totalTime, seqTime, pinkMix, -1.65, TREE_BASE_Y - 0.08, 1.25, 0.30 * mgA, false);
            drawGiftBox(totalTime, seqTime, pinkMix,  1.55, TREE_BASE_Y - 0.06, 1.38, 0.35 * mgA, false);
          }
        }
      }

      // Hero gift box
      drawGiftBox(totalTime, seqTime, pinkMix, 0, 0, 0, 1.0, true);

      if (state !== 'IDLE') {
        var spin = Math.max(0, seqTime - 3.4) * 0.12;
        var cs = Math.cos(spin), ss = Math.sin(spin);
        var treeWave = clamp((seqTime - 5.4) / 5.8, 0, 1.15);
        var pFlight = clamp((seqTime - 1.0) / 10.6, 0, 1);

        var drawList = [];
        for (i = 0; i < treePts.length; i++) {
          var d = treePts[i];
          var lp = state === 'WHITE' ? clamp((treeWave - d.t * 0.88) / 0.24, 0, 1) : 1.0;
          if (lp <= 0.01) continue;
          var e = easeOutCubic(lp);
          var bx = d.x, by = d.y, bz = d.z;
          if (scatter > 0.005) {
            var bm = burstMode < 0 ? 0 : (burstMode % 12);
            var rx0, ry0, rz0;
            if (bm === 0) {
              var sw = scatter * (3.6 + d.t * 2.2);
              var scs = Math.cos(sw), sss = Math.sin(sw);
              var ex = bx + d.scX * scatter * 0.8, ez = bz + d.scZ * scatter * 0.8;
              bx = ex * scs - ez * sss; bz = ex * sss + ez * scs;
              by += (0.8 + d.t * 2.8) * scatter;
            } else if (bm === 1) {
              var sl = Math.sqrt(bx * bx + (by - 0.3) * (by - 0.3) + bz * bz) + 0.01;
              bx = lerp(bx, (bx / sl) * 4.8, scatter);
              by = lerp(by, 0.6 + ((by - 0.3) / sl) * 4.8 - 1.1 * scatter, scatter);
              bz = lerp(bz, (bz / sl) * 4.8, scatter);
            } else if (bm === 2) {
              var ga = (i % 2) * Math.PI + (1 - d.t * 0.7) * 4.2 + morphTime * 1.4;
              var gr = 0.6 + (1 - d.t * 0.7) * 4.6;
              bx = lerp(bx, Math.cos(ga) * gr, scatter);
              bz = lerp(bz, Math.sin(ga) * gr, scatter);
              by = lerp(by, 0.4 + Math.cos(ga) * gr * 0.25, scatter);
            } else if (bm === 3) {
              by += (2.5 + 3.2 * (0.5 + 0.5 * Math.sin(d.phase))) * scatter;
              bx *= 1 + 0.7 * scatter; bz *= 1 + 0.7 * scatter;
            } else if (bm === 4) {
              var ri = Math.min(3, Math.floor(d.t * 4));
              var ra = Math.atan2(bz, bx) + (ri % 2 === 0 ? 1 : -1) * scatter * 2.4;
              var rr4 = 1.6 + ri * 1.25;
              bx = lerp(bx, Math.cos(ra) * rr4, scatter);
              bz = lerp(bz, Math.sin(ra) * rr4, scatter);
              by = lerp(by, TREE_BASE_Y + 0.6 + ri * 1.35, scatter);
            } else if (bm === 5) {
              var sd = (i % 2 === 0) ? 1 : -1;
              var fl = Math.sin(morphTime * 4.4) * 0.4;
              var wr = (0.9 + Math.sin(d.t * Math.PI) * 3.8) * Math.cos(fl);
              bx = lerp(bx, sd * wr, scatter);
              by = lerp(by, -1.2 + d.t * 4.4, scatter);
              bz = lerp(bz, Math.abs(wr) * Math.sin(fl), scatter);
            } else if (bm === 6) {
              var su = (d.t - 0.5) * 9.5;
              bx = lerp(bx, su, scatter);
              by = lerp(by, 0.4 + su * 0.38 + Math.sin(su + morphTime * 3) * 0.6, scatter);
            } else if (bm === 7) {
              var pl = morphTime < 1.0 ? (1 - Math.sin(morphTime * Math.PI) * 0.9) : (1 + scatter * 2.4);
              bx *= pl; bz *= pl; by = lerp(0.4, by, pl);
            } else if (bm === 8) {
              var pr8 = 1.2 + (1 - d.t) * 4.2;
              var pa8 = Math.atan2(bz, bx) + scatter * 1.8;
              bx = lerp(bx, Math.cos(pa8) * pr8, scatter);
              bz = lerp(bz, Math.sin(pa8) * pr8, scatter);
              by = lerp(by, TREE_BASE_Y + 0.1, scatter);
            } else if (bm === 9) {
              var t9 = (i % 2 === 0) ? 0.52 : -0.52;
              var a9 = Math.atan2(bz, bx) + (i % 2 === 0 ? 1 : -1) * morphTime * 2.2;
              var cx9 = Math.cos(a9) * 3.9;
              bx = lerp(bx, cx9 * Math.cos(t9), scatter);
              by = lerp(by, 0.5 + cx9 * Math.sin(t9), scatter);
              bz = lerp(bz, Math.sin(a9) * 2.8, scatter);
            } else if (bm === 10) {
              var ha = (i % 6) * (Math.PI / 3) + morphTime * 0.36;
              var hl = 0.6 + d.t * 4.2;
              bx = lerp(bx, Math.cos(ha) * hl, scatter);
              by = lerp(by, 0.5 + Math.sin(ha) * hl, scatter);
              bz = lerp(bz, 0, scatter);
            } else {
              var wx11 = (d.t - 0.5) * 9.8;
              bx = lerp(bx, wx11, scatter);
              by = lerp(by, 0.5 + Math.sin(wx11 * 0.7 - morphTime * 3) * 1.6, scatter);
            }
            // Frameless naked-eye 3D rush in 2D fallback: ~55% of particles loom straight toward viewer!
            var hPop = ((i * 0.61803398875) % 1 + 1) % 1;
            if (hPop < 0.55) {
              var hLag = ((i * 0.569840291) % 1 + 1) % 1;
              var rush2 = scatter * (0.65 + 0.35 * Math.sin(d.phase + hLag * 3.14));
              var dGoal = lerp(1.1, 4.8, hPop / 0.55);
              var camZ = camDist;
              bz = lerp(bz, camZ - dGoal, rush2 * 0.88);
              bx *= 1.0 + rush2 * 0.45;
              by = lerp(by, camLookY + (by - camLookY) * 1.35, rush2 * 0.65);
            }
          }
          var rx = bx * cs - bz * ss, rz = bx * ss + bz * cs;
          var pr = project(rx, by, rz);
          if (pr) drawList.push({ pr: pr, d: d, e: e });
        }
        drawList.sort(function (a, b) { return b.pr.depth - a.pr.depth; });

        for (i = 0; i < drawList.length; i++) {
          var item = drawList[i];
          var pr1 = item.pr, d1 = item.d;
          var sz = d1.sz * item.e * (pr1.sc / 115);
          if (d1.isBauble) {
            ctx.fillStyle = pinkMix > 0.5 ? '#ffd4e8' : '#e6f4ff';
            ctx.beginPath(); ctx.arc(pr1.sx, pr1.sy, sz * 1.05, 0, Math.PI * 2); ctx.fill();
          } else if (pinkMix > 0.45 && imgLeaf._ready && d1.kind > 0.35) {
            ctx.save(); ctx.translate(pr1.sx, pr1.sy); ctx.rotate(d1.phase + scatter * 2.5);
            ctx.globalAlpha = 0.86;
            ctx.drawImage(imgLeaf, -sz * 1.35, -sz * 1.35, sz * 2.7, sz * 2.7);
            ctx.restore();
          } else {
            var tw1 = 0.65 + 0.35 * Math.sin(totalTime * 2.4 + d1.phase);
            ctx.fillStyle = pinkMix > 0.5
              ? 'rgba(255,' + Math.round(lerp(130, 210, d1.kind)) + ',' + Math.round(lerp(185, 232, d1.kind)) + ',' + (0.85 * tw1) + ')'
              : 'rgba(' + Math.round(lerp(205, 255, d1.kind)) + ',' + Math.round(lerp(228, 255, d1.kind)) + ',255,' + (0.88 * tw1) + ')';
            ctx.beginPath(); ctx.arc(pr1.sx, pr1.sy, Math.max(1.2, sz * 0.72), 0, Math.PI * 2); ctx.fill();
          }
        }

        // Spiral luminous ribbon
        var headU = state === 'WHITE' ? clamp((pFlight - 0.32) / 0.68, 0, 1) : (morphTime < 2.2 ? 1 - smoothstep(0, 0.9, morphTime) : clamp((morphTime - 3.2) / 2.0, 0, 1));
        if (headU > 0.01) {
          ctx.save();
          ctx.beginPath();
          var started = false;
          for (i = 0; i <= 160; i++) {
            var u = (i / 160) * headU;
            var angR = u * Math.PI * 2 * lerp(5.8, 4.4, pinkMix) + spin;
            var rr = TREE_MAX_R * 1.12 * Math.pow(1 - u, 0.85) + 0.08;
            var yy = TREE_BASE_Y + 0.1 + u * (TREE_H + 0.1);
            var prR = project(Math.cos(angR) * rr, yy, Math.sin(angR) * rr);
            if (!prR) continue;
            if (!started) { ctx.moveTo(prR.sx, prR.sy); started = true; }
            else ctx.lineTo(prR.sx, prR.sy);
          }
          ctx.strokeStyle = pinkMix > 0.5 ? 'rgba(255, 200, 230, 0.88)' : 'rgba(225, 245, 255, 0.88)';
          ctx.lineWidth = 2.2;
          ctx.shadowColor = pinkMix > 0.5 ? '#ff7ac2' : '#9edbff';
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.restore();
        }

        // Flying snowflake
        if (state === 'WHITE' && seqTime >= 0.95 && seqTime < 12.6) {
          var dissolve = 1 - smoothstep(11.3, 12.6, seqTime);
          var fx = 0, fy = 0, fz = 0;
          if (pFlight <= 0.32) {
            fy = lerp(-0.1, 1.1, easeOutCubic(pFlight / 0.32));
          } else {
            var u2 = clamp((pFlight - 0.32) / 0.68, 0, 1);
            var ang2 = u2 * Math.PI * 2 * 5.8 + spin;
            var rr2 = TREE_MAX_R * 1.12 * Math.pow(1 - u2, 0.85) + 0.08;
            fx = Math.cos(ang2) * rr2; fy = TREE_BASE_Y + 0.1 + u2 * (TREE_H + 0.1); fz = Math.sin(ang2) * rr2;
          }
          var fp = project(fx, fy, fz);
          if (fp && dissolve > 0.02) {
            var fsz = fp.sc * 0.24 * dissolve;
            ctx.save(); ctx.translate(fp.sx, fp.sy); ctx.rotate(totalTime * 1.4); ctx.globalAlpha = dissolve;
            if (imgSnow._ready) ctx.drawImage(imgSnow, -fsz, -fsz, fsz * 2, fsz * 2);
            else { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, fsz * 0.4, 0, Math.PI * 2); ctx.fill(); }
            ctx.restore();
          }
        }

        // Dainty silk bow topper
        if (bowVis > 0.01) {
          var bp = project(0, TREE_BASE_Y + TREE_H + 0.15, 0);
          if (bp) drawSilkBow(bp.sx, bp.sy, bp.sc * lerp(0.76, 0.64, pinkMix) * easeOutCubic(bowVis), pinkMix, bowVis);
        }
      }
    }
    requestAnimationFrame(frame);
  }

  window.__START_ES5_FALLBACK__ = startES5Fallback;

  // Global error / rejection catch + smart boot watchdog:
  // If Three.js fails to parse (old WeChat X5), throws, or loses WebGL -> ES5 engine takes over automatically!
  // Does NOT prematurely fire while mobile 4G is legitimately downloading assets over HTTP/2!
  window.addEventListener('error', function () {
    if (!window.__XMAS_BOOTED__ && !window.__XMAS_LOADING__) startES5Fallback();
  });
  window.addEventListener('unhandledrejection', function () {
    if (!window.__XMAS_BOOTED__ && !window.__XMAS_LOADING__) startES5Fallback();
  });
  setTimeout(function () {
    if (!window.__XMAS_BOOTED__ && !window.__XMAS_LOADING__) startES5Fallback();
  }, 6000);
  setTimeout(function () {
    if (!window.__XMAS_BOOTED__) startES5Fallback();
  }, 34000);
})();
