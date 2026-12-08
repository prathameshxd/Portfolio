/* ============================================================================
   Game Atmosphere Configs & Canvas Renderers (All 9 Story-Mode Worlds)
   All shapes drawn purely in canvas code: zero external assets, zero sound.
   ============================================================================ */

export const GAME_ATMOSPHERES = {
  tsushima: {
    id: 'tsushima',
    dark: false,
    tintCss:
      'radial-gradient(circle at 82% 24%, rgba(251, 207, 232, 0.45), rgba(253, 242, 248, 0.28) 58%, rgba(250, 249, 245, 0) 100%)',
    bgHex: '#fdf5f8',
    accent: '#db2777',
    createRenderer: createTsushimaRenderer,
  },
  tlou: {
    id: 'tlou',
    dark: true,
    tintCss:
      'radial-gradient(circle at 32% 35%, rgba(114, 134, 68, 0.28), rgba(19, 25, 19, 0.96) 72%)',
    bgHex: '#131913',
    accent: '#a3b86c',
    createRenderer: createTlouRenderer,
  },
  uncharted: {
    id: 'uncharted',
    dark: false,
    tintCss:
      'radial-gradient(circle at 22% 18%, rgba(251, 191, 36, 0.24), rgba(250, 245, 230, 0.45) 56%, rgba(250, 249, 245, 0) 100%)',
    bgHex: '#fbf5e6',
    accent: '#d97706',
    createRenderer: createUnchartedRenderer,
  },
  gow: {
    id: 'gow',
    dark: true,
    tintCss:
      'radial-gradient(circle at 76% 24%, rgba(56, 138, 204, 0.26), rgba(14, 24, 38, 0.96) 70%)',
    bgHex: '#0e1826',
    accent: '#7dd3fc',
    createRenderer: createGowRenderer,
  },
  mgsv: {
    id: 'mgsv',
    dark: false,
    tintCss:
      'radial-gradient(circle at 25% 50%, rgba(217, 119, 6, 0.2), rgba(246, 236, 214, 0.65) 65%, rgba(250, 249, 245, 0) 100%)',
    bgHex: '#f6ecd7',
    accent: '#b45309',
    createRenderer: createMgsvRenderer,
  },
  mafia: {
    id: 'mafia',
    dark: false,
    tintCss:
      'radial-gradient(circle at 65% 28%, rgba(217, 152, 68, 0.24), rgba(245, 236, 218, 0.62) 66%, rgba(250, 249, 245, 0) 100%)',
    bgHex: '#f5ecda',
    accent: '#92400e',
    createRenderer: createMafiaRenderer,
  },
  sanandreas: {
    id: 'sanandreas',
    dark: false,
    tintCss:
      'linear-gradient(155deg, rgba(251, 146, 60, 0.28) 0%, rgba(253, 186, 116, 0.22) 45%, rgba(254, 240, 224, 0.35) 100%)',
    bgHex: '#fdeede',
    accent: '#ea580c',
    createRenderer: createSanAndreasRenderer,
  },
  dyinglight: {
    id: 'dyinglight',
    dark: true,
    tintCss:
      'radial-gradient(circle at 50% 42%, rgba(109, 40, 217, 0.26), rgba(17, 15, 30, 0.96) 72%)',
    bgHex: '#131120',
    accent: '#c084fc',
    createRenderer: createDyingLightRenderer,
  },
  cod: {
    id: 'cod',
    dark: true,
    tintCss:
      'radial-gradient(circle at 50% 25%, rgba(100, 116, 139, 0.16), rgba(14, 18, 25, 0.97) 72%)',
    bgHex: '#0e1219',
    accent: '#fb923c',
    createRenderer: createCodRenderer,
  },
};

/* ----------------------------------------------------------------------------
   1. GHOST OF TSUSHIMA: Cherry Blossoms + Light Wind Streaks (Preserved)
   ---------------------------------------------------------------------------- */
