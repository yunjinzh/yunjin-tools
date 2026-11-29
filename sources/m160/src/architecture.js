import * as T from "../vendor/three.module.js";
import { box, slab, batch } from "./geometry.js";
import { makeFurniture } from "./furniture.js";
export function wallInfo(w) {
  const dx = w.b[0] - w.a[0], dz = w.b[1] - w.a[1], len = Math.hypot(dx, dz);
  return { len, dx: dx / len, dz: dz / len, angle: Math.atan2(dz, dx) };
}
export function wallIntervals(w) {
  const out = [];
  let end = 0;
  for (const op of [...w.openings].sort((a, b) => a.at - b.at)) {
    const l = op.at - op.width / 2, r = op.at + op.width / 2;
    if (l > end) out.push([end, l]);
    out.push([l, r, op]);
    end = r;
  }
  const { len } = wallInfo(w);
  if (end < len) out.push([end, len]);
  return out;
}
export function buildLevel(l, cfg, m, editable = false) {
  const group = new T.Group(), floor = new T.Group(), shell = new T.Group(), roof = new T.Group(), parts = [], caps = [], marks = [], blocks = [], floorH = cfg.defaults.height;
  group.name = l.name;
  group.userData = { level: l.id, elevation: l.elevation };
  floor.name = "楼板及饰面";
  shell.name = "墙体与洞口";
  roof.name = "展示屋盖";
  group.position.y = l.elevation;
  group.add(floor, shell, roof);
  slab(floor, m.inset, l.outline, -0.21, 0.09);
  slab(floor, m.foundation, l.outline, -0.12, 0.115);
  slab(floor, m.tile, l.outline, -6e-3, 0.011);
  for (const r of l.rooms) {
    const floorMat = r.id === "bath" || r.finish.includes("釉") ? m.bath : r.finish.includes("石砖") || r.finish.includes("石材") ? m.tile : m.boards;
    const finish = slab(floor, floorMat, r.polygon, 5e-3, 8e-3);
    finish.name = r.name;
    finish.userData = { roomId: r.id, areaFromPlan: r.area, finish: r.finish };
  }
  if (!editable) batch(floor);
  for (const w of l.walls) {
    const { len, dx, dz, angle } = wallInfo(w), root = new T.Group();
    root.name = w.id;
    root.userData = { wallId: w.id, openings: w.openings };
    shell.add(root);
    root.position.set(w.a[0], 0, w.a[1]);
    root.rotation.y = -angle;
    const piece = (from, to, b, t, depth, mat = m.wall, offset = 0, collision = false) => {
      if (to - from < 1e-3 || t - b < 1e-3) return;
      const a = box(root, mat, (from + to) / 2, (b + t) / 2, offset, to - from, t - b, depth);
      parts.push({ mesh: a, b, t });
      if (collision) blocks.push({ a: [w.a[0] + dx * from, w.a[1] + dz * from], b: [w.a[0] + dx * to, w.a[1] + dz * to], r: depth / 2 });
    };
    const section = (lo, hi, b, t, collision = false) => {
      piece(lo, hi, b, t, w.thickness, m.wall, 0, collision);
      const cap = box(root, m.cap, (lo + hi) / 2, t, 0, hi - lo, 0.014, w.thickness + 4e-3);
      caps.push({ mesh: cap, b, t });
      if (b === 0) {
        for (const edge of [-1, 1]) piece(lo, hi, 0.012, 0.091, 0.014, m.oakLight, edge * w.thickness / 2);
      }
    };
    for (const [lo, hi, op] of wallIntervals(w)) {
      if (!op) {
        section(lo, hi, 0, floorH, true);
        continue;
      }
      section(lo, hi, 0, op.bottom, op.bottom > 0.2);
      section(lo, hi, op.top, floorH);
      if (op.kind === "passage") continue;
      const win = op.kind === "window", slide = op.kind === "slider", mat = win || slide ? m.black : m.oakLight;
      for (const x of [lo + 0.015, hi - 0.015]) piece(x - 0.018, x + 0.018, op.bottom, op.top, 0.074, mat);
      piece(lo, hi, op.top - 0.043, op.top, 0.078, mat);
      if (win || slide) {
        const n = win ? Math.max(2, Math.round(op.width / 0.68)) : 2;
        const start = slide ? (lo + hi) / 2 : lo;
        piece(start, hi, op.bottom + 0.035, op.top - 0.035, 0.013, m.glass);
        if (win) {
          piece(lo, hi, op.bottom, op.bottom + 0.045, w.thickness + 0.06, m.oakLight);
          const a = box(root, m.brass, (lo + hi) / 2, op.bottom, 0, hi - lo - 0.02, 0.01, 0.023);
          marks.push({ mesh: a, t: op.bottom });
        }
        for (let j = 1; j < n; j++) {
          const x = lo + (hi - lo) * j / n;
          piece(x - 0.015, x + 0.015, op.bottom, op.top, 0.053, m.black);
        }
        if (slide) {
          piece(lo, hi, 0.012, 0.023, 0.065, m.brass);
          blocks.push({ a: [w.a[0] + dx * start, w.a[1] + dz * start], b: [w.a[0] + dx * hi, w.a[1] + dz * hi], r: 0.025 });
        }
      } else if (op.kind === "door" || op.kind === "entry") {
        // A fully open leaf sits along its hinge return. Its solid geometry and collision share these coordinates.
        const hinge = op.hingeSide === "end" ? hi - 0.027 : lo + 0.027;
        const dir = op.hinge || 1;
        const leafDepth = op.width * 0.9;
        piece(hinge - 0.021, hinge + 0.021, 0.025, op.top - 0.045, leafDepth, m.oakLight, dir * leafDepth / 2);
        piece(hinge - 0.045, hinge + 0.045, 0.94, 0.975, 0.1, m.brass, dir * (leafDepth - 0.1));
        const ax = w.a[0] + dx * hinge, az = w.a[1] + dz * hinge;
        blocks.push({ a: [ax, az], b: [ax - dz * dir * leafDepth, az + dx * dir * leafDepth], r: 0.021 });
      }
    }
  }
  slab(roof, m.wall, l.outline, floorH, 0.125);
  slab(roof, m.foundation, l.outline, floorH + 0.125, 0.045);
  if (!editable) batch(roof);
  const furn = makeFurniture(l, m, editable);
  group.add(...[furn.furniture, furn.green, furn.art, furn.cabinets]);
  const luminaires = new T.Group();
  group.add(luminaires);
  for (const r of l.rooms) {
    const [x, z, X, Z] = r.bounds;
    box(luminaires, m.white, (x + X) / 2, floorH - 0.041, (z + Z) / 2, 0.24, 0.075, 0.24, 0.025);
    box(luminaires, m.bulb, (x + X) / 2, floorH - 0.085, (z + Z) / 2, 0.19, 0.012, 0.19, 5e-3);
  }
  batch(luminaires);
  const setCut = (height, cutting) => {
    for (const { mesh, b, t } of parts) {
      const top = Math.min(t, height);
      mesh.visible = top > b + 1e-3;
      if (mesh.visible) {
        mesh.scale.y = top - b;
        mesh.position.y = (b + top) / 2;
      }
    }
    for (const { mesh, b, t } of caps) {
      mesh.visible = cutting && height > b && height <= t;
      mesh.position.y = height + 3e-3;
    }
    for (const { mesh, t } of marks) {
      mesh.visible = cutting && height < t;
      mesh.position.y = height + 0.015;
    }
    furn.cutCabinets(cutting ? height : floorH);
    luminaires.visible = !cutting;
    furn.art.visible = !cutting;
  };
  return { group, floor, shell, roof, furn, luminaires, setCut, blocks };
}
