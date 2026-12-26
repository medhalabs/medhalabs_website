/*
 * One line, start to finish: a veena string is plucked, settles into a hand
 * sketch of a flashing, gets read and measured, opens into a flat sheet, and
 * folds bend by bend into metal. Then it returns to a string.
 *
 * Plain canvas 2D, no dependencies. The profiles and dimensions are examples.
 */

export type FoldStage = 0 | 1 | 2 | 3;

export type FoldOptions = {
  onStage?: (stage: FoldStage) => void;
  /** Draw one fixed moment (in seconds) instead of animating. */
  still?: number;
  profile?: number;
};

type Vec2 = [number, number];
type Segment = { length: number; heading: number };

const seg = (length: number, heading: number): Segment => ({ length, heading });

const PROFILES: Segment[][] = [
  // Barge capping
  [seg(28, -45), seg(95, -90), seg(190, 0), seg(140, 90), seg(28, 45)],
  // Box gutter
  [seg(45, 0), seg(130, 90), seg(210, 0), seg(160, -90), seg(40, 0)],
  // Ridge capping
  [seg(26, -95), seg(185, -24), seg(185, 24), seg(26, 95)],
  // Apron flashing
  [seg(30, 0), seg(120, 90), seg(200, 14), seg(34, 74)],
];

const SAMPLES = 220;
const LIME = "200, 255, 0";
const CHALK = "232, 238, 252";

// Moments in the cycle, in seconds.
const T = {
  sketchStart: 1.3,
  sketchEnd: 2.5,
  scanStart: 3.6,
  scanEnd: 5.3,
  openStart: 6.4,
  openEnd: 7.9,
  foldEnd: 10.5,
  closeStart: 14.6,
  end: 16.2,
};

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const rad = (deg: number) => (deg * Math.PI) / 180;
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

/** Corner points of a profile, with each bend folded by folds[i] (0 flat, 1 done). */
const corners = (profile: Segment[], folds: number[]): Vec2[] => {
  const points: Vec2[] = [[0, 0]];
  let heading = 0;
  let cx = 0;
  let cy = 0;
  let total = 0;
  profile.forEach((s, i) => {
    const turn = i === 0 ? s.heading : s.heading - profile[i - 1].heading;
    heading += turn * folds[i];
    const [x, y] = points[i];
    const nx = x + Math.cos(rad(heading)) * s.length;
    const ny = y + Math.sin(rad(heading)) * s.length;
    points.push([nx, ny]);
    cx += ((x + nx) / 2) * s.length;
    cy += ((y + ny) / 2) * s.length;
    total += s.length;
  });
  return points.map(([x, y]) => [x - cx / total, y - cy / total]);
};

/** Evenly spread samples along a run of corner points. */
const sampleLine = (points: Vec2[], lengths: number[]): Vec2[] => {
  const total = lengths.reduce((a, b) => a + b, 0);
  const out: Vec2[] = [];
  let index = 0;
  let before = 0;
  for (let i = 0; i < SAMPLES; i++) {
    const at = (i / (SAMPLES - 1)) * total;
    while (index < lengths.length - 1 && at > before + lengths[index]) {
      before += lengths[index];
      index++;
    }
    const k = clamp((at - before) / lengths[index]);
    out.push([
      lerp(points[index][0], points[index + 1][0], k),
      lerp(points[index][1], points[index + 1][1], k),
    ]);
  }
  return out;
};

