/*
 * One line, any field. A veena string is plucked and becomes a price chart, an
 * LED truck, a school register, folded metal, a GST bill. Between them it is
 * always a string again. Move the pointer across it and it rings.
 *
 * Plain canvas 2D, no dependencies. Everything drawn is an example.
 */

type Vec2 = [number, number];
type Pen = CanvasRenderingContext2D;
type Scene = {
  line: Vec2[];
  /** What appears around the finished line. k runs from 0 to 1. */
  detail: (pen: Pen, k: number, time: number) => void;
};

export type LineOptions = {
  onScene?: (index: number) => void;
  /** Draw one finished scene instead of animating. */
  still?: number;
};

export type LineControl = { show: (index: number) => void; stop: () => void };

const SAMPLES = 280;
const BOX: Vec2 = [440, 320]; // every scene is drawn inside this box, centred on 0,0
const LIME = "200, 255, 0";
const STEEL = "207, 220, 247";
const BLUE = "111, 134, 196";
const NIGHT = "#070b19";

// Seconds within one scene.
const T = { form: 0.55, spread: 0.55, settle: 0.95, detail: 1.45, detailEnd: 2.9, end: 6.4 };

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const out = (k: number) => 1 - (1 - k) ** 3;
/** Share of k that belongs to item i of n, so items arrive one after another. */
const turn = (k: number, i: number, n: number) => out(clamp(k * (1 + (n - 1) * 0.28) - i * 0.28));

/** Evenly spread samples along a run of corner points. */
const sample = (points: Vec2[]): Vec2[] => {
  const lengths = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  const total = lengths.reduce((a, b) => a + b, 0);
  let index = 0;
  let before = 0;
  return Array.from({ length: SAMPLES }, (_, i): Vec2 => {
    const at = (i / (SAMPLES - 1)) * total;
    while (index < lengths.length - 1 && at > before + lengths[index]) before += lengths[index++];
    const k = clamp((at - before) / lengths[index]);
    return [
      lerp(points[index][0], points[index + 1][0], k),
      lerp(points[index][1], points[index + 1][1], k),
    ];
  });
};

const bend = (a: Vec2, c: Vec2, b: Vec2): Vec2[] =>
  Array.from({ length: 17 }, (_, i): Vec2 => {
    const k = i / 16;
    return [
      (1 - k) ** 2 * a[0] + 2 * k * (1 - k) * c[0] + k * k * b[0],
      (1 - k) ** 2 * a[1] + 2 * k * (1 - k) * c[1] + k * k * b[1],
    ];
  });

const arch = (x: number, y: number, r: number): Vec2[] =>
  Array.from({ length: 13 }, (_, i): Vec2 => [
    x + r * Math.cos((i / 12) * Math.PI),
    y - r * Math.sin((i / 12) * Math.PI),
  ]);

const bar = (pen: Pen, x: number, y: number, w: number, h: number, color: string, r = 2) => {
  pen.beginPath();
  pen.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.min(r, w / 2, h / 2));
  pen.fillStyle = color;
  pen.fill();
};

const write = (pen: Pen, text: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = "left", weight = 600) => {
  pen.font = `${weight} ${size}px "Anek Latin", system-ui, sans-serif`;
  pen.textAlign = align;
  pen.textBaseline = "middle";
  pen.fillStyle = color;
  pen.fillText(text, x, y);
};

