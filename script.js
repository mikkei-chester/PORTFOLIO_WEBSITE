/* ==========================================================================
   Mikkei v4 · Field Telemetry
   - Live arena: a line-following robot that steers around your cursor
   - Build log with a scroll-drawn circuit trace
   - Project datasheets, command palette, PetSim easter egg
   ========================================================================== */

// Web3Forms: get your free access key at https://web3forms.com
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
const FALLBACK_EMAIL = 'mikeechester06@gmail.com';

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const isTyping = () => {
  const el = document.activeElement;
  return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
};
const anyDialogOpen = () => $$('dialog').some((d) => d.open);

/* ---------- Projects: web first ---------- */
const PROJECTS = [
  {
    id: 'daybreak-corner', code: 'MD-W01', title: 'DayBreak Corner', category: 'web', type: 'Website',
    image: 'imgs/daybrik.png', pos: 'left center',
    summary: 'A responsive website for a local coffee and milktea shop: menu highlights, the shop story and clean mobile navigation.',
    highlights: ['Menu showcase and brand story written for a local cafe', 'Responsive grid and mobile navigation with Bootstrap and JavaScript', 'Warm visual hierarchy that matches the cafe branding'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], status: 'Shipped',
    liveUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/tree/main/SECOND_SEM_PROJECTS/Website_Project',
    repoUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/tree/main/SECOND_SEM_PROJECTS/Website_Project/templates_website'
  },
  {
    id: 'website-portfolio', code: 'MD-W02', title: 'This portfolio', category: 'web', type: 'Website',
    image: 'imgs/webportfolio.png', pos: 'left top',
    summary: 'The site you are on. Hand-written HTML, CSS and JavaScript with a canvas robot simulation, no framework.',
    highlights: ['Line-following robot simulation with pure-pursuit steering and sonar avoidance', 'Scroll-drawn circuit trace, command palette and a hidden PetSim terminal', 'Dark arena and light competition-mat themes'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Canvas'], status: 'v4, live',
    liveUrl: 'https://mikkei-chester.github.io',
    repoUrl: 'https://github.com/mikkei-chester/mikkei-chester.github.io'
  },
  {
    id: 'witty-resume', code: 'MD-W03', title: 'Witty personal resume', category: 'web', type: 'Webpage',
    image: 'imgs/resume.png', pos: 'center top',
    summary: 'A one-page resume in pure HTML and CSS, with a two-column editorial layout and copy with some personality.',
    highlights: ['Two-column resume layout with no framework', 'Responsive type that stays easy to scan', 'Personality in the copy without losing structure'],
    tags: ['HTML', 'CSS'], status: 'Shipped',
    liveUrl: 'https://github.com/mikkei-chester/PORTFOLIO_WEBSITE/blob/main/PersonalResumePic.png',
    repoUrl: 'https://github.com/mikkei-chester/PORTFOLIO_WEBSITE/tree/main'
  },
  {
    id: 'qbank', code: 'MD-J01', title: 'QBank banking system', category: 'java', type: 'Desktop app',
    image: 'imgs/qbank.png', pos: 'center',
    summary: 'A desktop banking app in Java and MySQL with sign-in, balance tracking, deposits and withdrawals.',
    highlights: ['User sign-in backed by MySQL through JDBC', 'Deposit, withdrawal and balance tracking', 'A desktop GUI built for everyday banking tasks'],
    tags: ['Java', 'JDBC', 'MySQL'], status: 'Shipped',
    liveUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/tree/main/SECOND_SEM_PROJECTS/Java_Banking_Project',
    repoUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/tree/main/SECOND_SEM_PROJECTS/Java_Banking_Project/src'
  },
  {
    id: 'petsim-rpg', code: 'MD-J02', title: 'PetSim RPG', category: 'java', type: 'CLI game',
    image: 'imgs/petsim.png', pos: 'left center',
    summary: 'A command-line pet-raising game in Java: feed, train and level up your pet through growth stages. There is a playable mini version hidden on this site.',
    highlights: ['Turn-based care, training, energy and EXP progression', 'Terminal status screen with mood and growth stages', 'Object-oriented Java structure'],
    tags: ['Java', 'CLI', 'OOP'], status: 'Shipped', petsim: true,
    liveUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/blob/main/FIRST_SEM_PROJECTS/PETSIMRPG/PetSimRPG_FINAL.java',
    repoUrl: 'https://github.com/mikkei-chester/1stYear-Projects_COMP/tree/main/FIRST_SEM_PROJECTS'
  },
  {
    id: 'obstacle-avoidance-car', code: 'MD-R01', title: 'Obstacle-avoidance car', category: 'arduino', type: 'Robot',
    image: 'imgs/obstacle_avoidance_car.jpg', pos: 'center',
    summary: 'An Arduino car that scans with an HC-SR04 sensor on an SG90 servo and steers around obstacles on its own. It is the robot in this site’s hero.',
    highlights: ['Distance sensing with a servo sweeping left and right', 'Motor-driver steering logic that picks the clearer side', 'Built and simulated for the STE robotics curriculum'],
    tags: ['Arduino', 'HC-SR04', 'SG90 servo'], status: 'Built',
    liveUrl: 'https://github.com/mikkei-chester/ARDUINO-PROJECTS_COMP/blob/main/JHS_ARDUINO_PROJ/OBSTACLE_AVOIDANCE_CAR.ino',
    repoUrl: 'https://github.com/mikkei-chester/ARDUINO-PROJECTS_COMP/tree/main/JHS_ARDUINO_PROJ'
  },
  {
    id: 'smart-segregator', code: 'MD-R02', title: 'Smart waste segregator', category: 'arduino', type: 'Prototype',
    image: 'imgs/tinkercad.png', pos: 'center',
    summary: 'An Arduino prototype that uses several sensors to sort waste into categories. Still in progress.',
    highlights: ['Multi-sensor Tinkercad circuit for automatic sorting', 'Ultrasonic trigger logic paired with sorting actuators', 'Ongoing work on sensor calibration and reliability'],
    tags: ['Arduino', 'Sensors', 'Tinkercad'], status: 'In progress',
    liveUrl: 'https://github.com/mikkei-chester/ARDUINO-PROJECTS_COMP/blob/main/UNFINISHED_SMART_SEGREGATOR_PROJ/UNFINISHED_SMART_SEGREGATOR.ino',
    repoUrl: 'https://github.com/mikkei-chester/ARDUINO-PROJECTS_COMP/tree/main/UNFINISHED_SMART_SEGREGATOR_PROJ'
  }
];

/* ==========================================================================
   Theme
   ========================================================================== */
function setTheme(next) {
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('mikkei-theme', next);
  $('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f2f1ec' : '#0f1114');
  window.dispatchEvent(new Event('themechange'));
}
function toggleTheme() {
  setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
}

/* ==========================================================================
   Arena: line-following robot with sonar, cursor is the obstacle
   ========================================================================== */
const Arena = (() => {
  const canvas = $('#arena');
  const hero = $('#hero');
  if (!canvas || !hero) return null;
  const ctx = canvas.getContext('2d');
  const N = 520;
  const SONAR_RANGE = 170;
  const SONAR_HALF = 0.5;

  let W = 0, H = 0, dpr = 1, mobile = false;
  let pts = [];
  let colors = {};
  let running = false, visible = true, last = 0, raf = 0;
  let manual = false;
  const keys = {};
  const pointer = { x: 0, y: 0, active: false, r: 18 };
  const cones = [];
  const trail = [];
  const robot = { x: 0, y: 0, h: 0, v: 0, idx: 0, sonar: Infinity, laps: 0, dodges: 0, seesYou: false, frame: 0 };
  let phase = 0;

  const hud = {
    dist: $('#hudDist'), hdg: $('#hudHdg'), spd: $('#hudSpd'), laps: $('#hudLaps'), dodge: $('#hudDodge'),
    btn: $('#driveBtn')
  };

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    const g = (n) => cs.getPropertyValue(n).trim();
    colors = { track: g('--track'), text: g('--text'), muted: g('--muted'), signal: g('--signal'), coral: g('--coral'), panel: g('--panel'), ink: g('--ink') };
  }

  function layout() {
    const rect = hero.getBoundingClientRect();
    W = rect.width; H = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mobile = W < 760;

    const hudH = $('.hud', hero)?.offsetHeight || 64;
    const top = 64;
    const usableH = H - hudH - top;
    let cx, cy, rx, ry;
    if (mobile) {
      const copy = $('.hero-copy', hero).getBoundingClientRect();
      const free = H - hudH - (copy.bottom - rect.top);
      cx = W / 2; rx = W * 0.38;
      ry = clamp(free * 0.32, 60, 150);
      cy = H - hudH - ry * 1.35 - 16;
    } else {
      const copyRight = Math.max(...[...$('.hero-copy', hero).children].map((c) => c.getBoundingClientRect().right)) - rect.left + 24;
      const span = W - copyRight;
      rx = clamp(span / 2 - 70, 150, 400);
      cx = W - 60 - rx;
      ry = clamp(usableH * 0.3, 120, 280);
      cy = top + usableH * 0.52;
    }
    pts = [];
    for (let i = 0; i < N; i++) {
      const t = (i / N) * Math.PI * 2;
      pts.push({
        x: cx + rx * Math.cos(t) - rx * 0.08 * Math.sin(2 * t),
        y: cy + ry * Math.sin(t) + ry * 0.2 * Math.sin(2 * t)
      });
    }
    // Snap the robot back onto the new track
    const near = nearestIndex(0, N, true);
    robot.idx = near;
    if (!robot.x || !robot.placed) {
      robot.x = pts[0].x; robot.y = pts[0].y;
      robot.h = Math.atan2(pts[3].y - pts[0].y, pts[3].x - pts[0].x);
      robot.idx = 0; robot.placed = true;
    } else {
      robot.x = pts[near].x; robot.y = pts[near].y;
    }
    trail.length = 0;
  }

  function nearestIndex(from, span, global = false) {
    let best = robot.idx, bd = Infinity;
    const start = global ? 0 : from;
    const count = global ? N : span;
    for (let k = 0; k < count; k++) {
      const j = ((start + k) % N + N) % N;
      const dx = pts[j].x - robot.x, dy = pts[j].y - robot.y;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = j; }
    }
    return best;
  }

  const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

  function obstacles() {
    const list = cones.map((c) => ({ x: c.x, y: c.y, r: 12, you: false }));
    if (pointer.active) list.push({ x: pointer.x, y: pointer.y, r: pointer.r, you: true });
    return list;
  }

  function step(dt) {
    const obs = obstacles();
    const hx = Math.cos(robot.h), hy = Math.sin(robot.h);

    // Sonar reading
    let sonar = Infinity, youInCone = false;
    for (const o of obs) {
      const dx = o.x - robot.x, dy = o.y - robot.y;
      const d = Math.hypot(dx, dy) - o.r;
      if (d < SONAR_RANGE && Math.abs(angDiff(Math.atan2(dy, dx), robot.h)) < SONAR_HALF) {
        if (d < sonar) { sonar = d; youInCone = o.you; }
      }
    }
    robot.sonar = sonar;
    const sees = youInCone && sonar < 110;
    if (sees && !robot.seesYou) robot.dodges++;
    robot.seesYou = sees;

    if (manual) {
      const fwd = (keys.ArrowUp || keys.w ? 1 : 0) - (keys.ArrowDown || keys.s ? 1 : 0);
      const turn = (keys.ArrowRight || keys.d2 ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0);
      const target = fwd * 190;
      robot.v += (target - robot.v) * Math.min(1, dt * 3.5);
      robot.h += turn * 3.2 * dt * (robot.v < 0 ? -1 : 1);
      if (sonar < 8 && robot.v > 0) robot.v = 0;
    } else {
      const prev = robot.idx;
      robot.idx = nearestIndex(robot.idx - 15, 80);
      if (prev > N * 0.8 && robot.idx < N * 0.2) robot.laps++;
      // If we wandered far (dodging), search the whole loop
      const cur = pts[robot.idx];
      if (Math.hypot(cur.x - robot.x, cur.y - robot.y) > 90) robot.idx = nearestIndex(0, N, true);

      const look = mobile ? 10 : 14;
      const t = pts[(robot.idx + look) % N];
      let dx = t.x - robot.x, dy = t.y - robot.y;
      let m = Math.hypot(dx, dy) || 1;
      dx /= m; dy /= m;

      for (const o of obs) {
        const ox = o.x - robot.x, oy = o.y - robot.y;
        const d = Math.hypot(ox, oy);
        const R = 120 + o.r;
        if (d > R) continue;
        const ahead = (ox * hx + oy * hy) / (d || 1);
        if (ahead < -0.25) continue;
        const w = Math.pow((R - d) / R, 2) * 2.6;
        // steer sideways, away from the obstacle
        let px = -hy, py = hx;
        if (px * ox + py * oy > 0) { px = hy; py = -hx; }
        dx += px * w * 1.5 - (ox / (d || 1)) * w * 0.6;
        dy += py * w * 1.5 - (oy / (d || 1)) * w * 0.6;
      }
      const want = Math.atan2(dy, dx);
      const dA = angDiff(want, robot.h);
      const maxTurn = 3.6 * dt;
      robot.h += clamp(dA, -maxTurn, maxTurn);

      let target = 125 * clamp((sonar - 18) / 120, 0.18, 1);
      if (sonar < 14) target = 0;
      target *= 1 - Math.min(0.45, Math.abs(dA) * 0.35);
      robot.v += (target - robot.v) * Math.min(1, dt * 4);
    }

    robot.x += Math.cos(robot.h) * robot.v * dt;
    robot.y += Math.sin(robot.h) * robot.v * dt;
    robot.x = clamp(robot.x, 16, W - 16);
    robot.y = clamp(robot.y, 80, H - 16);

    robot.frame++;
    if (robot.frame % 5 === 0) {
      trail.push({ x: robot.x, y: robot.y });
      if (trail.length > 70) trail.shift();
    }
    phase = (phase + dt * 1.4) % 1;
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Track
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
    ctx.strokeStyle = colors.track;
    ctx.lineWidth = mobile ? 9 : 12;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Start line
    const p0 = pts[0], p1 = pts[2];
    const a0 = Math.atan2(p1.y - p0.y, p1.x - p0.x) + Math.PI / 2;
    ctx.strokeStyle = colors.signal;
    ctx.lineWidth = 3;
    for (const off of [-5, 5]) {
      const ox = Math.cos(a0 - Math.PI / 2) * off, oy = Math.sin(a0 - Math.PI / 2) * off;
      ctx.beginPath();
      ctx.moveTo(p0.x + ox + Math.cos(a0) * 16, p0.y + oy + Math.sin(a0) * 16);
      ctx.lineTo(p0.x + ox - Math.cos(a0) * 16, p0.y + oy - Math.sin(a0) * 16);
      ctx.stroke();
    }

    // Trail
    trail.forEach((t, i) => {
      ctx.globalAlpha = (i / trail.length) * 0.55;
      ctx.fillStyle = colors.signal;
      ctx.beginPath(); ctx.arc(t.x, t.y, 1.8, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Cones
    for (const c of cones) {
      ctx.fillStyle = colors.coral;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.moveTo(c.x, c.y - 12); ctx.lineTo(c.x + 10, c.y + 9); ctx.lineTo(c.x - 10, c.y + 9); ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors.ink;
      ctx.fillRect(c.x - 5, c.y - 1, 10, 3);
    }

    // Pointer obstacle
    if (pointer.active && !manual) {
      ctx.strokeStyle = colors.coral; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(pointer.x, pointer.y, pointer.r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([3, 5]);
      ctx.beginPath(); ctx.arc(pointer.x, pointer.y, pointer.r + 10, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = colors.coral;
      ctx.font = '500 11px "Martian Mono", monospace';
      ctx.fillText('you', pointer.x + pointer.r + 14, pointer.y + 4);
    }

    // Sonar cone
    const close = robot.sonar < 70;
    const reach = Math.min(SONAR_RANGE, robot.sonar + 14);
    const nose = { x: robot.x + Math.cos(robot.h) * 18, y: robot.y + Math.sin(robot.h) * 18 };
    ctx.fillStyle = close ? colors.coral : colors.signal;
    ctx.globalAlpha = close ? 0.18 : 0.08;
    ctx.beginPath();
    ctx.moveTo(nose.x, nose.y);
    ctx.arc(nose.x, nose.y, reach, robot.h - SONAR_HALF, robot.h + SONAR_HALF);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = close ? colors.coral : colors.signal;
    ctx.lineWidth = 1;
    for (let k = 0; k < 3; k++) {
      const r = ((k / 3 + phase) % 1) * reach;
      ctx.globalAlpha = 0.55 * (1 - r / SONAR_RANGE);
      ctx.beginPath(); ctx.arc(nose.x, nose.y, Math.max(1, r), robot.h - SONAR_HALF, robot.h + SONAR_HALF); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Robot body
    ctx.save();
    ctx.translate(robot.x, robot.y);
    ctx.rotate(robot.h);
    ctx.fillStyle = colors.text;
    for (const [wx, wy] of [[-12, -16], [4, -16], [-12, 11], [4, 11]]) { roundRect(wx, wy, 11, 5, 1.5); ctx.fill(); }
    roundRect(-17, -11, 34, 22, 4);
    ctx.fillStyle = colors.panel; ctx.fill();
    ctx.strokeStyle = colors.text; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = close ? colors.coral : colors.signal;
    ctx.beginPath(); ctx.arc(13, -5, 2.6, 0, Math.PI * 2); ctx.arc(13, 5, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = colors.muted;
    ctx.fillRect(-10, -4, 14, 8);
    ctx.restore();

    if (manual) {
      ctx.fillStyle = colors.signal;
      ctx.font = '500 11px "Martian Mono", monospace';
      ctx.fillText('manual', robot.x + 22, robot.y - 18);
    }
  }

  let hudTick = 0;
  function updateHud(force) {
    const now = performance.now();
    if (!force && now - hudTick < 120) return;
    hudTick = now;
    hud.dist.textContent = robot.sonar < SONAR_RANGE ? `${Math.max(2, Math.round(robot.sonar / 3))} cm` : 'clear';
    hud.dist.style.color = robot.sonar < 70 ? colors.coral : '';
    const deg = Math.round(((robot.h * 180) / Math.PI + 450) % 360);
    hud.hdg.textContent = `${String(deg).padStart(3, '0')}°`;
    hud.spd.textContent = `${(Math.abs(robot.v) / 300).toFixed(2)} m/s`;
    hud.laps.textContent = robot.laps;
    hud.dodge.textContent = robot.dodges;
  }

  function loop(t) {
    if (!running) return;
    const dt = Math.min(0.033, (t - last) / 1000 || 0.016);
    last = t;
    step(dt);
    draw();
    updateHud();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running || REDUCED || !visible || document.hidden) return;
    running = true; last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function staticFrame() {
    for (let i = 0; i < 90; i++) step(1 / 60);
    draw(); updateHud(true);
  }

  function setDrive(on) {
    manual = on;
    hud.btn?.setAttribute('aria-pressed', String(on));
    const label = hud.btn?.querySelector('.drive-label');
    if (label) label.textContent = on ? 'Driving: arrows or WASD, Esc to stop' : 'Take the wheel';
    if (!on) robot.idx = nearestIndex(0, N, true);
    if (REDUCED) { draw(); updateHud(true); }
  }

  // ---- Events ----
  readColors();
  layout();
  if (REDUCED) staticFrame();

  new ResizeObserver(() => { layout(); if (REDUCED || !running) { draw(); updateHud(true); } }).observe(hero);
  window.addEventListener('themechange', () => { readColors(); if (!running) draw(); });

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { threshold: 0.05 }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  const setPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    pointer.active = x >= 0 && y >= 64 && x <= r.width && y <= r.height;
    pointer.x = x; pointer.y = y;
  };
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') setPointer(e); }, { passive: true });
  hero.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') pointer.active = false; });
  hero.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') setPointer(e); }, { passive: true });
  window.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') setTimeout(() => (pointer.active = false), 500); });

  hero.addEventListener('click', (e) => {
    if (e.target.closest('a, button, .hud')) return;
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (y < 64) return;
    cones.push({ x, y });
    if (cones.length > 6) cones.shift();
    if (!running) draw();
  });

  hud.btn?.addEventListener('click', () => setDrive(!manual));

  window.addEventListener('keydown', (e) => {
    if (!manual || isTyping() || anyDialogOpen()) return;
    const map = { ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown', ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', w: 'w', a: 'a', s: 's', d: 'd2' };
    const k = map[e.key] || map[e.key.toLowerCase()];
    if (k) { keys[k] = true; e.preventDefault(); }
    if (e.key === 'Escape') setDrive(false);
  });
  window.addEventListener('keyup', (e) => {
    const map = { ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown', ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', w: 'w', a: 'a', s: 's', d: 'd2' };
    const k = map[e.key] || map[e.key.toLowerCase()];
    if (k) keys[k] = false;
  });

  start();

  return {
    toggleDrive() {
      setDrive(!manual);
      if (manual) hero.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
    },
    isManual: () => manual,
    reset() { cones.length = 0; robot.dodges = 0; robot.laps = 0; setDrive(false); layout(); draw(); updateHud(true); }
  };
})();

/* ==========================================================================
   Boot log (first visit per session)
   ========================================================================== */
function initBoot() {
  const boot = $('#boot');
  const log = $('#bootLog');
  if (!boot || !log || REDUCED || sessionStorage.getItem('mikkei-booted')) return;
  sessionStorage.setItem('mikkei-booted', '1');
  boot.hidden = false;
  const lines = [
    'mikkei bios v4.0, panabo city',
    'checking sonar ............ <span class="ok">ok</span>',
    'calibrating line array .... <span class="ok">ok</span>',
    'loading record ............ 1 title, 1 qualification, 1 podium',
    'placing robot on track',
  ];
  let i = 0, done = false;
  const finish = () => {
    if (done) return; done = true;
    boot.classList.add('is-done');
    setTimeout(() => (boot.hidden = true), 320);
    window.removeEventListener('keydown', finish);
    boot.removeEventListener('click', finish);
  };
  const tick = () => {
    if (done) return;
    if (i < lines.length) { log.innerHTML += (i ? '\n' : '') + lines[i++]; setTimeout(tick, 130); }
    else setTimeout(finish, 220);
  };
  window.addEventListener('keydown', finish);
  boot.addEventListener('click', finish);
  tick();
}

/* ==========================================================================
   Clock, nav spy
   ========================================================================== */
function initClock() {
  const el = $('#clock');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: true });
  const tick = () => (el.textContent = `Panabo ${fmt.format(new Date())}`);
  tick();
  setInterval(tick, 15000);
}

function initNavSpy() {
  const links = $$('.nav-links a');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('is-on', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['hero', 'record', 'log', 'projects', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) obs.observe(s); });
}

/* ==========================================================================
   Build log: chapter rail + scroll-drawn trace
   ========================================================================== */
function initBuildLog() {
  const wrap = $('#chapters');
  const svg = $('#trace');
  const base = $('#traceBase');
  const live = $('#traceLive');
  const chapters = $$('.chapter', wrap);
  const railLinks = $$('.rail-list a');
  if (!wrap || !svg || !chapters.length) return;

  let pads = [], len = 0, lastY = 1;
  const NS = 'http://www.w3.org/2000/svg';

  const build = () => {
    const w = svg.getBoundingClientRect().width || 48;
    const h = wrap.offsetHeight;
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    const x0 = 10, x1 = w - 12;
    const ys = chapters.map((c) => c.offsetTop + 34);
    let d = `M ${x0} 0`;
    ys.forEach((y, i) => {
      d += ` L ${x0} ${y}`;
      if (i < ys.length - 1) {
        const mid = (y + ys[i + 1]) / 2;
        d += ` L ${x0} ${mid - 60} L ${x1} ${mid - 40} L ${x1} ${mid + 20} L ${x0} ${mid + 40}`;
      }
    });
    base.setAttribute('d', d); live.setAttribute('d', d);
    len = live.getTotalLength();
    live.style.strokeDasharray = `${len}`;
    lastY = ys[ys.length - 1];
    $$('.pad', svg).forEach((p) => p.remove());
    pads = ys.map((y) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', x0); c.setAttribute('cy', y); c.setAttribute('r', 6); c.setAttribute('class', 'pad');
      svg.appendChild(c);
      return { el: c, y };
    });
    update();
  };

  const update = () => {
    const top = wrap.getBoundingClientRect().top;
    const drawnY = window.innerHeight * 0.55 - top;
    const p = clamp(drawnY / lastY, 0, 1);
    live.style.strokeDashoffset = `${len * (1 - p)}`;
    pads.forEach((pd) => pd.el.classList.toggle('is-on', drawnY >= pd.y - 2));
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  new ResizeObserver(build).observe(wrap);
  document.fonts?.ready.then(build);

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      railLinks.forEach((a) => a.classList.toggle('is-on', a.dataset.ch === e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  chapters.forEach((c) => obs.observe(c));
}

/* ==========================================================================
   Projects + datasheet modal
   ========================================================================== */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function renderProjects(filter = 'all') {
  const grid = $('#projectGrid');
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = list.map((p, i) => `
    <article class="sheet ${filter === 'all' && i === 0 ? 'is-lead' : ''}">
      <button type="button" class="sheet-media" data-sheet="${p.id}" aria-label="Open the datasheet for ${esc(p.title)}">
        <img src="${p.image}" alt="" loading="lazy" style="object-position:${p.pos}" />
        <span class="sheet-code mono">${p.code}</span>
      </button>
      <div class="sheet-body">
        <h3 class="sheet-title">${esc(p.title)}</h3>
        <p class="sheet-desc">${esc(p.summary)}</p>
        <dl class="sheet-specs mono">
          <dt>type</dt><dd>${esc(p.type)}</dd>
          <dt>stack</dt><dd>${p.tags.map(esc).join(', ')}</dd>
          <dt>status</dt><dd>${esc(p.status)}</dd>
        </dl>
        <div class="sheet-actions">
          <button type="button" class="sheet-open" data-sheet="${p.id}">Open datasheet</button>
          <a class="sheet-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">Source on GitHub</a>
        </div>
      </div>
    </article>`).join('');
}

function openSheet(id) {
  const p = PROJECTS.find((x) => x.id === id);
  const dlg = $('#sheetModal');
  if (!p || !dlg) return;
  const img = $('#smImg');
  img.src = p.image; img.alt = `Screenshot of ${p.title}`; img.style.objectPosition = p.pos; img.hidden = false;
  $('#smCode').textContent = `${p.code}, ${p.type.toLowerCase()}`;
  $('#smTitle').textContent = p.title;
  $('#smDesc').textContent = p.summary;
  $('#smList').innerHTML = p.highlights.map((h) => `<li>${esc(h)}</li>`).join('');
  $('#smStack').innerHTML = p.tags.map((t) => `<li>${esc(t)}</li>`).join('');
  $('#smActions').innerHTML = `
    <a class="btn btn-signal" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">View project</a>
    <a class="btn btn-ghost" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">Source code</a>
    ${p.petsim ? '<button type="button" class="btn btn-ghost" data-run-petsim>Play the mini version</button>' : ''}`;
  dlg.showModal();
}

function initProjects() {
  renderProjects();
  const filters = $$('.filter');
  filters.forEach((b) => b.addEventListener('click', () => {
    filters.forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', String(x === b)); });
    renderProjects(b.dataset.filter);
  }));

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-sheet]');
    if (t) openSheet(t.dataset.sheet);
    if (e.target.closest('[data-run-petsim]')) { $('#sheetModal').close(); PetSim.open(); }
  });

  const dlg = $('#sheetModal');
  $('#smClose')?.addEventListener('click', () => dlg.close());
  lightDismiss(dlg);
}

function lightDismiss(dlg) {
  dlg?.addEventListener('click', (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dlg.close();
  });
}

/* ==========================================================================
   PetSim mini (easter egg, saves to localStorage)
   ========================================================================== */
const PetSim = (() => {
  const dlg = $('#petsim');
  const out = $('#petOut');
  const form = $('#petForm');
  const input = $('#petInput');
  const KEY = 'mikkei-petsim';
  const fresh = () => ({ name: 'Maruzensky', type: 'Horse', level: 1, exp: 0, energy: 12, hunger: 3, day: 1 });
  let s;
  try { s = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { s = fresh(); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(s));
  const maxExp = () => s.level * 50;
  const stage = () => (s.level < 3 ? 'Baby' : s.level < 6 ? 'Child' : s.level < 10 ? 'Teen' : 'Adult');
  const mood = () => (s.energy <= 2 ? 'Exhausted' : s.hunger >= 8 ? 'Hungry' : s.energy <= 5 ? 'Tired' : 'Happy');

  const print = (html) => { out.innerHTML += html + '\n'; out.scrollTop = out.scrollHeight; };
  const bar = () => `[${'|'.repeat(s.energy)}${' '.repeat(12 - s.energy)}]`;
  const status = () => print(
`<span class="m">─────────── PET INFORMATION ───────────</span>
Owner         : Mike
Name          : ${esc(s.name)}
Type          : ${s.type}
Day           : ${s.day}
Level         : ${s.level}
Exp           : ${s.exp}/${maxExp()}
Growth Status : ${stage()}
Energy        : <span class="g">${bar()}</span> -> ${s.energy}/12
Hunger        : ${s.hunger}/10
Current Mood  : <span class="y">${mood()}</span>`);

  const gainExp = (n) => {
    s.exp += n;
    print(`<span class="g">+${n} exp</span>`);
    while (s.exp >= maxExp()) {
      s.exp -= maxExp(); s.level++;
      print(`<span class="y">★ ${esc(s.name)} reached level ${s.level}! Growth status: ${stage()}</span>`);
    }
  };

  const cmds = {
    help() {
      print(`<span class="m">commands:</span> status, feed, train, play, sleep, rename &lt;name&gt;, clear, reset, exit`);
    },
    status,
    feed() {
      if (s.hunger === 0) return print(`${esc(s.name)} is full and ignores the hay.`);
      s.hunger = Math.max(0, s.hunger - 4); s.energy = Math.min(12, s.energy + 1);
      print(`${esc(s.name)} munches some hay. Hunger ${s.hunger}/10.`);
    },
    train() {
      if (s.energy < 3) return print(`<span class="r">${esc(s.name)} is too tired to train. Try sleep.</span>`);
      if (s.hunger >= 9) return print(`<span class="r">${esc(s.name)} is too hungry to train. Try feed.</span>`);
      s.energy -= 3; s.hunger = Math.min(10, s.hunger + 2);
      const n = 20 + Math.floor(Math.random() * 16);
      print(`${esc(s.name)} runs drills around the arena.`);
      gainExp(n);
    },
    play() {
      if (s.energy < 1) return print(`<span class="r">${esc(s.name)} can barely stand. Try sleep.</span>`);
      s.energy -= 1; s.hunger = Math.min(10, s.hunger + 1);
      print(`You play fetch. ${esc(s.name)} looks pleased.`);
      gainExp(8);
    },
    sleep() {
      s.energy = 12; s.hunger = Math.min(10, s.hunger + 2); s.day++;
      print(`<span class="m">zzz…</span> Day ${s.day}. ${esc(s.name)} wakes up rested.`);
    },
    rename(arg) {
      const n = (arg || '').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 16);
      if (!n) return print('usage: rename &lt;name&gt;');
      s.name = n; print(`Your pet is now called ${esc(n)}.`);
    },
    clear() { out.innerHTML = ''; },
    reset() { s = fresh(); print('Save wiped. A new foal arrives.'); },
    exit() { dlg.close(); }
  };

  const run = (line) => {
    const [cmd, ...rest] = line.trim().split(/\s+/);
    if (!cmd) return;
    print(`<span class="y">&gt; ${esc(line.trim())}</span>`);
    const fn = cmds[cmd.toLowerCase()];
    if (fn) fn(rest.join(' ')); else print(`<span class="r">unknown command: ${esc(cmd)}.</span> Type help.`);
    save();
  };

  form?.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); input.value = ''; });
  $$('[data-pet]', dlg).forEach((b) => b.addEventListener('click', () => { run(b.dataset.pet); input.focus(); }));
  $('#petClose')?.addEventListener('click', () => dlg.close());
  lightDismiss(dlg);

  return {
    open() {
      if (!dlg || dlg.open) return;
      if (!out.textContent) {
        print(`<span class="y">PetSim RPG</span>, mini edition. The full game is Java: see project MD-J02.`);
        print(`<span class="m">Your progress saves in this browser.</span>`);
        status();
        cmds.help();
      }
      dlg.showModal();
      input.focus();
    }
  };
})();