function createTsushimaRenderer({ width, height, isMobile }) {
  const petalCount = isMobile ? 14 : 30;
  const streakCount = isMobile ? 4 : 7;

  const petals = Array.from({ length: petalCount }, (_, i) => ({
    x: (i * 83) % Math.max(width, 300),
    y: (i * 59) % Math.max(height, 300),
    vx: 0.75 + (i % 5) * 0.22,
    vy: 0.9 + (i % 4) * 0.24,
    rot: (i * 0.9) % (Math.PI * 2),
    vRot: (i % 2 === 0 ? 1 : -1) * (0.012 + (i % 3) * 0.006),
    scale: 0.65 + (i % 5) * 0.16,
    swayPhase: i * 0.7,
    shade: i % 2 === 0 ? '#fbcfe8' : '#f472b6',
  }));

  const streaks = Array.from({ length: streakCount }, (_, i) => ({
    x: -220 - i * 190,
    y: Math.max(24, ((i + 0.6) / streakCount) * height),
    len: 110 + (i % 4) * 55,
    speed: 3.4 + (i % 3) * 0.85,
  }));

  return (ctx, dt, state) => {
    const { w, h, alpha, time } = state;
    ctx.save();

    streaks.forEach((s) => {
      s.x += s.speed * dt * 60;
      s.y -= 0.14 * dt * 60;
      if (s.x > w + 260) {
        s.x = -s.len - 60;
        s.y = Math.max(30, (s.y + h * 0.22) % (h - 40));
      }
      const grad = ctx.createLinearGradient(s.x, s.y, s.x + s.len, s.y);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.5, `rgba(255, 255, 255, ${0.72 * alpha})`);
      grad.addColorStop(0.8, `rgba(244, 114, 182, ${0.32 * alpha})`);
      grad.addColorStop(1, 'rgba(244, 114, 182, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + s.len, s.y - 10);
      ctx.stroke();
    });

    petals.forEach((p) => {
      p.x += (p.vx + Math.sin(time * 1.4 + p.swayPhase) * 0.45) * dt * 60;
      p.y += p.vy * dt * 60;
      p.rot += p.vRot * dt * 60;

      if (p.y > h + 24 || p.x > w + 30) {
        if (Math.random() < 0.65) {
          p.x = Math.random() * w;
          p.y = -18;
        } else {
          p.x = -18;
          p.y = Math.random() * h * 0.7;
        }
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(p.scale, p.scale);
      ctx.globalAlpha = 0.88 * alpha;
      ctx.fillStyle = p.shade;
      ctx.beginPath();
      ctx.moveTo(0, -4.5);
      ctx.bezierCurveTo(7.5, -5.5, 9, 3.5, 0, 4.5);
      ctx.bezierCurveTo(-8, 3.5, -7.5, -4, 0, -4.5);
      ctx.fill();
      ctx.restore();
    });

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   2. THE LAST OF US: Floating Spores + Soft Flashlight Revealing More Spores
   ---------------------------------------------------------------------------- */
function createTlouRenderer({ width, height, isMobile }) {
  const count = isMobile ? 34 : 76;
  const spores = Array.from({ length: count }, (_, i) => ({
    x: (i * 97) % Math.max(width, 320),
    y: (i * 71) % Math.max(height, 320),
    r: 1.1 + (i % 4) * 0.75,
    vx: ((i % 7) - 3) * 0.08,
    vy: -0.14 - (i % 5) * 0.045,
    phase: i * 0.65,
    hiddenUntilLit: i % 2 === 1,
  }));

  return (ctx, dt, state) => {
    const { w, h, alpha, time, pointer } = state;
    const beamX = pointer.active ? pointer.x : w * 0.52;
    const beamY = pointer.active ? pointer.y : h * 0.48;
    const beamR = isMobile ? 145 : 215;

    ctx.save();

    const beamGrad = ctx.createRadialGradient(beamX, beamY, 8, beamX, beamY, beamR);
    beamGrad.addColorStop(0, `rgba(216, 224, 168, ${0.19 * alpha})`);
    beamGrad.addColorStop(0.5, `rgba(176, 186, 108, ${0.08 * alpha})`);
    beamGrad.addColorStop(1, 'rgba(19, 25, 19, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.arc(beamX, beamY, beamR, 0, Math.PI * 2);
    ctx.fill();

    spores.forEach((s) => {
      s.x += (s.vx + Math.sin(time * 0.9 + s.phase) * 0.18) * dt * 60;
      s.y += s.vy * dt * 60;

      if (s.y < -12) {
        s.y = h + 12;
        s.x = Math.random() * w;
      }
      if (s.x < -12) s.x = w + 12;
      if (s.x > w + 12) s.x = -12;

      const dist = Math.hypot(s.x - beamX, s.y - beamY);
      const inLight = Math.max(0, 1 - dist / beamR);
      const pulse = 0.65 + Math.sin(time * 1.6 + s.phase) * 0.35;

      const sporeAlpha = s.hiddenUntilLit
        ? inLight * 0.8 * pulse * alpha
        : (0.16 + inLight * 0.64) * pulse * alpha;

      if (sporeAlpha <= 0.01) return;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (1 + inLight * 0.35), 0, Math.PI * 2);
      ctx.fillStyle =
        inLight > 0.25
          ? `rgba(232, 236, 178, ${sporeAlpha})`
          : `rgba(162, 180, 118, ${sporeAlpha})`;
      ctx.fill();
    });

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   3. UNCHARTED: Golden Dust in Diagonal Sun Shaft + Fading Dotted Map Route
   ---------------------------------------------------------------------------- */
function createUnchartedRenderer({ width, height, isMobile }) {
  const dustCount = isMobile ? 22 : 48;
  const specks = Array.from({ length: dustCount }, (_, i) => ({
    x: (i * 89) % Math.max(width, 320),
    y: (i * 61) % Math.max(height, 320),
    r: 1.1 + (i % 4) * 0.6,
    vy: -0.1 - (i % 3) * 0.06,
    vx: 0.08 + (i % 4) * 0.04,
    phase: i * 0.7,
  }));

  const route = [];
  let lastPt = null;

  return (ctx, dt, state) => {
    const { w, h, alpha, time, pointer } = state;
    ctx.save();

    // Diagonal golden sun shaft from top-left to bottom-right
    const shaftGrad = ctx.createLinearGradient(w * 0.05, 0, w * 0.78, h);
    shaftGrad.addColorStop(0, `rgba(253, 224, 132, ${0.26 * alpha})`);
    shaftGrad.addColorStop(0.55, `rgba(251, 191, 36, ${0.1 * alpha})`);
    shaftGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = shaftGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.02, 0);
    ctx.lineTo(w * 0.42, 0);
    ctx.lineTo(w * 0.88, h);
    ctx.lineTo(w * 0.46, h);
    ctx.closePath();
    ctx.fill();

    // Floating golden dust motes concentrated inside the sunbeam
    specks.forEach((s) => {
      s.x += (s.vx + Math.sin(time * 0.9 + s.phase) * 0.14) * dt * 60;
      s.y += s.vy * dt * 60;
      if (s.y < -10) s.y = h + 10;
      if (s.x > w + 10) s.x = -10;

      const gleam = 0.45 + 0.55 * Math.sin(time * 2.1 + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(217, 119, 6, ${(0.22 + gleam * 0.42) * alpha})`;
      ctx.fill();
    });

    // Fading dotted treasure map route behind cursor / tap
    if (pointer.active) {
      if (!lastPt || Math.hypot(pointer.x - lastPt.x, pointer.y - lastPt.y) > 22) {
        const pt = { x: pointer.x, y: pointer.y, age: 0, life: 2.2 };
        route.push(pt);
        lastPt = pt;
        if (route.length > 24) route.shift();
      }
    }

    for (let i = route.length - 1; i >= 0; i -= 1) {
      route[i].age += dt;
      if (route[i].age >= route[i].life) {
        route.splice(i, 1);
      }
    }

    if (route.length > 1) {
      ctx.setLineDash([5, 7]);
      ctx.lineWidth = 1.6;
      for (let i = 1; i < route.length; i += 1) {
        const a = route[i - 1];
        const b = route[i];
        const fade = Math.max(0, 1 - b.age / b.life);
        ctx.strokeStyle = `rgba(146, 64, 14, ${0.52 * fade * alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Small 'X' treasure marker at newest route endpoint
      const tip = route[route.length - 1];
      const tipFade = Math.max(0, 1 - tip.age / tip.life);
      ctx.strokeStyle = `rgba(180, 83, 9, ${0.65 * tipFade * alpha})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tip.x - 4, tip.y - 4);
      ctx.lineTo(tip.x + 4, tip.y + 4);
      ctx.moveTo(tip.x + 4, tip.y - 4);
      ctx.lineTo(tip.x - 4, tip.y + 4);
      ctx.stroke();
    }

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   4. GOD OF WAR: Slow Snowfall + Frost Forms Around Cursor Then Melts
   ---------------------------------------------------------------------------- */
function createGowRenderer({ width, height, isMobile }) {
  const snowCount = isMobile ? 22 : 50;
  const flakes = Array.from({ length: snowCount }, (_, i) => ({
    x: (i * 79) % Math.max(width, 320),
    y: (i * 53) % Math.max(height, 320),
    r: 1.2 + (i % 4) * 0.7,
    vy: 0.35 + (i % 5) * 0.12,
    vx: -0.15 + (i % 3) * 0.1,
    phase: i * 0.8,
  }));

  const frostPatches = [];
  let lastSpawnX = -999;
  let lastSpawnY = -999;
  let lastTapStamp = -1;

  const spawnPatch = (x, y) => {
    frostPatches.push({
      x: x + (Math.random() - 0.5) * 26,
      y: y + (Math.random() - 0.5) * 26,
      radius: (isMobile ? 22 : 28) + Math.random() * 20,
      rot: Math.random() * Math.PI,
      age: 0,
      life: 1.7 + Math.random() * 0.8,
    });
    if (frostPatches.length > 26) frostPatches.shift();
  };

  return (ctx, dt, state) => {
    const { w, h, alpha, time, pointer } = state;
    ctx.save();

    if (pointer.active) {
      const moved = Math.hypot(pointer.x - lastSpawnX, pointer.y - lastSpawnY);
      const newTap = pointer.tapStamp !== lastTapStamp;
      if (newTap || moved > 24) {
        lastSpawnX = pointer.x;
        lastSpawnY = pointer.y;
        lastTapStamp = pointer.tapStamp;
        const burst = newTap ? 4 : 1;
        for (let b = 0; b < burst; b += 1) spawnPatch(pointer.x, pointer.y);
      }
    }

    flakes.forEach((f) => {
      f.x += (f.vx + Math.sin(time * 0.85 + f.phase) * 0.25) * dt * 60;
      f.y += f.vy * dt * 60;
      if (f.y > h + 12) {
        f.y = -12;
        f.x = Math.random() * w;
      }
      if (f.x < -12) f.x = w + 12;
      if (f.x > w + 12) f.x = -12;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(219, 238, 255, ${(0.35 + (f.r / 4) * 0.3) * alpha})`;
      ctx.fill();
    });

    for (let i = frostPatches.length - 1; i >= 0; i -= 1) {
      const fp = frostPatches[i];
      fp.age += dt;
      if (fp.age >= fp.life) {
        frostPatches.splice(i, 1);
        continue;
      }

      const progress = fp.age / fp.life;
      const intensity =
        progress < 0.18 ? progress / 0.18 : 1 - (progress - 0.18) / 0.82;
      const curR = fp.radius * (0.65 + intensity * 0.4);

      const frostHalo = ctx.createRadialGradient(fp.x, fp.y, 1, fp.x, fp.y, curR * 1.45);
      frostHalo.addColorStop(0, `rgba(186, 230, 253, ${0.14 * intensity * alpha})`);
      frostHalo.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = frostHalo;
      ctx.beginPath();
      ctx.arc(fp.x, fp.y, curR * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(fp.x, fp.y);
      ctx.rotate(fp.rot);
      ctx.strokeStyle = `rgba(224, 242, 254, ${0.44 * intensity * alpha})`;
      ctx.lineWidth = 1;
      for (let arm = 0; arm < 6; arm += 1) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(curR, 0);
        ctx.moveTo(curR * 0.55, 0);
        ctx.lineTo(curR * 0.78, -curR * 0.18);
        ctx.moveTo(curR * 0.55, 0);
        ctx.lineTo(curR * 0.78, curR * 0.18);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   5. METAL GEAR SOLID V: Sideways Ochre Sandstorm + "!" on Very Fast Movement
   ---------------------------------------------------------------------------- */
function createMgsvRenderer({ width, height, isMobile }) {
  const grainCount = isMobile ? 35 : 85;
  const grains = Array.from({ length: grainCount }, (_, i) => ({
    x: (i * 67) % Math.max(width, 320),
    y: (i * 43) % Math.max(height, 320),
    vx: 3.4 + (i % 6) * 0.75,
    vy: ((i % 5) - 2) * 0.16,
    len: 3 + (i % 5) * 2.5,
    alpha: 0.22 + (i % 4) * 0.12,
  }));

  const alerts = [];
  let cooldown = 0;

  return (ctx, dt, state) => {
    const { w, h, alpha, pointer } = state;
    ctx.save();

    if (cooldown > 0) cooldown -= dt;

    const speed = Math.hypot(pointer.vx, pointer.vy);
    if (pointer.active && speed > 44 && cooldown <= 0) {
      alerts.push({ x: pointer.x, y: Math.max(32, pointer.y - 24), age: 0, life: 0.85 });
      cooldown = 0.55;
      if (alerts.length > 4) alerts.shift();
    }

    // Sideways ochre sandstorm haze & grains
    grains.forEach((g) => {
      g.x += g.vx * dt * 60;
      g.y += g.vy * dt * 60;
      if (g.x > w + 20) {
        g.x = -20;
        g.y = Math.random() * h;
      }
      if (g.y < 0) g.y = h;
      if (g.y > h) g.y = 0;

      ctx.strokeStyle = `rgba(180, 120, 42, ${g.alpha * alpha})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x - g.len, g.y - 0.8);
      ctx.stroke();
    });

    // Small crimson/amber "!" drawn cleanly when triggered by rapid motion
    for (let i = alerts.length - 1; i >= 0; i -= 1) {
      const a = alerts[i];
      a.age += dt;
      if (a.age >= a.life) {
        alerts.splice(i, 1);
        continue;
      }
      const p = a.age / a.life;
      const popScale = p < 0.2 ? 0.6 + (p / 0.2) * 0.5 : 1.1 - p * 0.15;
      const op = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;

      ctx.save();
      ctx.translate(a.x, a.y - p * 12);
      ctx.scale(popScale, popScale);
      ctx.fillStyle = `rgba(220, 38, 38, ${0.88 * op * alpha})`;
      // Stem
      ctx.fillRect(-2, -13, 4, 13);
      // Dot
      ctx.beginPath();
      ctx.arc(0, 4, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   6. MAFIA: THE OLD COUNTRY: Olive Leaves, Warm Light, Subtle Grain & Swaying Shadows
   ---------------------------------------------------------------------------- */
function createMafiaRenderer({ width, height, isMobile }) {
  const leafCount = isMobile ? 12 : 24;
  const leaves = Array.from({ length: leafCount }, (_, i) => ({
    x: (i * 88) % Math.max(width, 320),
    y: (i * 63) % Math.max(height, 320),
    vy: 0.45 + (i % 4) * 0.14,
    vx: 0.25 + (i % 3) * 0.12,
    rot: i * 0.6,
    vRot: (i % 2 === 0 ? 1 : -1) * 0.01,
    scale: 0.75 + (i % 4) * 0.16,
    phase: i * 0.9,
  }));

  const shadows = Array.from({ length: isMobile ? 4 : 7 }, (_, i) => ({
    x: (i / 6) * width * 0.9 + 40,
    y: height * 0.72 + (i % 3) * 28,
    rx: 42 + (i % 3) * 18,
    ry: 14 + (i % 2) * 6,
    phase: i * 1.1,
  }));

  const grainSpecks = Array.from({ length: isMobile ? 35 : 70 }, (_, i) => ({
    x: ((i * 137) % 100) / 100,
    y: ((i * 211) % 100) / 100,
    dark: i % 2 === 0,
  }));

  return (ctx, dt, state) => {
    const { w, h, alpha, time } = state;
    ctx.save();

    // Warm Sicilian villa light corner wash
    const sunWash = ctx.createRadialGradient(w * 0.78, h * 0.12, 10, w * 0.78, h * 0.12, w * 0.65);
    sunWash.addColorStop(0, `rgba(253, 214, 146, ${0.28 * alpha})`);
    sunWash.addColorStop(1, 'rgba(245, 236, 218, 0)');
    ctx.fillStyle = sunWash;
    ctx.fillRect(0, 0, w, h);

    // Subtle film grain specks shifting gently
    grainSpecks.forEach((g, idx) => {
      const gx = ((g.x * w + Math.sin(time * 9 + idx) * 27) + w) % w;
      const gy = ((g.y * h + Math.cos(time * 7 + idx) * 19) + h) % h;
      ctx.fillStyle = g.dark
        ? `rgba(80, 52, 20, ${0.06 * alpha})`
        : `rgba(255, 250, 235, ${0.1 * alpha})`;
      ctx.fillRect(gx, gy, 1.5, 1.5);
    });

    // Soft swaying olive branch / leaf shadows on lower canvas
    shadows.forEach((sh) => {
      const swayX = Math.sin(time * 0.8 + sh.phase) * 16;
      const swayRot = Math.sin(time * 0.65 + sh.phase) * 0.12;
      ctx.save();
      ctx.translate(sh.x + swayX, Math.min(h - 30, sh.y));
      ctx.rotate(swayRot);
      ctx.fillStyle = `rgba(92, 68, 36, ${0.075 * alpha})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, sh.rx, sh.ry, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Drifting narrow Mediterranean olive leaves
    leaves.forEach((lf) => {
      lf.x += (lf.vx + Math.sin(time * 1.1 + lf.phase) * 0.35) * dt * 60;
      lf.y += lf.vy * dt * 60;
      lf.rot += lf.vRot * dt * 60;

      if (lf.y > h + 20 || lf.x > w + 20) {
        lf.x = Math.random() * w * 0.8;
        lf.y = -18;
      }

      ctx.save();
      ctx.translate(lf.x, lf.y);
      ctx.rotate(lf.rot);
      ctx.scale(lf.scale, lf.scale);
      ctx.fillStyle = `rgba(101, 116, 62, ${0.72 * alpha})`;
      ctx.beginPath();
      ctx.moveTo(-9, 0);
      ctx.quadraticCurveTo(0, -4.2, 9, 0);
      ctx.quadraticCurveTo(0, 4.2, -9, 0);
      ctx.fill();
      ctx.restore();
    });

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   7. GTA: SAN ANDREAS: Orange Sunset, Heat Shimmer on Background + Tilting Palm Shadows
   ---------------------------------------------------------------------------- */
function createSanAndreasRenderer({ isMobile }) {
  const shimmerBands = Array.from({ length: isMobile ? 5 : 8 }, (_, i) => ({
    yRatio: 0.22 + i * 0.09,
    phase: i * 1.15,
    amp: 6 + (i % 3) * 3,
  }));

  return (ctx, _dt, state) => {
    const { w, h, alpha, time } = state;
    ctx.save();

    // Horizon sunset orb & warm sky wash (strictly behind cards & text)
    const sunGrad = ctx.createRadialGradient(w * 0.72, h * 0.25, 16, w * 0.72, h * 0.25, w * 0.55);
    sunGrad.addColorStop(0, `rgba(251, 146, 60, ${0.32 * alpha})`);
    sunGrad.addColorStop(0.5, `rgba(249, 115, 22, ${0.14 * alpha})`);
    sunGrad.addColorStop(1, 'rgba(253, 238, 222, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle rising heat shimmer bands across background sky only
    shimmerBands.forEach((b) => {
      const y = b.yRatio * h;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 36) {
        const dy = Math.sin(x * 0.012 + time * 2.4 + b.phase) * b.amp;
        if (x === 0) ctx.moveTo(x, y + dy);
        else ctx.lineTo(x, y + dy);
      }
      ctx.strokeStyle = `rgba(234, 88, 12, ${0.055 * alpha})`;
      ctx.lineWidth = 10;
      ctx.stroke();
    });

    // Two matching palm silhouettes framing the scene. The right one is an
    // exact mirror of the left, and both sway in mirrored time.
    const palmH = Math.min(h * 0.62, 520);
    const sway = Math.sin(time * 0.8) * 0.035;
    const ink = `rgba(124, 45, 18, ${0.13 * alpha})`;

    const drawPalm = (baseX, dir) => {
      ctx.save();
      ctx.translate(baseX, h);
      ctx.scale(dir, 1);
      ctx.rotate(sway);
      ctx.fillStyle = ink;

      // Trunk: a gentle inward lean that tapers toward the crown
      const topX = palmH * 0.16;
      const topY = -palmH;
      ctx.beginPath();
      ctx.moveTo(-9, 0);
      ctx.quadraticCurveTo(-4, -palmH * 0.55, topX - 4, topY);
      ctx.lineTo(topX + 4, topY);
      ctx.quadraticCurveTo(8, -palmH * 0.55, 9, 0);
      ctx.closePath();
      ctx.fill();

      // Crown: drooping fronds, mirrored left and right of the trunk top
      const frondLen = palmH * 0.36;
      const fronds = [-2.75, -2.25, -1.75, -1.35, -0.85, -0.4];
      fronds.forEach((ang, idx) => {
        const flutter = Math.sin(time * 1.3 + idx * 0.9) * 0.03;
        ctx.save();
        ctx.translate(topX, topY);
        ctx.rotate(ang + flutter);
        const droop = frondLen * 0.32;
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.quadraticCurveTo(frondLen * 0.55, -frondLen * 0.16, frondLen, droop);
        ctx.quadraticCurveTo(frondLen * 0.5, frondLen * 0.06, 0, 3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      ctx.restore();
    };

    const inset = isMobile ? w * 0.04 : w * 0.06;
    drawPalm(inset, 1);
    drawPalm(w - inset, -1);

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   8. DYING LIGHT: Slow Dusk-to-Night Shift, Floating Dust + Violet UV Torch Cursor
   ---------------------------------------------------------------------------- */
function createDyingLightRenderer({ width, height, isMobile }) {
  const dustCount = isMobile ? 28 : 60;
  const specks = Array.from({ length: dustCount }, (_, i) => ({
    x: (i * 91) % Math.max(width, 320),
    y: (i * 67) % Math.max(height, 320),
    r: 1.1 + (i % 3) * 0.65,
    vy: -0.18 - (i % 4) * 0.06,
    vx: ((i % 5) - 2) * 0.07,
    phase: i * 0.75,
  }));

  return (ctx, dt, state) => {
    const { w, h, alpha, time, pointer } = state;
    ctx.save();

    // Slow dusk -> deep night ambient cycle
    const nightCycle = 0.5 + 0.5 * Math.sin(time * 0.42);
    const duskGrad = ctx.createLinearGradient(0, 0, 0, h);
    duskGrad.addColorStop(
      0,
      `rgba(${Math.round(74 - nightCycle * 52)}, ${Math.round(40 - nightCycle * 25)}, ${Math.round(108 - nightCycle * 60)}, ${0.22 * alpha})`
    );
    duskGrad.addColorStop(1, `rgba(14, 12, 26, ${0.2 * alpha})`);
    ctx.fillStyle = duskGrad;
    ctx.fillRect(0, 0, w, h);

    // Cursor / tap becomes a violet UV torch beam
    const uvX = pointer.active ? pointer.x : w * 0.5;
    const uvY = pointer.active ? pointer.y : h * 0.5;
    const uvR = isMobile ? 140 : 210;

    const uvGrad = ctx.createRadialGradient(uvX, uvY, 6, uvX, uvY, uvR);
    uvGrad.addColorStop(0, `rgba(192, 132, 252, ${0.32 * alpha})`);
    uvGrad.addColorStop(0.45, `rgba(139, 92, 246, ${0.14 * alpha})`);
    uvGrad.addColorStop(1, 'rgba(19, 17, 32, 0)');
    ctx.fillStyle = uvGrad;
    ctx.beginPath();
    ctx.arc(uvX, uvY, uvR, 0, Math.PI * 2);
    ctx.fill();

    // Floating dust illuminated brightly inside UV beam
    specks.forEach((s) => {
      s.x += (s.vx + Math.sin(time * 0.9 + s.phase) * 0.14) * dt * 60;
      s.y += s.vy * dt * 60;
      if (s.y < -10) s.y = h + 10;
      if (s.x < -10) s.x = w + 10;
      if (s.x > w + 10) s.x = -10;

      const dist = Math.hypot(s.x - uvX, s.y - uvY);
      const lit = Math.max(0, 1 - dist / uvR);
      const op = (0.16 + lit * 0.72) * alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = lit > 0.25 ? `rgba(216, 180, 254, ${op})` : `rgba(148, 163, 184, ${op * 0.7})`;
      ctx.fill();
    });

    ctx.restore();
  };
}

/* ----------------------------------------------------------------------------
   9. CALL OF DUTY: Night Rain + A Few Embers + Cursor/Tap Splashes
   ---------------------------------------------------------------------------- */
function createCodRenderer({ width, height, isMobile }) {
  const rainCount = isMobile ? 34 : 78;
  const emberCount = isMobile ? 7 : 14;

  const drops = Array.from({ length: rainCount }, (_, i) => ({
    x: (i * 53) % Math.max(width, 320),
    y: (i * 79) % Math.max(height, 320),
    len: 14 + (i % 5) * 5,
    speed: 7.5 + (i % 4) * 1.4,
  }));

  const embers = Array.from({ length: emberCount }, (_, i) => ({
    x: (i * 113) % Math.max(width, 320),
    y: height - ((i * 61) % Math.max(height * 0.6, 180)),
    vy: -0.7 - (i % 3) * 0.3,
    vx: 0.22 + (i % 3) * 0.12,
    r: 1.4 + (i % 2) * 0.7,
    phase: i * 0.9,
  }));

  const splashes = [];
  let lastX = -999;
  let lastY = -999;
  let lastTap = -1;

  const spawnSplash = (x, y) => {
    splashes.push({
      x: x + (Math.random() - 0.5) * 18,
      y: y + (Math.random() - 0.5) * 18,
      maxR: 12 + Math.random() * 14,
      age: 0,
      life: 0.55 + Math.random() * 0.2,
    });
    if (splashes.length > 18) splashes.shift();
  };

  return (ctx, dt, state) => {
    const { w, h, alpha, time, pointer } = state;
    ctx.save();

    if (pointer.active) {
      const moved = Math.hypot(pointer.x - lastX, pointer.y - lastY);
      const isTap = pointer.tapStamp !== lastTap;
      if (isTap || moved > 28) {
        lastX = pointer.x;
        lastY = pointer.y;
        lastTap = pointer.tapStamp;
        spawnSplash(pointer.x, pointer.y);
      }
    }

    // Angled night rain streaks
    ctx.lineWidth = 1;
    drops.forEach((d) => {
      d.x -= d.speed * 0.22 * dt * 60;
      d.y += d.speed * dt * 60;
      if (d.y > h + 20) {
        d.y = -20;
        d.x = Math.random() * (w + 120);
      }

      ctx.strokeStyle = `rgba(186, 206, 232, ${0.24 * alpha})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + d.len * 0.22, d.y - d.len);
      ctx.stroke();
    });

    // Small puddle splashes around cursor / tap
    for (let i = splashes.length - 1; i >= 0; i -= 1) {
      const sp = splashes[i];
      sp.age += dt;
      if (sp.age >= sp.life) {
        splashes.splice(i, 1);
        continue;
      }
      const p = sp.age / sp.life;
      const r = 3 + p * sp.maxR;
      ctx.strokeStyle = `rgba(203, 213, 225, ${0.46 * (1 - p) * alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(sp.x, sp.y, r, r * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Sparse glowing orange embers
    embers.forEach((em) => {
      em.x += (em.vx + Math.sin(time * 2 + em.phase) * 0.3) * dt * 60;
      em.y += em.vy * dt * 60;
      if (em.y < -15) {
        em.y = h + 15;
        em.x = Math.random() * w;
      }
      const flicker = 0.65 + 0.35 * Math.sin(time * 5 + em.phase);
      ctx.beginPath();
      ctx.arc(em.x, em.y, em.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(251, 146, 60, ${0.78 * flicker * alpha})`;
      ctx.fill();
    });

    ctx.restore();
  };
}