/* ── Finance: a price line with its candles ── */
const CLOSES = [78, 92, 60, 66, 34, 52, 58, 18, -14, 2, 12, -34, -20, -62, -78, -104];
const closeX = (i: number) => -192 + i * 25.6;
const finance: Scene = {
  // A smooth curve through every close (Catmull-Rom).
  line: CLOSES.slice(1).flatMap((_, i): Vec2[] => {
    const [a, b, c, d] = [-1, 0, 1, 2].map((n) => CLOSES[clamp(i + n, 0, CLOSES.length - 1)]);
    return Array.from({ length: 12 }, (_, n): Vec2 => {
      const k = n / 11;
      const y = b + 0.5 * k * (c - a + k * (2 * a - 5 * b + 4 * c - d + k * (3 * (b - c) + d - a)));
      return [closeX(i + k), y];
    });
  }),
  detail: (pen, k, time) => {
    pen.lineWidth = 1;
    for (let y = -120; y <= 120; y += 40) {
      pen.strokeStyle = `rgba(${STEEL}, ${0.1 * k})`;
      pen.beginPath();
      pen.moveTo(-212, y);
      pen.lineTo(-212 + 424 * out(k), y);
      pen.stroke();
    }
    CLOSES.forEach((close, i) => {
      const on = turn(k, i, CLOSES.length);
      const open = i ? CLOSES[i - 1] : close + 20;
      const top = Math.min(open, close);
      const size = Math.max(8, Math.abs(open - close));
      const rising = close < open;
      const x = closeX(i);
      pen.strokeStyle = `rgba(${rising ? STEEL : BLUE}, ${0.65 * on})`;
      pen.lineWidth = 1.4;
      pen.beginPath();
      pen.moveTo(x, top - 11 * on);
      pen.lineTo(x, top + size + 9 * on);
      pen.stroke();
      bar(pen, x - 7, top + (size * (1 - on)) / 2, 14, size * on, rising ? `rgba(${STEEL}, 0.42)` : `rgba(${BLUE}, 0.55)`);
      const volume = 10 + ((i * 37) % 23);
      bar(pen, x - 7, 146 - volume * on, 14, volume * on, `rgba(${BLUE}, 0.28)`);
    });
    const beat = (time * 0.7) % 1;
    const last = CLOSES.length - 1;
    pen.beginPath();
    pen.arc(closeX(last), CLOSES[last], 5 + 20 * beat, 0, Math.PI * 2);
    pen.strokeStyle = `rgba(${LIME}, ${0.6 * (1 - beat) * k})`;
    pen.lineWidth = 1.6;
    pen.stroke();
    pen.beginPath();
    pen.arc(closeX(last), CLOSES[last], 5 * k, 0, Math.PI * 2);
    pen.fillStyle = `rgb(${LIME})`;
    pen.fill();
  },
};

/* ── Advertising: an LED truck, and the people looking at it ── */
const PEOPLE = [
  { x: -196, y: 108, s: 1.1, looking: true },
  { x: -156, y: 92, s: 0.92, looking: true },
  { x: 136, y: 90, s: 0.86, looking: false },
  { x: 166, y: 110, s: 1.1, looking: true },
  { x: 206, y: 94, s: 0.92, looking: true },
];
const advertising: Scene = {
  line: [
    [-128, 76], [-128, -78], [52, -78], [52, -26], [86, -26], [114, 18], [114, 76],
    ...arch(68, 76, 23), ...arch(-82, 76, 23), [-128, 76],
  ],
  detail: (pen, k, time) => {
    pen.lineWidth = 1.5;
    pen.strokeStyle = `rgba(${STEEL}, ${0.32 * k})`;
    pen.beginPath();
    pen.moveTo(-216 * k, 95);
    pen.lineTo(216 * k, 95);
    pen.stroke();
    pen.setLineDash([20, 16]);
    pen.lineDashOffset = time * 34;
    pen.beginPath();
    pen.moveTo(-216 * k, 128);
    pen.lineTo(216 * k, 128);
    pen.stroke();
    pen.setLineDash([]);

    const sweep = (Math.sin(time * 0.9) + 1) / 2;
    const light = pen.createLinearGradient(-116, -66, 40, 40);
    light.addColorStop(0, `rgba(${LIME}, ${0.95 * k})`);
    light.addColorStop(clamp(0.25 + sweep * 0.5), `rgba(63, 208, 184, ${0.95 * k})`);
    light.addColorStop(1, `rgba(124, 150, 255, ${0.95 * k})`);
    pen.fillStyle = light;
    pen.fillRect(-116, -66, 156 * out(k), 106);
    pen.beginPath();
    pen.moveTo(60, -16);
    pen.lineTo(81, -16);
    pen.lineTo(101, 16);
    pen.lineTo(60, 16);
    pen.closePath();
    pen.fillStyle = `rgba(${BLUE}, ${0.75 * k})`;
    pen.fill();
    [-82, 68].forEach((x) => {
      pen.beginPath();
      pen.arc(x, 78, 17 * out(k), 0, Math.PI * 2);
      pen.fillStyle = NIGHT;
      pen.fill();
      pen.strokeStyle = `rgba(${STEEL}, ${0.75 * k})`;
      pen.lineWidth = 3;
      pen.stroke();
    });

    PEOPLE.forEach((p, i) => {
      const on = turn(k, i, PEOPLE.length);
      pen.fillStyle = `rgba(${p.looking ? STEEL : BLUE}, ${0.62 * on})`;
      pen.beginPath();
      pen.arc(p.x, p.y - 52 * p.s, 8 * p.s, 0, Math.PI * 2);
      pen.fill();
      pen.beginPath();
      pen.roundRect(p.x - 11 * p.s, p.y - 40 * p.s, 22 * p.s, 44 * p.s, [10 * p.s, 10 * p.s, 0, 0]);
      pen.fill();
      if (!p.looking) return;
      const w = 34 * p.s * on;
      const h = 76 * p.s * on;
      pen.strokeStyle = `rgba(${LIME}, ${on})`;
      pen.lineWidth = 1.8;
      pen.strokeRect(p.x - w / 2, p.y - 28 * p.s - h / 2, w, h);
    });
    const seen = Math.round(clamp(k * 1.15) * PEOPLE.filter((p) => p.looking).length);
    write(pen, String(seen), -214, -126, 38, `rgba(${LIME}, ${k})`, "left", 700);
    write(pen, "people looking", -188, -122, 16, `rgba(${STEEL}, ${0.85 * k})`, "left", 500);
  },
};