/* ==========================================================================
   Command palette
   ========================================================================== */
function initPalette() {
  const dlg = $('#palette');
  const input = $('#paletteInput');
  const list = $('#paletteList');
  if (!dlg) return;

  const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
  const commands = [
    { name: 'Go to the record', hint: 'awards', run: go('record') },
    { name: 'Go to the build log', hint: 'experience', run: go('log') },
    { name: 'Go to projects', hint: 'websites', run: go('projects') },
    { name: 'Go to contact', hint: 'email', run: go('contact') },
    { name: 'Take the wheel', hint: 'D', keys: 'drive robot', run: () => Arena?.toggleDrive() },
    { name: 'Reset the arena', hint: 'clear cones', run: () => Arena?.reset() },
    { name: 'Switch theme', hint: 'T', keys: 'dark light mat', run: toggleTheme },
    { name: 'Copy my email', hint: FALLBACK_EMAIL, run: () => navigator.clipboard?.writeText(FALLBACK_EMAIL) },
    { name: 'Open GitHub', hint: 'new tab', run: () => window.open('https://github.com/mikkei-chester', '_blank', 'noopener') },
    { name: 'Play PetSim', hint: '`', keys: 'petsim game pet easter', run: () => PetSim.open() },
    ...PROJECTS.map((p) => ({ name: `Open datasheet: ${p.title}`, hint: p.code, keys: p.tags.join(' '), run: () => openSheet(p.id) }))
  ];

  let shown = [], sel = 0;
  const render = () => {
    const q = input.value.trim().toLowerCase();
    shown = commands.filter((c) => !q || `${c.name} ${c.hint} ${c.keys || ''}`.toLowerCase().includes(q));
    sel = clamp(sel, 0, Math.max(0, shown.length - 1));
    list.innerHTML = shown.length
      ? shown.map((c, i) => `<li role="option" id="pc-${i}" aria-selected="${i === sel}" data-i="${i}"><span class="p-name">${esc(c.name)}</span><span class="p-hint mono">${esc(c.hint)}</span></li>`).join('')
      : '<li class="palette-empty">No command matches. Try "projects" or "petsim".</li>';
    input.setAttribute('aria-activedescendant', shown.length ? `pc-${sel}` : '');
    $(`#pc-${sel}`, list)?.scrollIntoView({ block: 'nearest' });
  };
  const exec = (i) => { const c = shown[i]; if (!c) return; dlg.close(); setTimeout(c.run, 30); };

  input.addEventListener('input', () => { sel = 0; render(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { sel = (sel + 1) % Math.max(1, shown.length); render(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % Math.max(1, shown.length); render(); e.preventDefault(); }
    if (e.key === 'Enter') { e.preventDefault(); if (input.value.trim().toLowerCase() === 'petsim' && !shown.length) { dlg.close(); PetSim.open(); } else exec(sel); }
  });
  list.addEventListener('click', (e) => { const li = e.target.closest('[data-i]'); if (li) exec(Number(li.dataset.i)); });
  list.addEventListener('mousemove', (e) => { const li = e.target.closest('[data-i]'); if (li && Number(li.dataset.i) !== sel) { sel = Number(li.dataset.i); render(); } });
  lightDismiss(dlg);

  const open = () => { if (anyDialogOpen()) return; input.value = ''; sel = 0; render(); dlg.showModal(); input.focus(); };
  $('#cmdOpen')?.addEventListener('click', open);

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); return; }
    if (isTyping() || anyDialogOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); open(); }
    else if (e.key === '`') { e.preventDefault(); PetSim.open(); }
    else if (e.key.toLowerCase() === 't') toggleTheme();
    else if (e.key.toLowerCase() === 'd' && !Arena?.isManual()) Arena?.toggleDrive();
  });
}

