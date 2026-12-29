(() => {
  // ---------------- DOM References ----------------
  const bgCanvas = document.getElementById('bgCanvas');
  const parchmentCanvas = document.getElementById('parchmentCanvas');
  const inkCanvas = document.getElementById('inkCanvas');
  const playerCanvas = document.getElementById('playerCanvas');
  const dialCanvas = document.getElementById('dialCanvas');
  const relayPanel = document.getElementById('relayPanel');
  const relay2Panel = document.getElementById('relay2Panel');
  const relay3Panel = document.getElementById('relay3Panel');
  const relay4Panel = document.getElementById('relay4Panel');
  const relay5Panel = document.getElementById('relay5Panel');
  const masterChronoPanel = document.getElementById('masterChronoPanel');
  const studioLevelLabel = document.getElementById('studioLevelLabel');
  const victoryOverlay = document.getElementById('victoryOverlay');
  const victoryTitle = document.getElementById('victoryTitle');
  const victoryScore = document.getElementById('victoryScore');
  const victorySyncPts = document.getElementById('victorySyncPts');
  const victoryTime = document.getElementById('victoryTime');
  const continueLevel2Btn = document.getElementById('continueLevel2Btn');
  const replayLevel1Btn = document.getElementById('replayLevel1Btn');
  const relayCanvas = document.getElementById('relayCanvas');
  const relayStatusBadge = document.getElementById('relayStatusBadge');
  const relayLapReadout = document.getElementById('relayLapReadout');
  const relayLastLap = document.getElementById('relayLastLap');
  const relay2Canvas = document.getElementById('relay2Canvas');
  const relay2StatusBadge = document.getElementById('relay2StatusBadge');
  const relay2LapReadout = document.getElementById('relay2LapReadout');
  const relay2LastLap = document.getElementById('relay2LastLap');
  const relay3Canvas = document.getElementById('relay3Canvas');
  const relay3StatusBadge = document.getElementById('relay3StatusBadge');
  const relay3LapReadout = document.getElementById('relay3LapReadout');
  const relay3LastLap = document.getElementById('relay3LastLap');
  const relay4Canvas = document.getElementById('relay4Canvas');
  const relay4StatusBadge = document.getElementById('relay4StatusBadge');
  const relay4LapReadout = document.getElementById('relay4LapReadout');
  const relay4LastLap = document.getElementById('relay4LastLap');
  const relay5Canvas = document.getElementById('relay5Canvas');
  const relay5StatusBadge = document.getElementById('relay5StatusBadge');
  const relay5LapReadout = document.getElementById('relay5LapReadout');
  const relay5LastLap = document.getElementById('relay5LastLap');
  const r1TimeValue = document.getElementById('r1TimeValue');
  const r2TimeValue = document.getElementById('r2TimeValue');
  const r3TimeValue = document.getElementById('r3TimeValue');
  const r4TimeValue = document.getElementById('r4TimeValue');
  const r5TimeValue = document.getElementById('r5TimeValue');
  const masterChronoCanvas = document.getElementById('masterChronoCanvas');
  const syncStatusBadge = document.getElementById('syncStatusBadge');
  const masterChronoTime = document.getElementById('masterChronoTime');
  const masterChronoMeta = document.getElementById('masterChronoMeta');
  const parchmentFrame = document.getElementById('parchmentFrame');
  const canvasHint = document.getElementById('canvasHint');
  const beatPulseRing = document.getElementById('beatPulseRing');

  const beatOrbsEl = document.getElementById('beatOrbs');
  const beatProgressFill = document.getElementById('beatProgressFill');
  const beatPositionNeedle = document.getElementById('beatPositionNeedle');
  const relaySyncFill = document.getElementById('relaySyncFill');
  const relaySyncCount = document.getElementById('relaySyncCount');
  const relayCountValue = document.getElementById('relayCountValue');
  const barBeatDisplay = document.getElementById('barBeatDisplay');
  const phaseLabel = document.getElementById('phaseLabel');
  const judgementBadge = document.getElementById('judgementBadge');

  const scoreValue = document.getElementById('scoreValue');
  const countdownValue = document.getElementById('countdownValue');
  const frictionStatusBadge = document.getElementById('frictionStatusBadge');
  const syncPointsValue = document.getElementById('syncPointsValue');
  const comboValue = document.getElementById('comboValue');
  const accuracyValue = document.getElementById('accuracyValue');
  const inkFill = document.getElementById('inkFill');
  const elapsedTimeEl = document.getElementById('elapsedTime');

  const playPauseBtn = document.getElementById('playPauseBtn');
  const playPauseIcon = document.getElementById('playPauseIcon');
  const playPauseLabel = document.getElementById('playPauseLabel');
  const syncBeatBtn = document.getElementById('syncBeatBtn');
  const resetBtn = document.getElementById('resetBtn');
  const clearInkBtn = document.getElementById('clearInkBtn');

  const bpmSlider = document.getElementById('bpmSlider');
  const bpmValue = document.getElementById('bpmValue');
  const bpmDown = document.getElementById('bpmDown');
  const bpmUp = document.getElementById('bpmUp');
  const tapTempoBtn = document.getElementById('tapTempoBtn');
  const timeSigSelect = document.getElementById('timeSigSelect');
  const muteBtn = document.getElementById('muteBtn');
  const guidesBtn = document.getElementById('guidesBtn');
  const frictionBtn = document.getElementById('frictionBtn');
  const roomSwitchBtn = document.getElementById('roomSwitchBtn');
  const nibSelect = document.getElementById('nibSelect');
  const swatches = Array.from(document.querySelectorAll('.swatch'));

  const bgCtx = bgCanvas.getContext('2d');
  const parchmentCtx = parchmentCanvas.getContext('2d');
  const inkCtx = inkCanvas.getContext('2d');
  const playerCtx = playerCanvas.getContext('2d');
  const dialCtx = dialCanvas.getContext('2d');
  const relayCtx = relayCanvas.getContext('2d');
  const relay2Ctx = relay2Canvas.getContext('2d');
  const relay3Ctx = relay3Canvas.getContext('2d');
  const relay4Ctx = relay4Canvas.getContext('2d');
  const relay5Ctx = relay5Canvas.getContext('2d');
  const masterChronoCtx = masterChronoCanvas.getContext('2d');

  // ---------------- Studio & Chronograph State ----------------
  const state = {
    running: false,
    bpm: 90,
    beatsPerBar: 4,
    elapsedMs: 0,
    lastFrameTime: 0,
    currentBeatIndex: -1, // total beats elapsed (0-based)
    bar: 1,
    beatInBar: 1,
    beatPhase: 0, // 0..1 within current beat
    audioEnabled: true,
    showGuides: true,
    nib: 'broad',
    inkColor: '#1a1410',
    inkLevel: 100,
    score: 0,
    syncPoints: 0,
    combo: 0,
    totalAccuracySum: 0,
    judgementCount: 0,
    hasDrawn: false,
    tapTimes: [],
    judgementTimer: null,
    syncStatus: 'STANDBY',
    syncClass: 'standby',
    lastSyncTime: 0,
    relayActive: false,
    relayLap: 0,
    relayElapsedMs: 0,
    relayLapDurationMs: 2600,
    relayLastLapMs: null,
    relaySplitLocked: false,
    relaySplitProgress: null,
    relaySplitTimeMs: null,
    relaySplitSynced: false,
    relay2Active: false,
    relay2Lap: 0,
    relay2ElapsedMs: 1650 * 0.2, // staggered 72 deg start
    relay2LapDurationMs: 1650,
    relay2LastLapMs: null,
    relay2SplitLocked: false,
    relay2SplitProgress: null,
    relay2SplitTimeMs: null,
    relay2SplitSynced: false,
    relay3Active: false,
    relay3Lap: 0,
    relay3ElapsedMs: 2150 * 0.4, // staggered 144 deg start
    relay3LapDurationMs: 2150,
    relay3LastLapMs: null,
    relay3SplitLocked: false,
    relay3SplitProgress: null,
    relay3SplitTimeMs: null,
    relay3SplitSynced: false,
    relay4Active: false,
    relay4Lap: 0,
    relay4ElapsedMs: 1350 * 0.6, // staggered 216 deg start
    relay4LapDurationMs: 1350,
    relay4LastLapMs: null,
    relay4SplitLocked: false,
    relay4SplitProgress: null,
    relay4SplitTimeMs: null,
    relay4SplitSynced: false,
    relay5Active: false,
    relay5Lap: 0,
    relay5ElapsedMs: 1900 * 0.8, // staggered 288 deg start
    relay5LapDurationMs: 1900,
    relay5LastLapMs: null,
    relay5SplitLocked: false,
    relay5SplitProgress: null,
    relay5SplitTimeMs: null,
    relay5SplitSynced: false,
    frictionMode: 'normal', // 'normal' | 'high' | 'zero'
    frictionScale: 1,
    level: 1,
    victoryShown: false,
    timeLimitMs: 90000,
    remainingMs: 90000,
    pressureScale: 1,
  };

  let audioCtx = null;

  // ---------------- Ambient Ink-Wash Background ----------------
  const motes = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.4,
    vx: (Math.random() - 0.5) * 0.008,
    vy: -0.004 - Math.random() * 0.008,
    alpha: 0.08 + Math.random() * 0.22,
  }));

  function resizeBackground() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }

  function renderBackground(dt) {
    const w = bgCanvas.width;
    const h = bgCanvas.height;

    const grad = bgCtx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.1, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    grad.addColorStop(0, '#2c231c');
    grad.addColorStop(0.55, '#191411');
    grad.addColorStop(1, '#0c0908');
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, w, h);

    // Subtle ink-wash clouds
    bgCtx.save();
    bgCtx.globalAlpha = 0.08;
    bgCtx.fillStyle = '#000';
    bgCtx.beginPath();
    bgCtx.ellipse(w * 0.14, h * 0.2, w * 0.22, h * 0.18, 0.3, 0, Math.PI * 2);
    bgCtx.ellipse(w * 0.86, h * 0.78, w * 0.25, h * 0.2, -0.25, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();

    // Floating warm dust/ink motes
    for (const m of motes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
      if (m.x < -0.02) m.x = 1.02;
      if (m.x > 1.02) m.x = -0.02;

      bgCtx.fillStyle = `rgba(229, 195, 127, ${m.alpha})`;
      bgCtx.beginPath();
      bgCtx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
      bgCtx.fill();
    }
  }

  // ---------------- Player Movement State ----------------
  const player = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    speed: 280, // px/sec
    radius: 14,
    angle: -Math.PI / 4,
    initialized: false,
    blockedTimer: 0,
    blotCooldown: 0,
  };

  // Moving blotting ink spills with distinct movement patterns
  const inkSpills = [
    { pattern: 'bounce', x: 0.34, y: 0.35, r: 22, vx: 0.06, vy: 0.036, angle: 0, phase: 0 },
    { pattern: 'orbit', cx: 0.64, cy: 0.56, rx: 0.14, ry: 0.16, x: 0.78, y: 0.56, r: 24, speed: 0.95, angle: 1.2, phase: 0 },
    { pattern: 'wave', baseY: 0.28, ampY: 0.08, x: 0.5, y: 0.28, r: 19, vx: 0.075, angle: 2.4, phase: 0 },
    { pattern: 'vertical', baseX: 0.42, x: 0.42, y: 0.72, r: 20, vy: 0.08, angle: 0.7, phase: 1.1 },
    // Guarding relay locations on the left & Master Chronograph on the right
    { pattern: 'orbit', cx: 0.19, cy: 0.32, rx: 0.08, ry: 0.14, x: 0.27, y: 0.32, r: 17, speed: -1.35, angle: 2.1, phase: 0.5 },
    { pattern: 'orbit', cx: 0.84, cy: 0.26, rx: 0.09, ry: 0.11, x: 0.75, y: 0.26, r: 16, speed: 1.25, angle: 0.4, phase: 1.4 },
  ];

  function updateAndDrawInkSpills(ctx, w, h, dt) {
    const moveScale = state.running ? state.frictionScale : 0.4;
    ctx.save();
    for (const s of inkSpills) {
      s.phase += dt * moveScale;
      s.angle += dt * 0.65 * moveScale;

      if (s.pattern === 'bounce') {
        s.x += s.vx * dt * moveScale;
        s.y += s.vy * dt * moveScale;
        if (s.x < 0.08 || s.x > 0.92) s.vx *= -1;
        if (s.y < 0.1 || s.y > 0.9) s.vy *= -1;
        s.x = Math.max(0.08, Math.min(0.92, s.x));
        s.y = Math.max(0.1, Math.min(0.9, s.y));
      } else if (s.pattern === 'orbit') {
        s.x = s.cx + Math.cos(s.phase * s.speed) * s.rx;
        s.y = s.cy + Math.sin(s.phase * s.speed) * s.ry;
      } else if (s.pattern === 'wave') {
        s.x += s.vx * dt * moveScale;
        if (s.x < 0.1 || s.x > 0.9) s.vx *= -1;
        s.x = Math.max(0.1, Math.min(0.9, s.x));
        s.y = s.baseY + Math.sin(s.phase * 2.4) * s.ampY;
      } else if (s.pattern === 'vertical') {
        s.y += s.vy * dt * moveScale;
        if (s.y < 0.12 || s.y > 0.88) s.vy *= -1;
        s.y = Math.max(0.12, Math.min(0.88, s.y));
        s.x = s.baseX;
      }

      const px = s.x * w;
      const py = s.y * h;

      // Subtle collision boundary ring
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(168, 51, 36, 0.24)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(px, py, s.r + 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Draw organic blotting ink spill
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(s.angle);
      ctx.fillStyle = s.pattern === 'orbit'
        ? 'rgba(30, 22, 34, 0.78)'
        : s.pattern === 'wave'
          ? 'rgba(20, 32, 42, 0.78)'
          : 'rgba(22, 16, 13, 0.78)';
      ctx.beginPath();
      const lobes = 8;
      for (let i = 0; i <= lobes * 4; i++) {
        const a = (i / (lobes * 4)) * Math.PI * 2;
        const wobble = 1 + 0.18 * Math.sin(a * lobes) + 0.08 * Math.cos(a * 3);
        const rr = s.r * wobble;
        if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(168, 51, 36, 0.38)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  const keys = new Set();
  const MOVE_KEYS = new Set([
    'arrowup', 'arrowdown', 'arrowleft', 'arrowright',
    'w', 'a', 's', 'd',
  ]);

  function getPlayerBounds() {
    const rect = parchmentFrame.getBoundingClientRect();
    const pad = 20 + player.radius; // stay inside the inner manuscript border
    return {
      minX: pad,
      maxX: Math.max(pad, rect.width - pad),
      minY: pad,
      maxY: Math.max(pad, rect.height - pad),
      width: rect.width,
      height: rect.height,
    };
  }

  function clampPlayer() {
    const b = getPlayerBounds();
    player.x = Math.max(b.minX, Math.min(b.maxX, player.x));
    player.y = Math.max(b.minY, Math.min(b.maxY, player.y));
  }

  function updatePlayer(dt) {
    if (player.blotCooldown > 0) player.blotCooldown = Math.max(0, player.blotCooldown - dt);
    if (player.blockedTimer > 0) {
      player.blockedTimer = Math.max(0, player.blockedTimer - dt);
      return;
    }

    let ix = 0;
    let iy = 0;
    if (keys.has('arrowleft') || keys.has('a')) ix -= 1;
    if (keys.has('arrowright') || keys.has('d')) ix += 1;
    if (keys.has('arrowup') || keys.has('w')) iy -= 1;
    if (keys.has('arrowdown') || keys.has('s')) iy += 1;

    if (ix !== 0 && iy !== 0) {
      const inv = Math.SQRT1_2;
      ix *= inv;
      iy *= inv;
    }

    const speedScale = state.frictionMode === 'high'
      ? 0.68
      : state.frictionMode === 'zero'
        ? 1.45
        : 1;
    player.vx = ix * player.speed * speedScale;
    player.vy = iy * player.speed * speedScale;
    player.x += player.vx * dt;
    player.y += player.vy * dt;

    clampPlayer();

    // Check collision with moving blotting ink spills
    if (player.blotCooldown <= 0) {
      const rect = parchmentFrame.getBoundingClientRect();
      for (const s of inkSpills) {
        const sx = s.x * rect.width;
        const sy = s.y * rect.height;
        const dist = Math.hypot(player.x - sx, player.y - sy);
        if (dist < s.r + player.radius * 0.7) {
          player.blockedTimer = 1.1;
          player.blotCooldown = 1.8;
          // Push player gently out of the blot
          const nx = dist > 0.1 ? (player.x - sx) / dist : 1;
          const ny = dist > 0.1 ? (player.y - sy) / dist : 0;
          player.x = sx + nx * (s.r + player.radius + 6);
          player.y = sy + ny * (s.r + player.radius + 6);
          clampPlayer();
          parchmentFrame.classList.add('is-fail-flash');
          showJudgement('INK BLOTTED! BLOCKED', 'off');
          setTimeout(() => {
            parchmentFrame.classList.remove('is-fail-flash');
          }, 320);
          break;
        }
      }
    }

    if (ix !== 0 || iy !== 0) {
      player.angle = Math.atan2(iy, ix);
      if (!state.hasDrawn) {
        state.hasDrawn = true;
        canvasHint.classList.add('is-hidden');
      }
    }
  }

  // Moving ink decorations rendered on the parchment studio in Level 2+
  const inkDecorations = Array.from({ length: 14 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 12 + Math.random() * 26,
    speedX: (Math.random() - 0.5) * 0.08,
    speedY: (Math.random() - 0.5) * 0.06,
    phase: (i / 14) * Math.PI * 2,
    alpha: 0.06 + Math.random() * 0.08,
  }));

  function drawInkDecorations(ctx, w, h, dt) {
    if (state.level < 2) return;
    ctx.save();
    for (const d of inkDecorations) {
      d.x += d.speedX * dt * (state.running ? state.frictionScale : 0.35);
      d.y += d.speedY * dt * (state.running ? state.frictionScale : 0.35);
      d.phase += dt * 1.4;
      if (d.x < -0.08) d.x = 1.08;
      if (d.x > 1.08) d.x = -0.08;
      if (d.y < -0.08) d.y = 1.08;
      if (d.y > 1.08) d.y = -0.08;

      const px = d.x * w;
      const py = d.y * h;
      const r = d.r + Math.sin(d.phase) * 4;

      ctx.strokeStyle = `rgba(38, 28, 20, ${d.alpha})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, r, d.phase, d.phase + Math.PI * 1.45);
      ctx.stroke();

      ctx.fillStyle = `rgba(168, 51, 36, ${d.alpha * 0.5})`;
      ctx.beginPath();
      ctx.arc(px + Math.cos(d.phase) * r, py + Math.sin(d.phase) * r, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPlayer(dt = 0) {
    const rect = parchmentFrame.getBoundingClientRect();
    playerCtx.clearRect(0, 0, rect.width, rect.height);
    drawInkDecorations(playerCtx, rect.width, rect.height, dt);
    updateAndDrawInkSpills(playerCtx, rect.width, rect.height, dt);

    // Beat pulse scale
    const beatPulse = state.running ? Math.max(0, 1 - state.beatPhase * 2.8) : 0;
    const haloRadius = player.radius + 6 + beatPulse * 10;

    playerCtx.save();
    playerCtx.translate(player.x, player.y);

    // Soft rhythmic halo
    playerCtx.beginPath();
    playerCtx.arc(0, 0, haloRadius, 0, Math.PI * 2);
    playerCtx.fillStyle = state.beatInBar === 1 && state.running
      ? `rgba(168, 51, 36, ${0.12 + beatPulse * 0.22})`
      : `rgba(200, 157, 84, ${0.12 + beatPulse * 0.18})`;
    playerCtx.fill();

    // Directional brass & ink calligraphy nib
    playerCtx.rotate(player.angle);
    playerCtx.shadowColor = 'rgba(26, 20, 16, 0.35)';
    playerCtx.shadowBlur = 6;
    playerCtx.shadowOffsetY = 2;

    // Nib body
    playerCtx.beginPath();
    playerCtx.moveTo(player.radius + 4, 0);
    playerCtx.lineTo(-player.radius * 0.7, -player.radius * 0.72);
    playerCtx.lineTo(-player.radius * 0.35, 0);
    playerCtx.lineTo(-player.radius * 0.7, player.radius * 0.72);
    playerCtx.closePath();
    playerCtx.fillStyle = state.inkColor;
    playerCtx.fill();
    playerCtx.lineWidth = 1.6;
    playerCtx.strokeStyle = '#e5c37f';
    playerCtx.stroke();

    // Nib slit / highlight
    playerCtx.shadowColor = 'transparent';
    playerCtx.beginPath();
    playerCtx.moveTo(player.radius + 2, 0);
    playerCtx.lineTo(0, 0);
    playerCtx.strokeStyle = '#f6ebd2';
    playerCtx.lineWidth = 1.2;
    playerCtx.stroke();

    // Center brass eyelet
    playerCtx.beginPath();
    playerCtx.arc(-2, 0, 2.4, 0, Math.PI * 2);
    playerCtx.fillStyle = '#e5c37f';
    playerCtx.fill();

    playerCtx.restore();
  }

  // ---------------- Procedural Parchment & Guide Lines ----------------
  function resizeStudioCanvases() {
    const rect = parchmentFrame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Save existing ink strokes before resize
    let snapshot = null;
    if (inkCanvas.width > 0 && inkCanvas.height > 0 && state.hasDrawn) {
      snapshot = document.createElement('canvas');
      snapshot.width = inkCanvas.width;
      snapshot.height = inkCanvas.height;
      snapshot.getContext('2d').drawImage(inkCanvas, 0, 0);
    }

    parchmentCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    parchmentCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    inkCanvas.width = parchmentCanvas.width;
    inkCanvas.height = parchmentCanvas.height;
    playerCanvas.width = parchmentCanvas.width;
    playerCanvas.height = parchmentCanvas.height;

    parchmentCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    playerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawParchment(rect.width, rect.height);

    if (snapshot) {
      inkCtx.drawImage(snapshot, 0, 0, rect.width, rect.height);
    }

    if (!player.initialized) {
      player.x = rect.width * 0.5;
      player.y = rect.height * 0.5;
      player.initialized = true;
    } else {
      clampPlayer();
    }
    drawPlayer();
  }

  function drawParchment(w, h) {
    // Base warm parchment gradient
    const base = parchmentCtx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    base.addColorStop(0, '#f6ebd2');
    base.addColorStop(0.68, '#ebd9b4');
    base.addColorStop(1, '#cfba8d');
    parchmentCtx.fillStyle = base;
    parchmentCtx.fillRect(0, 0, w, h);

    // Subtle paper grain / fibers
    parchmentCtx.save();
    const grainCount = Math.floor((w * h) / 220);
    for (let i = 0; i < grainCount; i++) {
      const gx = Math.random() * w;
      const gy = Math.random() * h;
      const len = 3 + Math.random() * 14;
      const angle = (Math.random() - 0.5) * 0.5;
      parchmentCtx.strokeStyle = i % 2 === 0
        ? 'rgba(130, 98, 56, 0.045)'
        : 'rgba(255, 248, 232, 0.08)';
      parchmentCtx.lineWidth = 0.8;
      parchmentCtx.beginPath();
      parchmentCtx.moveTo(gx, gy);
      parchmentCtx.lineTo(gx + Math.cos(angle) * len, gy + Math.sin(angle) * len);
      parchmentCtx.stroke();
    }

    // Subtle foxing spots
    for (let i = 0; i < 18; i++) {
      const fx = Math.random() * w;
      const fy = Math.random() * h;
      const fr = 4 + Math.random() * 24;
      const spot = parchmentCtx.createRadialGradient(fx, fy, 0, fx, fy, fr);
      spot.addColorStop(0, 'rgba(139, 98, 50, 0.05)');
      spot.addColorStop(1, 'rgba(139, 98, 50, 0)');
      parchmentCtx.fillStyle = spot;
      parchmentCtx.beginPath();
      parchmentCtx.arc(fx, fy, fr, 0, Math.PI * 2);
      parchmentCtx.fill();
    }
    parchmentCtx.restore();

    // Inner manuscript border frame
    parchmentCtx.save();
    parchmentCtx.strokeStyle = 'rgba(120, 86, 44, 0.28)';
    parchmentCtx.lineWidth = 1;
    parchmentCtx.strokeRect(20, 20, w - 40, h - 40);
    parchmentCtx.restore();

    // Ruled calligraphy guide lines
    if (state.showGuides) {
      drawGuides(w, h);
    }
  }

  function drawGuides(w, h) {
    parchmentCtx.save();
    const topPad = 48;
    const bottomPad = 44;
    const lineHeight = 84;
    const xHeight = 28;
    const ascender = 22;

    for (let y = topPad + ascender; y + 26 < h - bottomPad; y += lineHeight) {
      const ascY = y;
      const waistY = y + ascender;
      const baseY = waistY + xHeight;
      const descY = baseY + 20;

      // Ascender / Descender faint dashed lines
      parchmentCtx.setLineDash([4, 6]);
      parchmentCtx.strokeStyle = 'rgba(110, 82, 50, 0.16)';
      parchmentCtx.lineWidth = 0.8;
      parchmentCtx.beginPath();
      parchmentCtx.moveTo(32, ascY);
      parchmentCtx.lineTo(w - 32, ascY);
      parchmentCtx.moveTo(32, descY);
      parchmentCtx.lineTo(w - 32, descY);
      parchmentCtx.stroke();

      // Waist & Baseline
      parchmentCtx.setLineDash([]);
      parchmentCtx.strokeStyle = 'rgba(120, 88, 52, 0.26)';
      parchmentCtx.lineWidth = 1;
      parchmentCtx.beginPath();
      parchmentCtx.moveTo(32, waistY);
      parchmentCtx.lineTo(w - 32, waistY);
      parchmentCtx.stroke();

      parchmentCtx.strokeStyle = 'rgba(168, 51, 36, 0.24)';
      parchmentCtx.beginPath();
      parchmentCtx.moveTo(32, baseY);
      parchmentCtx.lineTo(w - 32, baseY);
      parchmentCtx.stroke();
    }

    // Light italic slant guides (55 deg feel)
    parchmentCtx.strokeStyle = 'rgba(120, 88, 52, 0.08)';
    parchmentCtx.lineWidth = 0.8;
    const slantOffset = (h - topPad - bottomPad) * 0.42;
    for (let x = -slantOffset; x < w + slantOffset; x += 68) {
      parchmentCtx.beginPath();
      parchmentCtx.moveTo(x + slantOffset, topPad);
      parchmentCtx.lineTo(x, h - bottomPad);
      parchmentCtx.stroke();
    }
    parchmentCtx.restore();
  }

  // ---------------- Web Audio Metronome ----------------
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playBeatClick(isDownbeat) {
    if (!state.audioEnabled) return;
    ensureAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = isDownbeat ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isDownbeat ? 980 : 620, now);
    osc.frequency.exponentialRampToValueAtTime(isDownbeat ? 260 : 180, now + 0.06);

    gain.gain.setValueAtTime(isDownbeat ? 0.22 : 0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  function playSfx(type, pitchIndex = 0) {
    if (!state.audioEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    if (type === 'sync') {
      const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
      const freq = notes[pitchIndex % notes.length];
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.14);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } else if (type === 'fail') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.16);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'switch') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      const up = state.frictionMode === 'zero';
      osc.frequency.setValueAtTime(up ? 280 : 620, now);
      osc.frequency.exponentialRampToValueAtTime(up ? 760 : 240, now + 0.18);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    } else if (type === 'victory') {
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.09;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.48);
      });
    }
  }

  // ---------------- Master Beat Indicator ----------------
  function buildBeatOrbs() {
    beatOrbsEl.innerHTML = '';
    for (let i = 1; i <= state.beatsPerBar; i++) {
      const orb = document.createElement('div');
      orb.className = 'beat-orb' + (i === 1 ? ' is-downbeat' : '');
      const span = document.createElement('span');
      span.textContent = String(i);
      orb.appendChild(span);
      beatOrbsEl.appendChild(orb);
    }
    highlightBeatOrb(state.running ? state.beatInBar : 0);
  }

  function highlightBeatOrb(activeBeat) {
    const orbs = beatOrbsEl.querySelectorAll('.beat-orb');
    orbs.forEach((orb, idx) => {
      orb.classList.toggle('is-active', idx + 1 === activeBeat);
    });
  }

  function triggerBeatVisual(isDownbeat) {
    parchmentFrame.classList.remove('is-beat-flash', 'is-downbeat-flash');
    void parchmentFrame.offsetWidth;
    parchmentFrame.classList.add(isDownbeat ? 'is-downbeat-flash' : 'is-beat-flash');

    beatPulseRing.classList.remove('is-pulsing');
    void beatPulseRing.offsetWidth;
    beatPulseRing.classList.add('is-pulsing');

    // Slight rhythmic ink refill when staying in play
    state.inkLevel = Math.min(100, state.inkLevel + 2.5);
    updateHUD();

    setTimeout(() => {
      parchmentFrame.classList.remove('is-beat-flash', 'is-downbeat-flash');
    }, 150);
  }

  // ---------------- Chronograph Radial Dial ----------------
  function drawChronographDial() {
    const w = dialCanvas.width;
    const h = dialCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(cx, cy) - 6;

    dialCtx.clearRect(0, 0, w, h);

    // Dial face
    const face = dialCtx.createRadialGradient(cx, cy, 4, cx, cy, r);
    face.addColorStop(0, '#2a2119');
    face.addColorStop(1, '#14100d');
    dialCtx.fillStyle = face;
    dialCtx.beginPath();
    dialCtx.arc(cx, cy, r, 0, Math.PI * 2);
    dialCtx.fill();

    // Brass rim
    dialCtx.strokeStyle = '#c89d54';
    dialCtx.lineWidth = 3;
    dialCtx.stroke();

    // Tick marks for each beat in the bar
    for (let i = 0; i < state.beatsPerBar; i++) {
      const angle = (i / state.beatsPerBar) * Math.PI * 2 - Math.PI / 2;
      const inner = i === 0 ? r - 12 : r - 8;
      dialCtx.strokeStyle = i === 0 ? '#d95d4c' : 'rgba(229, 195, 127, 0.7)';
      dialCtx.lineWidth = i === 0 ? 3 : 2;
      dialCtx.beginPath();
      dialCtx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      dialCtx.lineTo(cx + Math.cos(angle) * (r - 2), cy + Math.sin(angle) * (r - 2));
      dialCtx.stroke();
    }

    // Sweeping progress arc across the bar
    const barProgress = state.running || state.elapsedMs > 0
      ? ((state.beatInBar - 1) + state.beatPhase) / state.beatsPerBar
      : 0;
    const handAngle = barProgress * Math.PI * 2 - Math.PI / 2;

    dialCtx.strokeStyle = 'rgba(229, 195, 127, 0.35)';
    dialCtx.lineWidth = 4;
    dialCtx.beginPath();
    dialCtx.arc(cx, cy, r - 16, -Math.PI / 2, handAngle);
    dialCtx.stroke();

    // Hand
    dialCtx.strokeStyle = state.beatInBar === 1 && state.running ? '#e87868' : '#f2d99d';
    dialCtx.lineWidth = 2.5;
    dialCtx.lineCap = 'round';
    dialCtx.beginPath();
    dialCtx.moveTo(cx, cy);
    dialCtx.lineTo(cx + Math.cos(handAngle) * (r - 12), cy + Math.sin(handAngle) * (r - 12));
    dialCtx.stroke();

    // Center jewel
    dialCtx.fillStyle = '#c89d54';
    dialCtx.beginPath();
    dialCtx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    dialCtx.fill();
  }

  // ---------------- Ink-Stroke Relay 01 (Rotating Lap-Hand) ----------------
  function setRelayBadge(label, cls, badgeEl = relayStatusBadge) {
    badgeEl.textContent = label;
    badgeEl.className = `sync-status-badge ${cls}`;
  }

  function activateRelay2() {
    ensureAudio();
    if (!state.running) togglePlay();
    if (!state.relay2Active) {
      state.relay2Active = true;
      state.relay2Lap = 1;
      state.relay2ElapsedMs = 0;
      setRelayBadge('ACTIVE', 'locked', relay2StatusBadge);
      relay2LapReadout.textContent = `LAP ${String(state.relay2Lap).padStart(2, '0')}`;
      return;
    }

    const progress = (state.relay2ElapsedMs % state.relay2LapDurationMs) / state.relay2LapDurationMs;
    const dist = Math.min(progress, 1 - progress);
    state.relay2LastLapMs = state.relay2ElapsedMs;

    if (dist <= 0.14) {
      state.score += 180;
      state.combo += 1;
      setRelayBadge('LAP HIT!', 'perfect', relay2StatusBadge);
      showJudgement('R2 +180', 'perfect');
    } else if (dist <= 0.26) {
      state.score += 90;
      state.combo += 1;
      setRelayBadge('LAP GOOD', 'drifting', relay2StatusBadge);
      showJudgement('R2 +90', 'good');
    } else {
      state.combo = 0;
      setRelayBadge('EARLY', 'unsynced', relay2StatusBadge);
      showJudgement('R2 EARLY', 'off');
    }

    state.relay2Lap += 1;
    state.relay2ElapsedMs = 0;
    relay2LapReadout.textContent = `LAP ${String(state.relay2Lap).padStart(2, '0')}`;
    relay2LastLap.textContent = `LAST ${(state.relay2LastLapMs / 1000).toFixed(2)}s`;
    updateHUD();
  }

  function activateRelay() {
    ensureAudio();
    if (!state.running) {
      togglePlay();
    }
    if (!state.relayActive) {
      state.relayActive = true;
      state.relayLap = 1;
      state.relayElapsedMs = 0;
      setRelayBadge('ACTIVE', 'locked', relayStatusBadge);
      relayLapReadout.textContent = `LAP ${String(state.relayLap).padStart(2, '0')}`;
      if (!state.relay2Active) {
        state.relay2Active = true;
        state.relay2Lap = 1;
        state.relay2ElapsedMs = state.relay2LapDurationMs * 0.33;
        setRelayBadge('ACTIVE', 'locked', relay2StatusBadge);
        relay2LapReadout.textContent = `LAP ${String(state.relay2Lap).padStart(2, '0')}`;
      }
      if (!state.relay3Active) {
        state.relay3Active = true;
        state.relay3Lap = 1;
        state.relay3ElapsedMs = state.relay3LapDurationMs * 0.5;
        setRelayBadge('ACTIVE', 'locked', relay3StatusBadge);
        relay3LapReadout.textContent = `LAP ${String(state.relay3Lap).padStart(2, '0')}`;
      }
      if (!state.relay4Active) {
        state.relay4Active = true;
        state.relay4Lap = 1;
        state.relay4ElapsedMs = state.relay4LapDurationMs * 0.6;
        setRelayBadge('ACTIVE', 'locked', relay4StatusBadge);
        relay4LapReadout.textContent = `LAP ${String(state.relay4Lap).padStart(2, '0')}`;
      }
      if (!state.relay5Active) {
        state.relay5Active = true;
        state.relay5Lap = 1;
        state.relay5ElapsedMs = state.relay5LapDurationMs * 0.8;
        setRelayBadge('ACTIVE', 'locked', relay5StatusBadge);
        relay5LapReadout.textContent = `LAP ${String(state.relay5Lap).padStart(2, '0')}`;
      }
      showJudgement('5 RELAYS STARTED', 'good');
      return;
    }

    // Complete/trigger lap pulse & check proximity to 12 o'clock target zone
    const progress = (state.relayElapsedMs % state.relayLapDurationMs) / state.relayLapDurationMs;
    const dist = Math.min(progress, 1 - progress);
    state.relayLastLapMs = state.relayElapsedMs;

    if (dist <= 0.12) {
      state.score += 150;
      state.combo += 1;
      state.inkLevel = Math.min(100, state.inkLevel + 10);
      setRelayBadge('LAP HIT!', 'perfect');
      setSyncStatus('PERFECT SYNC', 'perfect');
      showJudgement('RELAY +150', 'perfect');
    } else if (dist <= 0.24) {
      state.score += 75;
      state.combo += 1;
      setRelayBadge('LAP GOOD', 'drifting');
      showJudgement('RELAY +75', 'good');
    } else {
      state.combo = 0;
      setRelayBadge('LAPPED EARLY', 'unsynced');
      showJudgement('RELAY EARLY', 'off');
    }

    state.relayLap += 1;
    state.relayElapsedMs = 0;
    relayLapReadout.textContent = `LAP ${String(state.relayLap).padStart(2, '0')}`;
    relayLastLap.textContent = `LAST ${(state.relayLastLapMs / 1000).toFixed(2)}s · SPACE`;
    updateHUD();
  }

  function triggerRelayFeedback(panelEl, success) {
    if (!panelEl) return;
    panelEl.classList.remove('is-sync-fail');
    if (success) {
      panelEl.classList.add('is-synced-glow');
      playSfx('sync', panelEl === relayPanel ? 0 : panelEl === relay2Panel ? 1 : panelEl === relay3Panel ? 2 : panelEl === relay4Panel ? 3 : 4);
    } else {
      playSfx('fail');
      panelEl.classList.remove('is-synced-glow');
      void panelEl.offsetWidth;
      panelEl.classList.add('is-sync-fail');
      parchmentFrame.classList.add('is-fail-flash');
      setTimeout(() => {
        panelEl.classList.remove('is-sync-fail');
        parchmentFrame.classList.remove('is-fail-flash');
      }, 360);
    }
  }

  function showVictoryScreen() {
    if (state.victoryShown) return;
    state.victoryShown = true;
    state.running = false;
    playPauseIcon.textContent = '▶';
    playPauseLabel.textContent = 'Play';
    phaseLabel.textContent = 'VICTORY';

    victoryTitle.textContent = `Level ${state.level} Complete`;
    victoryScore.textContent = String(state.score).padStart(5, '0');
    victorySyncPts.textContent = String(state.syncPoints).padStart(3, '0');
    victoryTime.textContent = formatElapsed(state.elapsedMs);
    victoryOverlay.hidden = false;
    playSfx('victory');
  }

  function startLevel2() {
    state.level = 2;
    state.timeLimitMs = 75000;
    state.remainingMs = 75000;
    state.pressureScale = 1;
    state.victoryShown = false;
    victoryOverlay.hidden = true;
    studioLevelLabel.textContent = '2D Parchment Studio · Level 2';
    // Faster Level 2 chronograph & relay speeds
    state.relayLapDurationMs = 1950;
    state.relay2LapDurationMs = 1280;
    state.relay3LapDurationMs = 1620;
    state.relay4LapDurationMs = 1050;
    setBpm(124);

    const savedScore = state.score;
    const savedSyncPts = state.syncPoints;
    resetStudio();
    state.score = savedScore;
    state.syncPoints = savedSyncPts;
    setSyncStatus('LEVEL 2 READY', 'locked');
    showJudgement('LEVEL 2 · FASTER!', 'perfect');
    updateHUD();
  }

  continueLevel2Btn.addEventListener('click', startLevel2);
  replayLevel1Btn.addEventListener('click', () => {
    state.victoryShown = false;
    victoryOverlay.hidden = true;
    resetStudio();
  });

  function checkTripleSync() {
    const count = (state.relaySplitSynced ? 1 : 0)
      + (state.relay2SplitSynced ? 1 : 0)
      + (state.relay3SplitSynced ? 1 : 0)
      + (state.relay4SplitSynced ? 1 : 0)
      + (state.relay5SplitSynced ? 1 : 0);
    if (count === 5) {
      state.score += 1250;
      state.syncPoints += 400;
      masterChronoPanel.classList.add('is-master-glow');
      setSyncStatus(`LEVEL ${state.level} COMPLETE!`, 'perfect');
      showJudgement('5/5 MASTER SYNC +1250', 'perfect');
      updateHUD();
      setTimeout(showVictoryScreen, 650);
    } else {
      masterChronoPanel.classList.remove('is-master-glow');
      if (count > 0) {
        setSyncStatus(`ALIGNED ${count}/5`, 'drifting');
      }
    }
  }

  function splitRelay5() {
    if (!state.relay5Active) {
      activateRelay();
      return;
    }
    if (state.relay5SplitLocked) {
      state.relay5SplitLocked = false;
      state.relay5SplitProgress = null;
      state.relay5SplitTimeMs = null;
      state.relay5SplitSynced = false;
      setRelayBadge('RUNNING', 'locked', relay5StatusBadge);
      relay5LastLap.textContent = 'SPLIT REJOINED · [5]';
      return;
    }
    const progress = (state.relay5ElapsedMs % state.relay5LapDurationMs) / state.relay5LapDurationMs;
    const dist = Math.min(progress, 1 - progress);
    state.relay5SplitLocked = true;
    state.relay5SplitProgress = progress;
    state.relay5SplitTimeMs = state.relay5ElapsedMs % state.relay5LapDurationMs;

    const deltaLabel = `${((dist * state.relay5LapDurationMs) / 1000).toFixed(2)}s`;
    if (dist <= 0.14) {
      state.score += 280;
      state.combo += 1;
      state.inkLevel = Math.min(100, state.inkLevel + 10);
      state.relay5SplitSynced = true;
      triggerRelayFeedback(relay5Panel, true);
      setRelayBadge('PERFECT SPLIT', 'perfect', relay5StatusBadge);
      awardSyncPoints(90, 'R5 SPLIT');
      checkTripleSync();
    } else if (dist <= 0.26) {
      state.score += 140;
      state.combo += 1;
      state.relay5SplitSynced = true;
      triggerRelayFeedback(relay5Panel, true);
      setRelayBadge('GOOD SPLIT', 'drifting', relay5StatusBadge);
      awardSyncPoints(40, 'R5 SPLIT');
      checkTripleSync();
    } else {
      state.combo = 0;
      state.relay5SplitSynced = false;
      triggerRelayFeedback(relay5Panel, false);
      setRelayBadge('SPLIT OFF', 'unsynced', relay5StatusBadge);
      showJudgement('R5 SPLIT OFF', 'off');
    }
    relay5LastLap.textContent = `SPLIT Δ${deltaLabel} · [5]`;
    updateHUD();
  }

  function splitRelay4() {
    if (!state.relay4Active) {
      activateRelay();
      return;
    }
    if (state.relay4SplitLocked) {
      state.relay4SplitLocked = false;
      state.relay4SplitProgress = null;
      state.relay4SplitTimeMs = null;
      state.relay4SplitSynced = false;
      setRelayBadge('RUNNING', 'locked', relay4StatusBadge);
      relay4LastLap.textContent = 'SPLIT REJOINED · [4]';
      return;
    }
    const progress = (state.relay4ElapsedMs % state.relay4LapDurationMs) / state.relay4LapDurationMs;
    const dist = Math.min(progress, 1 - progress);
    state.relay4SplitLocked = true;
    state.relay4SplitProgress = progress;
    state.relay4SplitTimeMs = state.relay4ElapsedMs % state.relay4LapDurationMs;

    const deltaLabel = `${((dist * state.relay4LapDurationMs) / 1000).toFixed(2)}s`;
    if (dist <= 0.14) {
      state.score += 260;
      state.combo += 1;
      state.inkLevel = Math.min(100, state.inkLevel + 10);
      state.relay4SplitSynced = true;
      triggerRelayFeedback(relay4Panel, true);
      setRelayBadge('PERFECT SPLIT', 'perfect', relay4StatusBadge);
      awardSyncPoints(80, 'R4 SPLIT');
      checkTripleSync();
    } else if (dist <= 0.26) {
      state.score += 130;
      state.combo += 1;
      state.relay4SplitSynced = true;
      triggerRelayFeedback(relay4Panel, true);
      setRelayBadge('GOOD SPLIT', 'drifting', relay4StatusBadge);
      awardSyncPoints(35, 'R4 SPLIT');
      checkTripleSync();
    } else {
      state.combo = 0;
      state.relay4SplitSynced = false;
      triggerRelayFeedback(relay4Panel, false);
      setRelayBadge('SPLIT OFF', 'unsynced', relay4StatusBadge);
      showJudgement('R4 SPLIT OFF', 'off');
    }
    relay4LastLap.textContent = `SPLIT Δ${deltaLabel} · [4]`;
    updateHUD();
  }

  function splitRelay3() {
    if (!state.relay3Active) {
      activateRelay();
      return;
    }
    if (state.relay3SplitLocked) {
      state.relay3SplitLocked = false;
      state.relay3SplitProgress = null;
      state.relay3SplitTimeMs = null;
      state.relay3SplitSynced = false;
      setRelayBadge('RUNNING', 'locked', relay3StatusBadge);
      relay3LastLap.textContent = 'SPLIT REJOINED · [3]';
      return;
    }
    const progress = (state.relay3ElapsedMs % state.relay3LapDurationMs) / state.relay3LapDurationMs;
    const dist = Math.min(progress, 1 - progress);
    state.relay3SplitLocked = true;
    state.relay3SplitProgress = progress;
    state.relay3SplitTimeMs = state.relay3ElapsedMs % state.relay3LapDurationMs;

    const deltaLabel = `${((dist * state.relay3LapDurationMs) / 1000).toFixed(2)}s`;
    if (dist <= 0.14) {
      state.score += 240;
      state.combo += 1;
      state.inkLevel = Math.min(100, state.inkLevel + 10);
      state.relay3SplitSynced = true;
      triggerRelayFeedback(relay3Panel, true);
      setRelayBadge('PERFECT SPLIT', 'perfect', relay3StatusBadge);
      awardSyncPoints(70, 'R3 SPLIT');
      checkTripleSync();
    } else if (dist <= 0.26) {
      state.score += 120;
      state.combo += 1;
      state.relay3SplitSynced = true;
      triggerRelayFeedback(relay3Panel, true);
      setRelayBadge('GOOD SPLIT', 'drifting', relay3StatusBadge);
      awardSyncPoints(30, 'R3 SPLIT');
      checkTripleSync();
    } else {
      state.combo = 0;
      state.relay3SplitSynced = false;
      triggerRelayFeedback(relay3Panel, false);
      setRelayBadge('SPLIT OFF', 'unsynced', relay3StatusBadge);
      showJudgement('R3 SPLIT OFF', 'off');
    }
    relay3LastLap.textContent = `SPLIT Δ${deltaLabel} · [3]`;
    updateHUD();
  }

  function awardSyncPoints(basePts, sourceLabel) {
    // Bonus when aligned with the master beat target zone
    const beatDist = Math.min(state.beatPhase, 1 - state.beatPhase);
    const beatAligned = beatDist <= 0.16;
    const total = beatAligned ? basePts + 25 : basePts;
    state.syncPoints += total;
    showJudgement(
      beatAligned ? `${sourceLabel} +${total} SYNC` : `${sourceLabel} +${total}`,
      beatAligned ? 'perfect' : 'good'
    );
  }

  function splitRelay1() {
    if (!state.relayActive) {
      activateRelay();
      return;
    }
    if (state.relaySplitLocked) {
      // Snap split-hand back to running lap-hand (rattrapante rejoin)
      state.relaySplitLocked = false;
      state.relaySplitProgress = null;
      state.relaySplitTimeMs = null;
      setRelayBadge('RUNNING', 'locked', relayStatusBadge);
      relayLastLap.textContent = 'SPLIT REJOINED · [1]';
      return;
    }
    const progress = (state.relayElapsedMs % state.relayLapDurationMs) / state.relayLapDurationMs;
    const dist = Math.min(progress, 1 - progress);
    state.relaySplitLocked = true;
    state.relaySplitProgress = progress;
    state.relaySplitTimeMs = state.relayElapsedMs % state.relayLapDurationMs;

    const deltaMs = dist * state.relayLapDurationMs;
    const deltaLabel = `${(deltaMs / 1000).toFixed(2)}s`;

    if (dist <= 0.12) {
      state.score += 200;
      state.combo += 1;
      state.inkLevel = Math.min(100, state.inkLevel + 10);
      state.relaySplitSynced = true;
      triggerRelayFeedback(relayPanel, true);
      setRelayBadge('PERFECT SPLIT', 'perfect', relayStatusBadge);
      setSyncStatus('PERFECT SYNC', 'perfect');
      awardSyncPoints(50, 'R1 SPLIT');
      checkTripleSync();
    } else if (dist <= 0.24) {
      state.score += 100;
      state.combo += 1;
      state.relaySplitSynced = true;
      triggerRelayFeedback(relayPanel, true);
      setRelayBadge('GOOD SPLIT', 'drifting', relayStatusBadge);
      awardSyncPoints(20, 'R1 SPLIT');
      checkTripleSync();
    } else {
      state.combo = 0;
      state.relaySplitSynced = false;
      triggerRelayFeedback(relayPanel, false);
      setRelayBadge('SPLIT OFF', 'unsynced', relayStatusBadge);
      showJudgement('R1 SPLIT OFF', 'off');
    }

    relayLastLap.textContent = `SPLIT Δ${deltaLabel} · [1]`;
    updateHUD();
  }

  function splitRelay2() {
    if (!state.relay2Active) {
      activateRelay2();
      return;
    }
    if (state.relay2SplitLocked) {
      state.relay2SplitLocked = false;
      state.relay2SplitProgress = null;
      state.relay2SplitTimeMs = null;
      setRelayBadge('RUNNING', 'locked', relay2StatusBadge);
      relay2LastLap.textContent = 'SPLIT REJOINED · [2]';
      return;
    }
    const progress = (state.relay2ElapsedMs % state.relay2LapDurationMs) / state.relay2LapDurationMs;
    const dist = Math.min(progress, 1 - progress);
    state.relay2SplitLocked = true;
    state.relay2SplitProgress = progress;
    state.relay2SplitTimeMs = state.relay2ElapsedMs % state.relay2LapDurationMs;

    const deltaMs = dist * state.relay2LapDurationMs;
    const deltaLabel = `${(deltaMs / 1000).toFixed(2)}s`;

    if (dist <= 0.14) {
      state.score += 220;
      state.combo += 1;
      state.inkLevel = Math.min(100, state.inkLevel + 10);
      state.relay2SplitSynced = true;
      triggerRelayFeedback(relay2Panel, true);
      setRelayBadge('PERFECT SPLIT', 'perfect', relay2StatusBadge);
      awardSyncPoints(60, 'R2 SPLIT');
      checkTripleSync();
    } else if (dist <= 0.26) {
      state.score += 110;
      state.combo += 1;
      state.relay2SplitSynced = true;
      triggerRelayFeedback(relay2Panel, true);
      setRelayBadge('GOOD SPLIT', 'drifting', relay2StatusBadge);
      awardSyncPoints(25, 'R2 SPLIT');
      checkTripleSync();
    } else {
      state.combo = 0;
      state.relay2SplitSynced = false;
      triggerRelayFeedback(relay2Panel, false);
      setRelayBadge('SPLIT OFF', 'unsynced', relay2StatusBadge);
      showJudgement('R2 SPLIT OFF', 'off');
    }

    relay2LastLap.textContent = `SPLIT Δ${deltaLabel} · [2]`;
    updateHUD();
  }

  function drawRelayDialGeneric(ctx, canvas, active, elapsedMs, durationMs, handColor, arcColor, splitLocked, splitProgress) {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(cx, cy) - 7;

    ctx.clearRect(0, 0, w, h);

    const face = ctx.createRadialGradient(cx, cy, 6, cx, cy, r);
    face.addColorStop(0, '#2c221b');
    face.addColorStop(1, '#120e0b');
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = active ? '#e5c37f' : '#8d6c37';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Target sync zone at 12 o'clock
    ctx.strokeStyle = 'rgba(168, 51, 36, 0.72)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 10, -Math.PI / 2 - 0.34, -Math.PI / 2 + 0.34);
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
      ctx.strokeStyle = i === 0 ? '#ff9c8c' : 'rgba(229, 195, 127, 0.55)';
      ctx.lineWidth = i === 0 ? 2.5 : 1.4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 16), cy + Math.sin(a) * (r - 16));
      ctx.lineTo(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4));
      ctx.stroke();
    }

    const progress = active ? (elapsedMs % durationMs) / durationMs : 0;
    const handAngle = progress * Math.PI * 2 - Math.PI / 2;

    if (active) {
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, r - 18, -Math.PI / 2, handAngle);
      ctx.stroke();
    }

    // Frozen rattrapante split-hand
    if (splitLocked && splitProgress !== null) {
      const splitAngle = splitProgress * Math.PI * 2 - Math.PI / 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(splitAngle);
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = 'rgba(246, 235, 210, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(r - 14, 0);
      ctx.stroke();
      ctx.setLineDash([]);
      // Diamond marker at split tip
      ctx.fillStyle = '#f6ebd2';
      ctx.beginPath();
      ctx.moveTo(r - 11, 0);
      ctx.lineTo(r - 15, -3.5);
      ctx.lineTo(r - 19, 0);
      ctx.lineTo(r - 15, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Primary rotating lap-hand
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(handAngle);
    ctx.strokeStyle = active ? handColor : 'rgba(229, 195, 127, 0.5)';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(r - 12, 0);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#c89d54';
    ctx.beginPath();
    ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = active ? '#a83324' : '#33261b';
    ctx.beginPath();
    ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawRelayDial() {
    drawRelayDialGeneric(
      relayCtx,
      relayCanvas,
      state.relayActive,
      state.relayElapsedMs,
      state.relayLapDurationMs,
      '#ff8b78',
      '#c89d54',
      state.relaySplitLocked,
      state.relaySplitProgress
    );
  }

  function drawRelay2Dial() {
    drawRelayDialGeneric(
      relay2Ctx,
      relay2Canvas,
      state.relay2Active,
      state.relay2ElapsedMs,
      state.relay2LapDurationMs,
      '#7ee2a8',
      '#58a67c',
      state.relay2SplitLocked,
      state.relay2SplitProgress
    );
  }

  function drawRelay3Dial() {
    drawRelayDialGeneric(
      relay3Ctx,
      relay3Canvas,
      state.relay3Active,
      state.relay3ElapsedMs,
      state.relay3LapDurationMs,
      '#7db3f5',
      '#4f7fb8',
      state.relay3SplitLocked,
      state.relay3SplitProgress
    );
  }

  function drawRelay4Dial() {
    drawRelayDialGeneric(
      relay4Ctx,
      relay4Canvas,
      state.relay4Active,
      state.relay4ElapsedMs,
      state.relay4LapDurationMs,
      '#f5c97d',
      '#c49143',
      state.relay4SplitLocked,
      state.relay4SplitProgress
    );
  }

  function drawRelay5Dial() {
    drawRelayDialGeneric(
      relay5Ctx,
      relay5Canvas,
      state.relay5Active,
      state.relay5ElapsedMs,
      state.relay5LapDurationMs,
      '#d98ad4',
      '#9e5a9a',
      state.relay5SplitLocked,
      state.relay5SplitProgress
    );
  }

  // ---------------- Master Chronograph (Central Rotating Clock Hand) ----------------
  function setSyncStatus(label, cls) {
    state.syncStatus = label;
    state.syncClass = cls;
    syncStatusBadge.textContent = label;
    syncStatusBadge.className = `sync-status-badge ${cls}`;
  }

  function drawMasterChronograph() {
    const w = masterChronoCanvas.width;
    const h = masterChronoCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(cx, cy) - 8;

    masterChronoCtx.clearRect(0, 0, w, h);

    // Outer ambient glow
    const isDownbeat = state.running && state.beatInBar === 1;
    const face = masterChronoCtx.createRadialGradient(cx, cy, 8, cx, cy, r);
    face.addColorStop(0, '#30251c');
    face.addColorStop(0.75, '#191410');
    face.addColorStop(1, '#0f0c0a');
    masterChronoCtx.fillStyle = face;
    masterChronoCtx.beginPath();
    masterChronoCtx.arc(cx, cy, r, 0, Math.PI * 2);
    masterChronoCtx.fill();

    // Brass bezel ring
    masterChronoCtx.strokeStyle = isDownbeat ? '#e87868' : '#c89d54';
    masterChronoCtx.lineWidth = 3.5;
    masterChronoCtx.stroke();

    // Inner hairline ring
    masterChronoCtx.strokeStyle = 'rgba(229, 195, 127, 0.25)';
    masterChronoCtx.lineWidth = 1;
    masterChronoCtx.beginPath();
    masterChronoCtx.arc(cx, cy, r - 10, 0, Math.PI * 2);
    masterChronoCtx.stroke();

    // 24 subtle sub-ticks around the rim
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2 - Math.PI / 2;
      const inner = i % 6 === 0 ? r - 12 : r - 6;
      masterChronoCtx.strokeStyle = i % 6 === 0
        ? 'rgba(229, 195, 127, 0.55)'
        : 'rgba(200, 157, 84, 0.28)';
      masterChronoCtx.lineWidth = i % 6 === 0 ? 1.8 : 1;
      masterChronoCtx.beginPath();
      masterChronoCtx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      masterChronoCtx.lineTo(cx + Math.cos(angle) * (r - 2), cy + Math.sin(angle) * (r - 2));
      masterChronoCtx.stroke();
    }

    // Major beat ticks & numbers
    masterChronoCtx.font = '700 11px Consolas, monospace';
    masterChronoCtx.textAlign = 'center';
    masterChronoCtx.textBaseline = 'middle';
    for (let i = 0; i < state.beatsPerBar; i++) {
      const angle = (i / state.beatsPerBar) * Math.PI * 2 - Math.PI / 2;
      const tx = cx + Math.cos(angle) * (r - 24);
      const ty = cy + Math.sin(angle) * (r - 24);
      const isCurrent = state.running && state.beatInBar === i + 1;
      masterChronoCtx.fillStyle = isCurrent
        ? (i === 0 ? '#ff9c8c' : '#fff3d1')
        : 'rgba(229, 195, 127, 0.72)';
      masterChronoCtx.fillText(String(i + 1), tx, ty);
    }

    // Sweep arc & rotating central clock hand
    const barProgress = state.running || state.elapsedMs > 0
      ? ((state.beatInBar - 1) + state.beatPhase) / state.beatsPerBar
      : 0;
    const handAngle = barProgress * Math.PI * 2 - Math.PI / 2;

    masterChronoCtx.strokeStyle = isDownbeat
      ? 'rgba(232, 120, 104, 0.55)'
      : 'rgba(229, 195, 127, 0.42)';
    masterChronoCtx.lineWidth = 4;
    masterChronoCtx.beginPath();
    masterChronoCtx.arc(cx, cy, r - 15, -Math.PI / 2, handAngle);
    masterChronoCtx.stroke();

    // Central rotating clock hand with counterweight
    masterChronoCtx.save();
    masterChronoCtx.translate(cx, cy);
    masterChronoCtx.rotate(handAngle);

    // Tail counterweight
    masterChronoCtx.strokeStyle = 'rgba(200, 157, 84, 0.75)';
    masterChronoCtx.lineWidth = 2.5;
    masterChronoCtx.beginPath();
    masterChronoCtx.moveTo(-16, 0);
    masterChronoCtx.lineTo(0, 0);
    masterChronoCtx.stroke();

    // Main pointer hand
    masterChronoCtx.strokeStyle = isDownbeat ? '#ff8b78' : '#f7e1a8';
    masterChronoCtx.lineWidth = 3;
    masterChronoCtx.lineCap = 'round';
    masterChronoCtx.beginPath();
    masterChronoCtx.moveTo(0, 0);
    masterChronoCtx.lineTo(r - 16, 0);
    masterChronoCtx.stroke();

    masterChronoCtx.restore();

    // Center brass cap & vermilion jewel
    masterChronoCtx.fillStyle = '#c89d54';
    masterChronoCtx.beginPath();
    masterChronoCtx.arc(cx, cy, 7, 0, Math.PI * 2);
    masterChronoCtx.fill();

    masterChronoCtx.fillStyle = state.running ? '#a83324' : '#3a2c20';
    masterChronoCtx.beginPath();
    masterChronoCtx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    masterChronoCtx.fill();

    // Timing readout
    masterChronoTime.textContent = formatElapsed(state.elapsedMs);
    const pct = String(Math.round(state.beatPhase * 100)).padStart(2, '0');
    masterChronoMeta.textContent = `BAR ${String(state.bar).padStart(2, '0')} · B${state.beatInBar} · ${pct}%`;
  }

  // ---------------- Timing Judgement & HUD ----------------
  function judgeSyncAction() {
    if (!state.running) {
      showJudgement('PRESS PLAY', 'off');
      return;
    }

    // Distance to nearest beat boundary (0 or 1)
    const dist = Math.min(state.beatPhase, 1 - state.beatPhase);
    let label = '';
    let cls = 'off';
    let points = 0;
    let acc = 0;

    if (dist <= 0.14) {
      label = 'PERFECT +100';
      cls = 'perfect';
      state.combo += 1;
      points = 100 * Math.min(4, 1 + Math.floor(state.combo / 5));
      acc = 100;
      state.inkLevel = Math.min(100, state.inkLevel + 6);
      setSyncStatus('PERFECT SYNC', 'perfect');
    } else if (dist <= 0.28) {
      label = state.beatPhase > 0.5 ? 'EARLY +50' : 'LATE +50';
      cls = 'good';
      state.combo += 1;
      points = 50;
      acc = 70;
      setSyncStatus('DRIFTING', 'drifting');
    } else {
      label = 'OFF BEAT';
      cls = 'off';
      state.combo = 0;
      points = 0;
      acc = 20;
      setSyncStatus('OUT OF SYNC', 'unsynced');
    }
    state.lastSyncTime = performance.now();

    state.score += points;
    state.totalAccuracySum += acc;
    state.judgementCount += 1;

    showJudgement(label, cls);
    updateHUD();
  }

  function showJudgement(text, cls) {
    judgementBadge.textContent = text;
    judgementBadge.className = `judgement-badge is-visible ${cls}`;
    clearTimeout(state.judgementTimer);
    state.judgementTimer = setTimeout(() => {
      judgementBadge.classList.remove('is-visible');
    }, 620);
  }

  function formatElapsed(ms) {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    const centi = Math.floor((ms % 1000) / 10);
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(centi).padStart(2, '0')}`;
  }

  function updateHUD() {
    scoreValue.textContent = String(state.score).padStart(5, '0');
    const remSec = Math.max(0, Math.ceil(state.remainingMs / 1000));
    const rMin = Math.floor(remSec / 60);
    const rSec = remSec % 60;
    countdownValue.textContent = `${String(rMin).padStart(2, '0')}:${String(rSec).padStart(2, '0')}`;
    countdownValue.classList.toggle('is-pressure-warn', remSec <= 30 && remSec > 15);
    countdownValue.classList.toggle('is-pressure-crit', remSec <= 15);
    syncPointsValue.textContent = String(state.syncPoints).padStart(3, '0');
    comboValue.textContent = `${state.combo}x`;
    accuracyValue.textContent = state.judgementCount > 0
      ? `${Math.round(state.totalAccuracySum / state.judgementCount)}%`
      : '--%';
    inkFill.style.width = `${Math.max(0, Math.min(100, state.inkLevel))}%`;
    barBeatDisplay.textContent = `BAR ${String(state.bar).padStart(2, '0')} · BEAT ${state.beatInBar}`;
    elapsedTimeEl.textContent = formatElapsed(state.elapsedMs);
    r1TimeValue.textContent = `${(state.relayElapsedMs / 1000).toFixed(2)}s`;
    r2TimeValue.textContent = `${(state.relay2ElapsedMs / 1000).toFixed(2)}s`;
    r3TimeValue.textContent = `${(state.relay3ElapsedMs / 1000).toFixed(2)}s`;
    r4TimeValue.textContent = `${(state.relay4ElapsedMs / 1000).toFixed(2)}s`;
    r5TimeValue.textContent = `${(state.relay5ElapsedMs / 1000).toFixed(2)}s`;
    const pct = (state.beatPhase * 100).toFixed(1);
    beatProgressFill.style.width = `${pct}%`;
    beatPositionNeedle.style.left = `${pct}%`;

    const syncedCount = (state.relaySplitSynced ? 1 : 0)
      + (state.relay2SplitSynced ? 1 : 0)
      + (state.relay3SplitSynced ? 1 : 0)
      + (state.relay4SplitSynced ? 1 : 0)
      + (state.relay5SplitSynced ? 1 : 0);
    const syncPct = Math.round((syncedCount / 5) * 100);
    relaySyncFill.style.width = `${syncPct}%`;
    relaySyncCount.textContent = `${syncedCount}/5`;
    relayCountValue.textContent = `${syncedCount}/5`;
  }

  // ---------------- Calligraphy Ink Drawing Engine ----------------
  let drawing = false;
  let lastPt = null;

  function getPointerPos(e) {
    const rect = inkCanvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      t: performance.now(),
    };
  }

  function startStroke(e) {
    drawing = true;
    lastPt = getPointerPos(e);
    inkCanvas.setPointerCapture(e.pointerId);
    if (!state.hasDrawn) {
      state.hasDrawn = true;
      canvasHint.classList.add('is-hidden');
    }
    if (state.running) {
      judgeSyncAction();
    }
    // Small ink dot on press
    inkCtx.fillStyle = state.inkColor;
    inkCtx.beginPath();
    inkCtx.arc(lastPt.x, lastPt.y, state.nib === 'brush' ? 3.5 : 2, 0, Math.PI * 2);
    inkCtx.fill();
  }

  function moveStroke(e) {
    if (!drawing || !lastPt) return;
    if (state.inkLevel <= 0.5) return;

    const pt = getPointerPos(e);
    const dx = pt.x - lastPt.x;
    const dy = pt.y - lastPt.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 1.2) return;

    const dt = Math.max(8, pt.t - lastPt.t);
    const speed = dist / dt; // px/ms

    inkCtx.save();
    inkCtx.strokeStyle = state.inkColor;
    inkCtx.lineCap = state.nib === 'broad' ? 'butt' : 'round';
    inkCtx.lineJoin = 'round';

    if (state.nib === 'broad') {
      // Flat calligraphy nib angle (~38 deg)
      const nibW = Math.max(2.5, Math.min(11, 10 - speed * 2.2));
      const angle = -0.66;
      const ox = Math.cos(angle) * nibW * 0.5;
      const oy = Math.sin(angle) * nibW * 0.5;
      inkCtx.fillStyle = state.inkColor;
      inkCtx.beginPath();
      inkCtx.moveTo(lastPt.x - ox, lastPt.y - oy);
      inkCtx.lineTo(lastPt.x + ox, lastPt.y + oy);
      inkCtx.lineTo(pt.x + ox, pt.y + oy);
      inkCtx.lineTo(pt.x - ox, pt.y - oy);
      inkCtx.closePath();
      inkCtx.fill();
    } else if (state.nib === 'pointed') {
      const width = Math.max(1.2, Math.min(6, 5.2 - speed * 2.5));
      inkCtx.lineWidth = width;
      inkCtx.beginPath();
      inkCtx.moveTo(lastPt.x, lastPt.y);
      inkCtx.lineTo(pt.x, pt.y);
      inkCtx.stroke();
    } else {
      // Expressive brush
      const width = Math.max(2.2, Math.min(16, 13 - speed * 4.2));
      inkCtx.lineWidth = width;
      inkCtx.globalAlpha = 0.88;
      inkCtx.beginPath();
      inkCtx.moveTo(lastPt.x, lastPt.y);
      inkCtx.lineTo(pt.x, pt.y);
      inkCtx.stroke();
    }
    inkCtx.restore();

    state.inkLevel = Math.max(0, state.inkLevel - dist * 0.015);
    inkFill.style.width = `${state.inkLevel.toFixed(1)}%`;
    lastPt = pt;
  }

  function endStroke(e) {
    if (!drawing) return;
    drawing = false;
    lastPt = null;
    if (e.pointerId !== undefined && inkCanvas.hasPointerCapture(e.pointerId)) {
      inkCanvas.releasePointerCapture(e.pointerId);
    }
  }

  inkCanvas.addEventListener('pointerdown', startStroke);
  inkCanvas.addEventListener('pointermove', moveStroke);
  inkCanvas.addEventListener('pointerup', endStroke);
  inkCanvas.addEventListener('pointercancel', endStroke);

  // ---------------- Controls ----------------
  function togglePlay() {
    ensureAudio();
    state.running = !state.running;
    playPauseIcon.textContent = state.running ? '❚❚' : '▶';
    playPauseLabel.textContent = state.running ? 'Pause' : 'Play';
    phaseLabel.textContent = state.running ? 'RUNNING' : 'PAUSED';
    setSyncStatus(state.running ? 'LOCKED' : 'PAUSED', state.running ? 'locked' : 'paused');
    if (state.running) {
      state.lastFrameTime = performance.now();
    }
  }

  function resetStudio() {
    state.running = false;
    state.elapsedMs = 0;
    state.currentBeatIndex = -1;
    state.relayActive = false;
    state.relayLap = 0;
    state.relayElapsedMs = 0;
    state.relayLastLapMs = null;
    relayLapReadout.textContent = 'LAP 00';
    relayLastLap.textContent = 'SPLIT --.--s · [1]';
    setRelayBadge('SPACE', 'standby', relayStatusBadge);
    state.relaySplitLocked = false;
    state.relaySplitProgress = null;
    state.relaySplitTimeMs = null;
    state.relaySplitSynced = false;
    state.relay2Active = false;
    state.relay2Lap = 0;
    state.relay2ElapsedMs = state.relay2LapDurationMs * 0.33;
    state.relay2LastLapMs = null;
    state.relay2SplitLocked = false;
    state.relay2SplitProgress = null;
    state.relay2SplitTimeMs = null;
    state.relay2SplitSynced = false;
    relay2LapReadout.textContent = 'LAP 00';
    relay2LastLap.textContent = 'SPLIT --.--s · [2]';
    setRelayBadge('SPACE / E', 'standby', relay2StatusBadge);
    state.relay3Active = false;
    state.relay3Lap = 0;
    state.relay3ElapsedMs = state.relay3LapDurationMs * 0.67;
    state.relay3LastLapMs = null;
    state.relay3SplitLocked = false;
    state.relay3SplitProgress = null;
    state.relay3SplitTimeMs = null;
    state.relay3SplitSynced = false;
    relay3LapReadout.textContent = 'LAP 00';
    relay3LastLap.textContent = 'SPLIT --.--s · [3]';
    setRelayBadge('SPACE / 3', 'standby', relay3StatusBadge);
    state.relay4Active = false;
    state.relay4Lap = 0;
    state.relay4ElapsedMs = state.relay4LapDurationMs * 0.75;
    state.relay4LastLapMs = null;
    state.relay4SplitLocked = false;
    state.relay4SplitProgress = null;
    state.relay4SplitTimeMs = null;
    state.relay4SplitSynced = false;
    relay4LapReadout.textContent = 'LAP 00';
    relay4LastLap.textContent = 'SPLIT --.--s · [4]';
    setRelayBadge('SPACE / 4', 'standby', relay4StatusBadge);
    state.relay5Active = false;
    state.relay5Lap = 0;
    state.relay5ElapsedMs = state.relay5LapDurationMs * 0.8;
    state.relay5LastLapMs = null;
    state.relay5SplitLocked = false;
    state.relay5SplitProgress = null;
    state.relay5SplitTimeMs = null;
    state.relay5SplitSynced = false;
    relay5LapReadout.textContent = 'LAP 00';
    relay5LastLap.textContent = 'SPLIT --.--s · [5]';
    setRelayBadge('SPACE / 5', 'standby', relay5StatusBadge);
    relayPanel.classList.remove('is-synced-glow', 'is-sync-fail');
    relay2Panel.classList.remove('is-synced-glow', 'is-sync-fail');
    relay3Panel.classList.remove('is-synced-glow', 'is-sync-fail');
    relay4Panel.classList.remove('is-synced-glow', 'is-sync-fail');
    relay5Panel.classList.remove('is-synced-glow', 'is-sync-fail');
    masterChronoPanel.classList.remove('is-master-glow');
    state.bar = 1;
    state.beatInBar = 1;
    state.beatPhase = 0;
    state.score = 0;
    state.remainingMs = state.timeLimitMs;
    state.pressureScale = 1;
    state.syncPoints = 0;
    state.combo = 0;
    state.totalAccuracySum = 0;
    state.judgementCount = 0;
    state.inkLevel = 100;

    playPauseIcon.textContent = '▶';
    playPauseLabel.textContent = 'Play';
    phaseLabel.textContent = 'READY';
    setSyncStatus('STANDBY', 'standby');
    highlightBeatOrb(0);
    updateHUD();
    drawChronographDial();
    drawMasterChronograph();
  }

  function clearInk() {
    const rect = parchmentFrame.getBoundingClientRect();
    inkCtx.clearRect(0, 0, rect.width, rect.height);
    state.hasDrawn = false;
    state.inkLevel = 100;
    canvasHint.classList.remove('is-hidden');
    updateHUD();
  }

  function setBpm(nextBpm) {
    const clamped = Math.max(40, Math.min(200, Math.round(nextBpm)));
    state.bpm = clamped;
    bpmSlider.value = String(clamped);
    bpmValue.textContent = `${clamped} BPM`;
  }

  playPauseBtn.addEventListener('click', togglePlay);
  syncBeatBtn.addEventListener('click', judgeSyncAction);
  resetBtn.addEventListener('click', resetStudio);
  clearInkBtn.addEventListener('click', clearInk);

  bpmSlider.addEventListener('input', (e) => setBpm(Number(e.target.value)));
  bpmDown.addEventListener('click', () => setBpm(state.bpm - 5));
  bpmUp.addEventListener('click', () => setBpm(state.bpm + 5));

  tapTempoBtn.addEventListener('click', () => {
    const now = performance.now();
    state.tapTimes = state.tapTimes.filter((t) => now - t < 2500);
    state.tapTimes.push(now);
    if (state.tapTimes.length >= 2) {
      let sum = 0;
      for (let i = 1; i < state.tapTimes.length; i++) {
        sum += state.tapTimes[i] - state.tapTimes[i - 1];
      }
      const avg = sum / (state.tapTimes.length - 1);
      setBpm(60000 / avg);
    }
  });

  timeSigSelect.addEventListener('change', (e) => {
    state.beatsPerBar = Number(e.target.value);
    state.beatInBar = 1;
    buildBeatOrbs();
    updateHUD();
    drawChronographDial();
  });

  muteBtn.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    muteBtn.textContent = state.audioEnabled ? '🔊 On' : '🔇 Muted';
    muteBtn.classList.toggle('is-active', state.audioEnabled);
  });

  function setFrictionMode(mode) {
    state.frictionMode = mode;
    if (mode === 'high') {
      state.frictionScale = 0.48;
      frictionStatusBadge.textContent = 'HIGH 0.48×';
      frictionStatusBadge.className = 'friction-badge high';
    } else if (mode === 'zero') {
      state.frictionScale = 1.85;
      frictionStatusBadge.textContent = 'ZERO 1.85×';
      frictionStatusBadge.className = 'friction-badge zero';
    } else {
      state.frictionScale = 1;
      frictionStatusBadge.textContent = 'NORMAL 1.0×';
      frictionStatusBadge.className = 'friction-badge normal';
    }
    frictionBtn.classList.toggle('is-active', mode !== 'normal');
    parchmentFrame.classList.toggle('is-high-friction', mode === 'high');
    parchmentFrame.classList.toggle('is-zero-friction', mode === 'zero');
  }

  function toggleFriction() {
    // Cycle: normal -> high -> zero -> normal
    if (state.frictionMode === 'normal') {
      setFrictionMode('high');
      showJudgement('HIGH FRICTION 0.48×', 'good');
    } else if (state.frictionMode === 'high') {
      setFrictionMode('zero');
      showJudgement('ZERO FRICTION 1.85×', 'perfect');
    } else {
      setFrictionMode('normal');
      showJudgement('FRICTION NORMAL', 'off');
    }
  }

  function timedRoomTransition() {
    if (!state.running) {
      showJudgement('PLAY TO SWITCH', 'off');
      return;
    }
    const beatDist = Math.min(state.beatPhase, 1 - state.beatPhase);
    if (beatDist <= 0.22) {
      // Alternate directly between High Friction (0.48x) and Zero Friction (1.85x)
      const nextMode = state.frictionMode === 'high' ? 'zero' : 'high';
      setFrictionMode(nextMode);
      playSfx('switch');
      state.syncPoints += 40;
      state.score += 120;
      showJudgement(
        nextMode === 'high' ? 'ALT → HIGH 0.48× +40' : 'ALT → ZERO 1.85× +40',
        nextMode === 'high' ? 'good' : 'perfect'
      );
      updateHUD();
    } else {
      parchmentFrame.classList.add('is-fail-flash');
      showJudgement('REVISE TIMING', 'off');
      setTimeout(() => {
        parchmentFrame.classList.remove('is-fail-flash');
      }, 320);
    }
  }

  frictionBtn.addEventListener('click', toggleFriction);
  roomSwitchBtn.addEventListener('click', timedRoomTransition);

  guidesBtn.addEventListener('click', () => {
    state.showGuides = !state.showGuides;
    guidesBtn.classList.toggle('is-active', state.showGuides);
    const rect = parchmentFrame.getBoundingClientRect();
    drawParchment(rect.width, rect.height);
  });

  nibSelect.addEventListener('change', (e) => {
    state.nib = e.target.value;
  });

  swatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.inkColor = btn.dataset.color;
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    const key = e.key.toLowerCase();
    if (MOVE_KEYS.has(key)) {
      e.preventDefault();
      keys.add(key);
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      if (player.blockedTimer > 0) {
        showJudgement('BLOCKED BY INK!', 'off');
        return;
      }
      activateRelay();
    } else if (key === '1') {
      if (player.blockedTimer > 0) { showJudgement('BLOCKED BY INK!', 'off'); return; }
      splitRelay1();
    } else if (key === '2') {
      if (player.blockedTimer > 0) { showJudgement('BLOCKED BY INK!', 'off'); return; }
      splitRelay2();
    } else if (key === '3') {
      if (player.blockedTimer > 0) { showJudgement('BLOCKED BY INK!', 'off'); return; }
      splitRelay3();
    } else if (key === '4') {
      if (player.blockedTimer > 0) { showJudgement('BLOCKED BY INK!', 'off'); return; }
      splitRelay4();
    } else if (key === '5') {
      if (player.blockedTimer > 0) { showJudgement('BLOCKED BY INK!', 'off'); return; }
      splitRelay5();
    } else if (key === 'e') {
      activateRelay2();
    } else if (key === 'p') {
      togglePlay();
    } else if (key === 'b') {
      judgeSyncAction();
    } else if (key === 'r') {
      resetStudio();
    } else if (key === 'c') {
      clearInk();
    } else if (key === 'm') {
      muteBtn.click();
    } else if (key === 'f') {
      toggleFriction();
    } else if (key === 't') {
      timedRoomTransition();
    }
  });

  window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    keys.delete(key);
  });

  window.addEventListener('blur', () => {
    keys.clear();
  });

  window.addEventListener('resize', () => {
    resizeBackground();
    resizeStudioCanvases();
  });

  // ---------------- Main Animation Loop ----------------
  let prevAnimTime = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - prevAnimTime) / 1000);
    prevAnimTime = now;

    renderBackground(dt);

    if (state.running) {
      const realDeltaMs = now - state.lastFrameTime;
      state.lastFrameTime = now;
      state.remainingMs = Math.max(0, state.remainingMs - realDeltaMs);
      // Master Beat Pressure ramps up as remaining time decreases
      state.pressureScale = state.remainingMs <= 20000
        ? 1.38
        : state.remainingMs <= 45000
          ? 1.18
          : 1;
      if (state.remainingMs <= 0 && !state.victoryShown) {
        state.running = false;
        state.victoryShown = true;
        playSfx('fail');
        victoryTitle.textContent = 'Time Expired';
        victoryScore.textContent = String(state.score).padStart(5, '0');
        victorySyncPts.textContent = String(state.syncPoints).padStart(3, '0');
        victoryTime.textContent = '00:00.00';
        victoryOverlay.hidden = false;
      }
      const deltaMs = realDeltaMs * state.frictionScale * state.pressureScale;
      state.elapsedMs += deltaMs;
      if (state.relayActive) {
        state.relayElapsedMs += deltaMs;
      }
      if (state.relay2Active) {
        state.relay2ElapsedMs += deltaMs;
      }
      if (state.relay3Active) {
        state.relay3ElapsedMs += deltaMs;
      }
      if (state.relay4Active) {
        state.relay4ElapsedMs += deltaMs;
      }
      if (state.relay5Active) {
        state.relay5ElapsedMs += deltaMs;
      }

      const msPerBeat = 60000 / state.bpm;
      const totalBeats = state.elapsedMs / msPerBeat;
      const beatIdx = Math.floor(totalBeats);
      state.beatPhase = totalBeats - beatIdx;

      if (beatIdx !== state.currentBeatIndex) {
        state.currentBeatIndex = beatIdx;
        state.bar = Math.floor(beatIdx / state.beatsPerBar) + 1;
        state.beatInBar = (beatIdx % state.beatsPerBar) + 1;

        const isDownbeat = state.beatInBar === 1;
        highlightBeatOrb(state.beatInBar);
        playBeatClick(isDownbeat);
        triggerBeatVisual(isDownbeat);
      }
      updateHUD();
    }

    updatePlayer(dt);
    drawPlayer(dt);
    drawChronographDial();
    drawRelayDial();
    drawRelay2Dial();
    drawRelay3Dial();
    drawRelay4Dial();
    drawRelay5Dial();
    drawMasterChronograph();
    requestAnimationFrame(tick);
  }

  // ---------------- Initialize ----------------
  resizeBackground();
  resizeStudioCanvases();
  buildBeatOrbs();
  updateHUD();
  drawChronographDial();
  requestAnimationFrame(tick);
})();