/* ── Education: a register, marked ── */
const DAYS = [58, 72, 50, 80, 66];
const education: Scene = {
  line: [
    [0, 112], [0, -72],
    ...bend([0, -72], [-70, -124], [-186, -104]), [-186, 84],
    ...bend([-186, 84], [-70, 64], [0, 112]),
    ...bend([0, 112], [70, 64], [186, 84]), [186, -104],
    ...bend([186, -104], [70, -124], [0, -72]),
  ],
  detail: (pen, k) => {
    for (let i = 0; i < 5; i++) {
      const on = turn(k, i, 5);
      const y = -70 + i * 29;
      bar(pen, -164, y, [84, 66, 92, 74, 58][i] * on, 9, `rgba(${STEEL}, 0.4)`, 4);
      const mark: Vec2[] = [[-46, y + 4], [-39, y + 11], [-25, y - 5]];
      const reach = span(k, 0.35 + i * 0.11, 0.6 + i * 0.1);
      if (!reach) continue;
      pen.beginPath();
      pen.moveTo(...mark[0]);
      const first = clamp(reach / 0.4);
      pen.lineTo(lerp(mark[0][0], mark[1][0], first), lerp(mark[0][1], mark[1][1], first));
      if (reach > 0.4) {
        const second = (reach - 0.4) / 0.6;
        pen.lineTo(lerp(mark[1][0], mark[2][0], second), lerp(mark[1][1], mark[2][1], second));
      }
      pen.strokeStyle = `rgb(${LIME})`;
      pen.lineWidth = 3;
      pen.stroke();
    }
    write(pen, "Attendance", 30, -68, 16, `rgba(${STEEL}, ${0.9 * k})`, "left", 600);
    DAYS.forEach((h, i) => {
      const on = turn(k, i, DAYS.length);
      bar(pen, 32 + i * 27, 50 - h * on, 18, h * on, i === 3 ? `rgba(${LIME}, 0.9)` : `rgba(${BLUE}, 0.7)`);
      write(pen, "MTWTF"[i], 41 + i * 27, 64, 13, `rgba(${STEEL}, ${0.65 * on})`, "center", 500);
    });
  },
};