/* ==========================================================================
   Copy + contact form
   ========================================================================== */
function initCopy() {
  $$('[data-copy]').forEach((btn) => {
    const label = $('.copy-label', btn) || btn;
    const original = label.textContent;
    let t;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add('copied');
        label.textContent = 'Copied to clipboard';
        clearTimeout(t);
        t = setTimeout(() => { btn.classList.remove('copied'); label.textContent = original; }, 1600);
      } catch { window.location.href = `mailto:${btn.dataset.copy}`; }
    });
  });
}

function initContactForm() {
  const form = $('#contactForm');
  const status = $('#formStatus');
  const btn = $('#submitBtn');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const mailto = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      status.hidden = false;
      status.className = 'form-status';
      status.innerHTML = `Direct sending isn't switched on yet. <a href="${mailto}">Open this message in your email app</a> instead.`;
      return;
    }
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    data.append('subject', `Portfolio message from ${name}`);
    data.append('from_name', 'Mikkei Portfolio');
    btn.disabled = true;
    $('.btn-label', btn).textContent = 'Sending…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      status.hidden = false; status.className = 'form-status success';
      status.textContent = 'Message sent. I reply within a day or two.';
      form.reset();
    } catch {
      status.hidden = false; status.className = 'form-status error';
      status.innerHTML = `The message didn't send. Email me at <a href="mailto:${FALLBACK_EMAIL}">${FALLBACK_EMAIL}</a>.`;
    } finally {
      btn.disabled = false;
      $('.btn-label', btn).textContent = 'Send message';
    }
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initBoot();
  $('#themeToggle')?.addEventListener('click', toggleTheme);
  initClock();
  initNavSpy();
  initBuildLog();
  initProjects();
  initPalette();
  initCopy();
  initContactForm();
});