export function mountFold(canvas: HTMLCanvasElement, options: FoldOptions = {}) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const ctx: CanvasRenderingContext2D = context;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const still = options.still ?? (reduced ? 12.2 : undefined);

  let width = 0;
  let height = 0;
  let profileIndex = options.profile ?? 0;
  let clock = still ?? 0.8; // the first visit gets to the sketch sooner
  let last = 0;
  let frame = 0;
  let visible = true;
  let stage: FoldStage | -1 = -1;

  // Pointer: a slight lean everywhere, a full turn while dragging the metal.
  let lean = 0;
  let leanTarget = 0;
  let turnYaw = 0;
  let turnPitch = 0;
  let dragging = false;
  let releasedAt = 0;
  let px = 0;
  let py = 0;

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const strokePath = (points: Vec2[], color: string, weight: number, alpha = 1, glow = true) => {
    if (points.length < 2) return;
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const passes: [number, number][] = glow
      ? [[weight * 7, 0.05], [weight * 3.4, 0.12], [weight, 1]]
      : [[weight, 1]];
    passes.forEach(([w, a]) => {
      ctx.lineWidth = w;
      ctx.strokeStyle = `rgba(${color}, ${a * alpha})`;
      ctx.stroke();
    });
  };

  const draw = (t: number, now: number) => {
    const profile = PROFILES[profileIndex % PROFILES.length];
    const lengths = profile.map((s) => s.length);
    ctx.clearRect(0, 0, width, height);

    const opening = ease(span(t, T.openStart, T.openEnd));
    const folding = span(t, T.openEnd, T.foldEnd);
    const closing = ease(span(t, T.closeStart, T.end));
    const depthK = opening * (1 - closing);

    const folds = profile.map((_, i) => {
      if (t < T.openStart) return 1;
      if (t < T.openEnd) return 1 - opening;
      const each = ease(clamp((folding * (profile.length + 0.7) - i) / 1.7));
      return each * (1 - closing);
    });

    const flat = corners(profile, folds);
    const xs = flat.map((p) => p[0]);
    const ys = flat.map((p) => p[1]);
    const boxW = Math.max(...xs) - Math.min(...xs);
    const boxH = Math.max(...ys) - Math.min(...ys);
    const scale = Math.min((width * 0.66) / Math.max(boxW, 1), (height * 0.46) / Math.max(boxH, 1));
    const middleX = (Math.max(...xs) + Math.min(...xs)) / 2;
    const middleY = (Math.max(...ys) + Math.min(...ys)) / 2;
    const exact: Vec2[] = flat.map(([x, y]) => [(x - middleX) * scale, (y - middleY) * scale]);
    const cx = width / 2;
    const cy = height / 2;

    /* ── 3D view: open sheet, folding, turning ── */
    if (depthK > 0.001) {
      const swing = ease(span(t, T.openEnd, T.closeStart));
      const yaw = rad(lerp(-36, 30, swing) * depthK) + turnYaw + lean * 0.12;
      const pitch = rad(26 * depthK) + turnPitch;
      const depth = Math.min(width, height) * 0.62 * depthK;
      const focal = Math.max(width, height) * 2.4;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const turnPoint = (x: number, y: number, z: number): [number, number, number] => {
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        return [x1, y * cosP - z1 * sinP, y * sinP + z1 * cosP];
      };
      const project = (p: [number, number, number]): Vec2 => {
        const k = focal / (focal + p[2]);
        return [cx + p[0] * k, cy + p[1] * k];
      };

      const front = exact.map(([x, y]) => turnPoint(x, y, -depth / 2));
      const back = exact.map(([x, y]) => turnPoint(x, y, depth / 2));

      const faces = profile.map((_, i) => {
        const dx = exact[i + 1][0] - exact[i][0];
        const dy = exact[i + 1][1] - exact[i][1];
        const size = Math.hypot(dx, dy) || 1;
        let n = turnPoint(-dy / size, dx / size, 0);
        const inside = n[2] > 0;
        if (inside) n = [-n[0], -n[1], -n[2]];
        const light = clamp(n[0] * -0.42 + n[1] * -0.74 + n[2] * -0.52);
        const far = (front[i][2] + front[i + 1][2] + back[i][2] + back[i + 1][2]) / 4;
        return { i, inside, light, far };
      });

      faces
        .sort((a, b) => b.far - a.far)
        .forEach(({ i, inside, light }) => {
          const a = project(front[i]);
          const b = project(front[i + 1]);
          const c = project(back[i + 1]);
          const d = project(back[i]);
          const sheen = 0.5 + 0.42 * Math.sin(yaw * 2.6 + i * 1.3 + now * 0.00025);
          const steel = (gain: number) => {
            const k = clamp((0.1 + light * 0.78) * gain, 0, 1.1);
            return inside
              ? `rgb(${16 + 178 * k}, ${22 + 186 * k}, ${42 + 196 * k})`
              : `rgb(${14 + 104 * k}, ${22 + 122 * k}, ${44 + 142 * k})`;
          };
          const shade = ctx.createLinearGradient(
            (a[0] + b[0]) / 2, (a[1] + b[1]) / 2,
            (c[0] + d[0]) / 2, (c[1] + d[1]) / 2,
          );
          shade.addColorStop(0, steel(0.86));
          shade.addColorStop(clamp(sheen - 0.17, 0.01, 0.97), steel(0.72));
          shade.addColorStop(clamp(sheen, 0.02, 0.98), steel(1.42));
          shade.addColorStop(clamp(sheen + 0.17, 0.03, 0.99), steel(0.66));
          shade.addColorStop(1, steel(0.4));
          ctx.beginPath();
          [a, b, c, d].forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.closePath();
          ctx.globalAlpha = clamp(depthK * 2.4);
          ctx.fillStyle = shade;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = "rgba(214, 226, 255, 0.22)";
          ctx.stroke();
          ctx.globalAlpha = 1;
          strokePath([a, b], LIME, 2.4, 1);
        });
      return;
    }

    /* ── Flat view: string, sketch, reading, measured ── */
    const toSketch = ease(span(t, T.sketchStart, T.sketchEnd));
    const reading = span(t, T.scanStart, T.scanEnd);
    const boil = Math.floor(now / 170) % 3;

    const loose: Vec2[] = exact.map(([x, y], i) => [
      x + (hash(i * 3 + profileIndex * 17 + 1) - 0.5) * width * 0.045,
      y + (hash(i * 5 + profileIndex * 13 + 2) - 0.5) * width * 0.045,
    ]);
    const exactLine = sampleLine(exact, lengths);
    const looseLine = sampleLine(loose, lengths);
    const beamFrom = cx - width * 0.4;
    const beamX = lerp(beamFrom, cx + width * 0.4, reading);
    const scanning = reading > 0 && reading < 1;

    const pluck = Math.min(1, t / 0.1) * Math.exp(-t * 1.5) * height * 0.085;
    const line: Vec2[] = exactLine.map((point, i) => {
      const u = i / (SAMPLES - 1);
      const stringX = (u - 0.5) * width * 0.66;
      const stringY =
        pluck *
        (Math.sin(Math.PI * u) * Math.cos(t * 34) + 0.35 * Math.sin(3 * Math.PI * u) * Math.cos(t * 61));
      const wobble =
        (Math.sin(i * 0.21 + boil * 2.1) * 1.5 + Math.sin(i * 0.083 + boil * 1.3) * 2) *
        Math.min(1, width / 560);
      const sketchX = looseLine[i][0] + wobble * 0.7;
      const sketchY = looseLine[i][1] + wobble;
      const read = reading === 0 || reading === 1 ? reading : clamp((beamX - (cx + sketchX)) / 46);
      const x = lerp(stringX, lerp(sketchX, point[0], ease(read)), toSketch);
      const y = lerp(stringY, lerp(sketchY, point[1], ease(read)), toSketch);
      return [cx + x + lean * 10 * (1 - toSketch), cy + y];
    });

    if (scanning) {
      const fade = Math.min(1, reading * 8, (1 - reading) * 8);
      const trail = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      trail.addColorStop(0, `rgba(${LIME}, ${0.2 * fade})`);
      trail.addColorStop(1, `rgba(${LIME}, 0)`);
      ctx.save();
      ctx.translate(beamX, cy);
      ctx.scale(width * 0.2, height * 0.42);
      ctx.fillStyle = trail;
      ctx.fillRect(-1, -1, 1, 2);
      ctx.restore();
      const edge = ctx.createLinearGradient(0, height * 0.08, 0, height * 0.92);
      edge.addColorStop(0, `rgba(${LIME}, 0)`);
      edge.addColorStop(0.5, `rgba(${LIME}, ${0.95 * fade})`);
      edge.addColorStop(1, `rgba(${LIME}, 0)`);
      ctx.fillStyle = edge;
      ctx.fillRect(beamX - 0.75, height * 0.08, 1.5, height * 0.84);
    }

    // The part already read is lime and exact; the rest is still pencil.
    const chalkK = toSketch;
    if (reading === 0) {
      strokePath(line, LIME, 2.6, 1 - chalkK);
      strokePath(line, CHALK, 3, chalkK, false);
    } else {
      let run: Vec2[] = [];
      let runRead: boolean | null = null;
      line.forEach((p) => {
        const isRead = reading === 1 || p[0] < beamX;
        if (runRead !== null && isRead !== runRead) {
          run.push(p);
          strokePath(run, runRead ? LIME : CHALK, runRead ? 2.6 : 3, 1, runRead);
          run = [];
        }
        run.push(p);
        runRead = isRead;
      });
      strokePath(run, runRead ? LIME : CHALK, runRead ? 2.6 : 3, 1, runRead === true);
    }

    /* Labels: handwritten first, then measured. */
    const labels = 1 - span(t, T.openStart - 0.45, T.openStart);
    if (labels === 0) return;
    ctx.globalAlpha = labels;
    const small = width < 460;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    profile.forEach((s, i) => {
      const a = exact[i];
      const b = exact[i + 1];
      const size = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const mx = (a[0] + b[0]) / 2;
      const my = (a[1] + b[1]) / 2;
      let nx = -(b[1] - a[1]) / size;
      let ny = (b[0] - a[0]) / size;
      if (nx * mx + ny * my < 0) {
        nx = -nx;
        ny = -ny;
      }
      const short = size < 44;
      let lx = nx;
      let ly = ny;
      let extra = 0;
      if (short && (i === 0 || i === profile.length - 1)) {
        const out = i === 0 ? -1 : 1;
        lx = (out * (b[0] - a[0])) / size;
        ly = (out * (b[1] - a[1])) / size;
        extra = size / 2 - 6;
      } else if (short) {
        lx = -nx;
        ly = -ny;
      }
      const written = span(t, T.sketchEnd - 0.2 + i * 0.12, T.sketchEnd + 0.1 + i * 0.12);
      const read = reading === 0 || reading === 1 ? reading : clamp((beamX - (cx + mx)) / 40);

      if (written > 0 && read < 1) {
        ctx.save();
        ctx.translate(cx + mx + lx * (26 + extra), cy + my + ly * (26 + extra));
        ctx.rotate((hash(i + 9) - 0.5) * 0.3);
        ctx.font = `600 ${small ? 21 : 27}px Caveat, cursive`;
        ctx.fillStyle = `rgba(${CHALK}, ${written * (1 - read)})`;
        ctx.fillText(String(s.length), 0, 0);
        ctx.restore();
      }

      if (read > 0) {
        const off = 20;
        const p: Vec2 = [cx + a[0] + nx * off, cy + a[1] + ny * off];
        const q: Vec2 = [cx + b[0] + nx * off, cy + b[1] + ny * off];
        const grow = ease(read) / 2;
        const midX = (p[0] + q[0]) / 2;
        const midY = (p[1] + q[1]) / 2;
        if (!short) {
          const from: Vec2 = [lerp(midX, p[0], grow * 2), lerp(midY, p[1], grow * 2)];
          const to: Vec2 = [lerp(midX, q[0], grow * 2), lerp(midY, q[1], grow * 2)];
          strokePath([from, to], CHALK, 1, 0.4 * read, false);
          [from, to].forEach(([x, y]) =>
            strokePath([[x - nx * 5, y - ny * 5], [x + nx * 5, y + ny * 5]], CHALK, 1, 0.4 * read, false),
          );
        }
        const reach = short ? off + 2 + extra : off + 20;
        ctx.font = `600 ${small ? 13 : 16}px "Anek Latin", system-ui, sans-serif`;
        ctx.fillStyle = `rgba(${CHALK}, ${read})`;
        ctx.fillText(String(s.length), cx + mx + lx * reach, cy + my + ly * reach);
      }

      if (i > 0) {
        const bend = reading === 0 || reading === 1 ? reading : clamp((beamX - (cx + a[0])) / 30);
        if (bend > 0) {
          const pop = 1 + Math.sin(bend * Math.PI) * 0.9;
          ctx.beginPath();
          ctx.arc(cx + a[0], cy + a[1], 4.5 * pop, 0, Math.PI * 2);
          ctx.fillStyle = "#050713";
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = `rgba(${LIME}, ${bend})`;
          ctx.stroke();
        }
      }
    });
    ctx.globalAlpha = 1;
  };

  const reportStage = (t: number) => {
    const next: FoldStage =
      t < T.scanStart ? 0 : t < T.scanEnd ? 1 : t < T.openStart ? 2 : t < T.closeStart + 0.8 ? 3 : 0;
    if (next !== stage) {
      stage = next;
      options.onStage?.(next);
    }
  };

  const tick = (now: number) => {
    const step = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    const canTurn = clock > T.openStart && clock < T.closeStart;
    const holding = dragging && canTurn;
    if (!holding) clock += step;
    if (!dragging && now - releasedAt > 700) {
      turnYaw *= 1 - step * 2.2;
      turnPitch *= 1 - step * 2.2;
    }
    lean += (leanTarget - lean) * Math.min(1, step * 3);
    if (clock >= T.end) {
      clock = 0;
      profileIndex++;
      turnYaw = 0;
      turnPitch = 0;
    }
    draw(clock, now);
    reportStage(clock);
    frame = visible ? requestAnimationFrame(tick) : 0;
  };

  const start = () => {
    if (frame || still !== undefined) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const renderStill = () => {
    if (still === undefined) return;
    draw(still, 0);
    reportStage(still);
  };

  resize();
  const sizes = new ResizeObserver(() => {
    resize();
    if (still !== undefined) renderStill();
    else draw(clock, performance.now());
  });
  sizes.observe(canvas);

  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  views.observe(canvas);

  const onMove = (e: PointerEvent) => {
    leanTarget = (e.clientX / window.innerWidth - 0.5) * 2;
    if (!dragging) return;
    turnYaw += (e.clientX - px) * 0.008;
    turnPitch = clamp(turnPitch + (e.clientY - py) * 0.004, -0.5, 0.7);
    px = e.clientX;
    py = e.clientY;
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    px = e.clientX;
    py = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  };
  const onUp = () => {
    dragging = false;
    releasedAt = performance.now();
  };

  if (still === undefined) {
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
  }
  void document.fonts?.load('600 27px Caveat', "0123456789").then(renderStill, () => {});
  renderStill();

  return () => {
    stop();
    visible = false;
    sizes.disconnect();
    views.disconnect();
    window.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
  };
}