/* ── Manufacturing: a sketched profile, folded into metal ── */
const PROFILE: Vec2[] = [[-172, 96], [-150, 74], [-150, -32], [62, -32], [62, 118], [84, 140]];
const FACES = [0.2, 0.34, 1, 0.5, 0.62];
const manufacturing: Scene = {
  line: PROFILE,
  detail: (pen, k, time) => {
    const dx = 124 * out(k);
    const dy = -82 * out(k);
    FACES.forEach((light, i) => {
      const [ax, ay] = PROFILE[i];
      const [bx, by] = PROFILE[i + 1];
      const shade = pen.createLinearGradient((ax + bx) / 2, (ay + by) / 2, (ax + bx) / 2 + dx, (ay + by) / 2 + dy);
      const sheen = 0.5 + 0.34 * Math.sin(time * 0.8 + i * 1.3);
      const steel = (gain: number) => {
        const v = clamp(light * gain, 0, 1.12);
        return `rgba(${20 + 170 * v}, ${28 + 180 * v}, ${50 + 190 * v}, ${clamp(k * 3)})`;
      };
      shade.addColorStop(0, steel(0.8));
      shade.addColorStop(clamp(sheen - 0.16, 0.01, 0.97), steel(0.62));
      shade.addColorStop(clamp(sheen, 0.02, 0.98), steel(1.12));
      shade.addColorStop(clamp(sheen + 0.16, 0.03, 0.99), steel(0.6));
      shade.addColorStop(1, steel(0.4));
      pen.beginPath();
      pen.moveTo(ax, ay);
      pen.lineTo(bx, by);
      pen.lineTo(bx + dx, by + dy);
      pen.lineTo(ax + dx, ay + dy);
      pen.closePath();
      pen.fillStyle = shade;
      pen.fill();
      pen.strokeStyle = `rgba(${STEEL}, ${0.22 * k})`;
      pen.lineWidth = 1;
      pen.stroke();
    });
    const label = `rgba(${STEEL}, ${span(k, 0.5, 1)})`;
    write(pen, "95", -164, 22, 17, label, "right");
    write(pen, "190", -44, -14, 17, label, "center");
    write(pen, "140", 50, 48, 17, label, "right");
  },
};

/* ── Retail: a GST bill that adds up ── */
const TEETH = 9;
const retail: Scene = {
  line: [
    [-100, -148], [100, -148], [100, 132],
    ...Array.from({ length: TEETH * 2 }, (_, i): Vec2 => [100 - ((i + 1) * 100) / TEETH, i % 2 ? 132 : 148]),
    [-100, -148],
  ],
  detail: (pen, k) => {
    bar(pen, -100, -148, 200, 280 * out(k), `rgba(${BLUE}, 0.13)`);
    bar(pen, -78, -126, 74 * out(k), 13, `rgba(${STEEL}, 0.75)`, 3);
    [[88, 34], [66, 42], [98, 30], [74, 38]].forEach(([name, price], i) => {
      const on = turn(k, i, 7);
      const y = -92 + i * 24;
      bar(pen, -78, y, name * on, 8, `rgba(${STEEL}, 0.34)`, 4);
      bar(pen, 78 - price * on, y, price * on, 8, `rgba(${STEEL}, 0.34)`, 4);
    });
    pen.strokeStyle = `rgba(${STEEL}, ${0.35 * k})`;
    pen.lineWidth = 1.2;
    pen.setLineDash([4, 5]);
    pen.beginPath();
    pen.moveTo(-78, 14);
    pen.lineTo(-78 + 156 * out(k), 14);
    pen.stroke();
    pen.setLineDash([]);
    [["Subtotal", "₹2,000"], ["GST 18%", "₹360"], ["Total", "₹2,360"]].forEach(([name, sum], i) => {
      const on = turn(k, i + 4, 7);
      const y = [36, 62, 98][i];
      const color = i === 2 ? `rgba(${LIME}, ${on})` : `rgba(${STEEL}, ${0.88 * on})`;
      const size = i === 2 ? 23 : 16;
      write(pen, name, -78, y, size, color, "left", i === 2 ? 700 : 500);
      write(pen, sum, 78, y, size, color, "right", i === 2 ? 700 : 500);
    });
  },
};

const SCENES = [finance, advertising, education, manufacturing, retail];
const LINES = SCENES.map((s) => sample(s.line));
const STRING = sample([[-206, 0], [206, 0]]);

export function mountLine(canvas: HTMLCanvasElement, options: LineOptions = {}): LineControl {
  const context = canvas.getContext("2d");
  if (!context) return { show: () => {}, stop: () => {} };
  const pen: Pen = context;

  const calm = options.still !== undefined || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let scale = 1;
  let scene = options.still ?? 0;
  let clock = calm ? T.end : 0.3; // the first visit gets to the first shape sooner
  let chosen = false; // once someone picks a field, stay on it
  let from = STRING;
  let leaving: { scene: number; k: number } | undefined;
  let points: Vec2[] = LINES[scene];
  let last = 0;
  let frame = 0;
  const push = new Float32Array(SAMPLES * 2);
  const speed = new Float32Array(SAMPLES * 2);

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    scale = Math.min((width * 0.94) / BOX[0], (height * 0.94) / BOX[1]);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const settle = (t: number) => {
    const straight = ease(span(t, 0, 0.6));
    const rung = Math.max(0, t - 0.25);
    const ring = 30 * span(t, 0.15, 0.4) * Math.exp(-rung * 2.2) * Math.cos(rung * 30);
    points = LINES[scene].map((goal, i): Vec2 => {
      const at = i / (SAMPLES - 1);
      const formed = ease(span(t, T.form + at * T.spread, T.form + at * T.spread + T.settle));
      const x = lerp(from[i][0], STRING[i][0], straight);
      const y = lerp(from[i][1], STRING[i][1], straight) + ring * Math.sin(Math.PI * at);
      return [lerp(x, goal[0], formed) + push[i * 2], lerp(y, goal[1], formed) + push[i * 2 + 1]];
    });
  };

  const draw = (time: number) => {
    settle(clock);
    pen.clearRect(0, 0, width, height);
    pen.save();
    pen.translate(width / 2, height / 2);
    pen.scale(scale, scale);
    pen.lineCap = "round";
    pen.lineJoin = "round";

    if (leaving) {
      pen.globalAlpha = 1 - span(clock, 0, 0.35);
      if (pen.globalAlpha > 0.01) SCENES[leaving.scene].detail(pen, leaving.k, time);
      else leaving = undefined;
      pen.globalAlpha = 1;
    }
    const k = span(clock, T.detail, T.detailEnd);
    if (k > 0) SCENES[scene].detail(pen, k, time);

    pen.beginPath();
    points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
    pen.lineCap = "round";
    pen.lineJoin = "round";
    const weight = 2.6 / Math.sqrt(scale);
    [[weight * 7, 0.05], [weight * 3.4, 0.12], [weight, 1]].forEach(([w, a]) => {
      pen.lineWidth = w;
      pen.strokeStyle = `rgba(${LIME}, ${a})`;
      pen.stroke();
    });
    pen.restore();
  };

  const go = (index: number) => {
    leaving = { scene, k: span(clock, T.detail, T.detailEnd) };
    from = points;
    scene = index;
    clock = calm ? T.end : 0;
    if (calm) leaving = undefined;
    options.onScene?.(index);
    if (calm) draw(0);
  };

  const tick = (now: number) => {
    const step = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    // Wait for the opening animation, so the first shape forms as it leaves.
    if (!document.documentElement.classList.contains("intro")) clock += step;
    if (clock >= T.end && !chosen) go((scene + 1) % SCENES.length);
    const damp = Math.exp(-step * 5);
    for (let i = 0; i < push.length; i++) {
      speed[i] = (speed[i] - push[i] * 420 * step) * damp;
      push[i] += speed[i] * step;
    }
    draw(now / 1000);
    frame = requestAnimationFrame(tick);
  };

  const run = (on: boolean) => {
    if (calm) return;
    cancelAnimationFrame(frame);
    last = performance.now();
    frame = on ? requestAnimationFrame(tick) : 0;
  };

  // Moving across the line plucks the part nearest the pointer.
  const pluck = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const x = (e.clientX - box.left - width / 2) / scale;
    const y = (e.clientY - box.top - height / 2) / scale;
    points.forEach(([lx, ly], i) => {
      const near = 1 - Math.hypot(lx - x, ly - y) / 58;
      if (near <= 0) return;
      const force = near * near * 26;
      speed[i * 2] = clamp(speed[i * 2] + (e.movementX / scale) * force, -520, 520);
      speed[i * 2 + 1] = clamp(speed[i * 2 + 1] + (e.movementY / scale) * force, -520, 520);
    });
  };

  resize();
  draw(0);
  if (calm) document.fonts.ready.then(() => draw(0));
  const sizes = new ResizeObserver(() => {
    resize();
    draw(performance.now() / 1000);
  });
  sizes.observe(canvas);
  const views = new IntersectionObserver(([entry]) => run(entry.isIntersecting));
  views.observe(canvas);
  if (!calm) canvas.addEventListener("pointermove", pluck);

  return {
    show: (index) => {
      chosen = true;
      if (index !== scene) go(index);
    },
    stop: () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      canvas.removeEventListener("pointermove", pluck);
    },
  };
}
