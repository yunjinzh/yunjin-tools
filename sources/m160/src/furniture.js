import * as T from "../vendor/three.module.js";
import { box, ball, cyl, rod, mesh, pad, rug, batch } from "./geometry.js";
const PI = Math.PI;
function cup(p, m, x, y, z, r = 0.047) {
  cyl(p, m.porcelain, x, y + 0.037, z, r, r * 0.78, 0.072);
  cyl(p, m.dark, x, y + 0.074, z, r * 0.82, r * 0.82, 4e-3);
  const ring = mesh(p, new T.TorusGeometry(r * 0.59, 6e-3, 6, 12), m.porcelain, x + r, y + 0.04, z);
}
function books(p, m, x, y, z, n = 3) {
  for (let i = 0; i < n; i++) {
    const a = box(p, [m.sage, m.paper, m.terra][i % 3], x + 8e-3 * i, y + 0.014 + i * 0.028, z, 0.18, 0.026, 0.125, 6e-3);
    a.rotation.y = 0.045 * i;
  }
}
function lamp(p, m, x, y, z, scale = 1) {
  const a = new T.Group();
  p.add(a);
  a.position.set(x, y, z);
  a.scale.setScalar(scale);
  cyl(a, m.brass, 0, 0.014, 0, 0.092, 0.1, 0.028);
  ball(a, m.porcelain, 0, 0.1, 0, 0.065, 0.085, 0.065);
  cyl(a, m.brass, 0, 0.202, 0, 9e-3, 9e-3, 0.18);
  cyl(a, m.cream, 0, 0.32, 0, 0.106, 0.15, 0.17, 32);
  cyl(a, m.bulb, 0, 0.235, 0, 0.13, 0.13, 8e-3);
}
function leafGeo() {
  const positions = [], uv = [], idx = [];
  for (let k = 0; k < 7; k++) {
    const t = k / 6, s = Math.pow(Math.max(0, Math.sin(PI * t)), 0.78);
    for (const f of [-1, 0, 1]) {
      positions.push(f * s * 0.16, t * 0.5 - t * t * 0.31 + 0.035 * s * (1 - Math.abs(f)), t * 0.76);
      uv.push((f + 1) / 2, t);
    }
  }
  for (let k = 0; k < 6; k++) for (let j = 0; j < 2; j++) {
    const a = k * 3 + j;
    idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const leaf = leafGeo();
function plant(p, m, w, h) {
  const pot = h * 0.26, r = Math.min(w * 0.38, h * 0.18);
  cyl(p, m.terra, 0, pot / 2, 0, r, r * 0.73, pot, 30);
  cyl(p, m.tan, 0, pot * 0.86, 0, r * 1.035, r * 1.04, pot * 0.12, 30);
  cyl(p, m.soil, 0, pot + 2e-3, 0, r * 0.91, r * 0.91, 0.012);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4 + 0.36, spread = w * (0.15 + 0.29 * (i % 4) / 3), top = pot + (h - pot) * (0.45 + 0.5 * (i * 7 % 11) / 10);
    const ex = Math.cos(a) * spread, ez = Math.sin(a) * spread;
    rod(p, m.leaf3, [0, pot, 0], [ex, top, ez], h * 6e-3, h * 3e-3);
    for (let j = 1; j <= 4; j++) {
      const f = 0.27 + j * 0.16, o = mesh(p, leaf, [m.leaf1, m.leaf2, m.leaf3][(i + j) % 3], ex * f, pot + (top - pot) * f, ez * f);
      o.rotation.y = -a + (j % 2 ? -0.8 : 1.4);
      o.rotation.x = -0.25 + i % 4 * 0.12;
      o.scale.setScalar(h * (0.23 + 0.05 * (j % 3)));
    }
  }
}
function legs(p, m, w, d, h, th = 0.033) {
  for (const x of [-1, 1]) for (const z of [-1, 1]) box(p, m, x * (w * 0.5 - 0.055), h * 0.5, z * (d * 0.5 - 0.055), th, h, th, 9e-3);
}
function cloth(p, mat, w, d, y, z, depth = 0.073) {
  const g = new T.PlaneGeometry(w, d, 30, 28);
  g.rotateX(-PI / 2);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), zz = pos.getZ(i), a2 = Math.abs(x) / (w / 2), edge = Math.pow(a2, 7);
    pos.setY(i, 0.017 * Math.sin(x * 31 + zz * 4) * (0.2 + 0.8 * edge) + 0.011 * Math.sin(x * 13 - zz * 8) - depth * edge - 0.022 * Math.pow(Math.abs(zz) / (d / 2), 8));
  }
  g.computeVertexNormals();
  const a = mesh(p, g, mat, 0, y, z);
  return a;
}
function bed(p, m, o, w, d, h) {
  const dbl = w > 1.3;
  rug(p, m, 0, 0.05, w + 0.4, d + 0.34);
  box(p, m.walnut, 0, 0.135, 0, w - 0.13, 0.23, d - 0.12, 0.045);
  box(p, m.oakLight, 0, 0.28, 0, w + 0.055, 0.18, d + 0.045, 0.045);
  box(p, m.cream, 0, h - 0.1, 0, w, 0.23, d, 0.1);
  box(p, m.walnut, 0, 0.52, -d * 0.5, w + 0.105, 0.92, 0.07, 0.03);
  box(p, m.tan, 0, 0.62, -d * 0.5 + 0.05, w - 0.05, 0.64, 0.065, 0.045);
  const n = dbl ? 2 : 1;
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * w * 0.46;
    const pillow = box(p, m.cream, x, h + 0.055, -d * 0.318, w * (dbl ? 0.42 : 0.72), 0.145, 0.37, 0.071);
    pillow.rotation.x = 0.12;
    pillow.rotation.y = (i % 2 ? 1 : -1) * 0.045;
  }
  const cover = o.finish === "sage" ? m.sage : m.linen;
  box(p, cover, 0, h + 0.018, d * 0.123, w * 1.025, 0.14, d * 0.72, 0.064);
  cloth(p, cover, w * 1.04, d * 0.7, h + 0.095, d * 0.125);
  box(p, m.cream, 0, h + 0.102, -d * 0.17, w * 1.016, 0.055, 0.15, 0.022);
  const throwMat = dbl ? m.tan : m.sage;
  cloth(p, throwMat, w * 1.07, 0.43, h + 0.154, d * 0.28, 0.038);
  for (const side of [-1, 1]) for (let i = 0; i < 13; i++) rod(p, throwMat, [side * w * 0.528, h + 0.119, d * 0.28 - 0.2 + i * 0.032], [side * w * 0.54, h + 0.084, d * 0.28 - 0.19 + i * 0.032], 4e-3);
}
function sofa(p, m, w, d, h) {
  rug(p, m, -0.38, 0, 1.38, d + 0.24);
  box(p, m.walnut, 0, 0.14, 0, w - 0.1, 0.19, d - 0.12, 0.04);
  box(p, m.linen, 0, 0.31, 0, w, 0.28, d, 0.105);
  box(p, m.linen, w * 0.4, 0.56, 0, w * 0.22, 0.54, d - 0.04, 0.084);
  for (const s of [-1, 1]) {
    box(p, m.linen, -0.035, 0.46, s * (d * 0.5 - 0.083), w - 0.11, 0.31, 0.17, 0.077);
    box(p, m.cream, -0.06, 0.464, s * d * 0.217, w * 0.7, 0.15, d * 0.405, 0.063);
    const b = box(p, m.linen, w * 0.21, 0.62, s * d * 0.22, 0.19, 0.41, d * 0.41, 0.086);
    b.rotation.z = -0.13;
    const c = box(p, s < 0 ? m.sage : m.rust, 0.1, 0.66, s * d * 0.3, 0.17, 0.29, 0.3, 0.078);
    c.rotation.z = 0.23;
    c.rotation.x = s * 0.19;
  }
}
function kitchen(p, m, w, d, h) {
  box(p, m.dark, -0.02, 0.072, 0, w - 0.1, 0.13, d - 0.09);
  box(p, m.oakLight, 0, h * 0.48, 0, w - 0.04, h * 0.82, d - 0.035, 0.014);
  const n = 5;
  for (let i = 0; i < n; i++) {
    const z = -d / 2 + d * (i + 0.5) / n;
    box(p, m.oakLight, w / 2 - 0.015, h * 0.47, z, 0.037, h * 0.72, d / n - 0.018, 8e-3);
    box(p, m.brass, w / 2 + 8e-3, h * 0.73, z, 0.024, 0.022, 0.15, 4e-3);
  }
  box(p, m.counter, 0, h - 0.03, 0, w + 0.04, 0.064, d, 0.02);
  const sink = -d * 0.29;
  cyl(p, m.chrome, 0, h + 6e-3, sink, 0.2, 0.2, 0.012, 28).scale.set(0.9, 1, 1.23);
  cyl(p, m.dark, 0, h + 0.015, sink, 0.17, 0.17, 9e-3).scale.set(0.9, 1, 1.2);
  rod(p, m.chrome, [-0.22, h, sink], [-0.22, h + 0.28, sink], 0.015);
  rod(p, m.chrome, [-0.22, h + 0.28, sink], [-0.045, h + 0.28, sink], 0.014);
  rod(p, m.chrome, [-0.045, h + 0.28, sink], [-0.045, h + 0.22, sink], 0.014);
  box(p, m.black, 0.01, h + 0.012, d * 0.27, w * 0.8, 0.028, 0.61, 0.012);
  for (const z of [d * 0.27 - 0.145, d * 0.27 + 0.145]) {
    const r = mesh(p, new T.TorusGeometry(0.095, 5e-3, 6, 28), m.chrome, 0.02, h + 0.033, z);
    r.rotation.x = PI / 2;
  }
  box(p, m.oakLight, 0.04, h + 0.021, 0.04, 0.29, 0.03, 0.38, 0.035);
  cup(p, m, 0.06, h + 0.035, -0.03);
  cyl(p, m.sage, -0.16, h + 0.083, 0.22, 0.066, 0.061, 0.165);
  rod(p, m.walnut, [-0.16, h + 0.1, 0.22], [-0.14, h + 0.31, 0.24], 7e-3);
}
function model(p, m, o) {
  const [w, d, h] = o.size;
  switch (o.type) {
    case "bed":
      bed(p, m, o, w, d, h);
      break;
    case "sofa":
      sofa(p, m, w, d, h);
      break;
    case "desk":
      legs(p, m.oak, w, d, h - 0.06, 0.045);
      box(p, m.oakLight, 0, h - 0.035, 0, w, 0.07, d, 0.021);
      books(p, m, -0.05, h, -0.28, 2);
      lamp(p, m, -0.11, h, 0.35, 0.71);
      break;
    case "chair":
      legs(p, m.oak, w, d, 0.42);
      box(p, m.sage, 0, 0.445, 0, w, 0.08, d, 0.038);
      box(p, m.oakLight, 0, 0.6, -d / 2 + 0.025, w, 0.31, 0.045, 0.021);
      break;
    case "coffee":
      cyl(p, m.walnut, 0, h * 0.47, 0, 0.078, 0.11, h * 0.91);
      {
        const t = cyl(p, m.oakLight, 0, h, 0, w * 0.5, w * 0.5, 0.046, 40);
        t.scale.z = d / w;
      }
      books(p, m, 0, h + 0.026, 0.028, 1);
      cup(p, m, -0.05, h + 0.026, -0.13, 0.034);
      break;
    case "media":
      box(p, m.walnut, 0, 0.1, 0, w * 0.8, 0.16, d * 0.86);
      box(p, m.oakLight, 0, h * 0.64, 0, w, h * 0.72, d, 0.02);
      for (let k = 0; k < 12; k++) box(p, m.walnut, w * 0.5 + 1e-3, h * 0.6, -d * 0.43 + k * d * 0.078, 9e-3, h * 0.5, 0.016);
      box(p, m.black, -0.07, h + 0.27, 0, 0.032, 0.45, 0.8, 0.012);
      box(p, m.screen, -0.049, h + 0.27, 0, 5e-3, 0.414, 0.75);
      break;
    case "artwork":
      {
        const count = d > 0.9 ? 2 : 1;
        for (let k = 0; k < count; k++) {
          const zz = (k - (count - 1) / 2) * d * 0.5, ww = count === 2 ? d * 0.43 : d * 0.72;
          box(p, m.walnut, 0, h, zz, 0.045, ww * 1.32, ww);
          box(p, m.paper, -0.025, h, zz, 0.012, ww * 1.27, ww * 0.94);
          const face = mesh(p, new T.PlaneGeometry(ww * 0.79, ww * 1.09), k % 2 ? m.artB : m.artA, -0.034, h, zz);
          face.rotation.y = -Math.PI / 2;
        }
      }
      break;
    case "curtain":
      {
        rod(p, m.brass, [-w * 0.52, h, 0], [w * 0.52, h, 0], 0.012);
        for (const side of [-1, 1]) {
          const W = w * 0.15, g = new T.PlaneGeometry(W, h - 0.15, 24, 10), a = g.attributes.position;
          for (let i = 0; i < a.count; i++) {
            const x = a.getX(i), y = a.getY(i), t = (y + (h - 0.15) / 2) / (h - 0.15);
            a.setXYZ(i, x * (1.16 - 0.18 * t) + side * (w * 0.5 - W / 2), y + h / 2 - 0.01, Math.sin(x / W * Math.PI * 12) * (0.025 + 0.015 * (1 - t)) + 0.012 * Math.sin(3 * t));
          }
          g.computeVertexNormals();
          const drape = mesh(p, g, m.cream);
          const reverse = mesh(p, g.clone(), m.cream);
          const geom = reverse.geometry, is = geom.index.array;
          for (let i = 0; i < is.length; i += 3) {
            const t = is[i];
            is[i] = is[i + 2];
            is[i + 2] = t;
          }
          geom.computeVertexNormals();
        }
      }
      break;
    case "upperKitchen":
      {
        box(p, m.oakLight, 0, 1.85, 0, w, h, d, 0.012);
        for (let k = 0; k < 3; k++) {
          const z = -d / 2 + (k + 0.5) * d / 3;
          box(p, m.linen, w / 2 + 7e-3, 1.85, z, 0.024, h - 0.025, d / 3 - 0.014);
          box(p, m.brass, w * 0.51, 1.57, z, 0.024, 0.018, 0.11);
        }
        box(p, m.bulb, 0, 1.52, 0, w * 0.65, 0.015, d * 0.91);
      }
      break;
    case "plant":
      plant(p, m, w, h);
      break;
    case "kitchen":
      kitchen(p, m, w, d, h);
      break;
    case "fridge":
      box(p, m.mirror, 0, h * 0.5, 0, w, h, d, 0.033);
      box(p, m.porcelain, w / 2, h * 0.61, 0, 0.035, h * 0.67, d - 0.02, 0.012);
      box(p, m.porcelain, w / 2, h * 0.145, 0, 0.035, h * 0.26, d - 0.02, 0.012);
      break;
    case "night":
      legs(p, m.walnut, w, d, h * 0.4, 0.035);
      box(p, m.oakLight, 0, h * 0.64, 0, w, h * 0.69, d, 0.031);
      lamp(p, m, 0, h, 0, 0.87);
      break;
    case "cafe":
      cyl(p, m.black, 0, 0.025, 0, w * 0.28, w * 0.32, 0.05);
      cyl(p, m.black, 0, h / 2, 0, 0.027, 0.035, h);
      cyl(p, m.oakLight, 0, h, 0, w / 2, w / 2, 0.045, 36);
      cup(p, m, 0.1, h + 0.026, 0);
      books(p, m, -0.04, h + 0.024, 0.015, 1);
      break;
    case "stool":
      legs(p, m.walnut, w, d, h - 0.02);
      cyl(p, m.tan, 0, h, 0, w / 2, w / 2, 0.07, 28);
      break;
    case "shower":
      box(p, m.bath, 0, 0.035, 0, w, 0.06, d, 0.018);
      box(p, m.chrome, w * 0.21, 0.068, -0.03, 0.19, 8e-3, 0.075);
      rod(p, m.chrome, [w * 0.42, 0.96, -0.14], [w * 0.42, 1.96, -0.14], 0.013);
      rod(p, m.chrome, [w * 0.42, 1.96, -0.14], [w * 0.16, 1.96, -0.14], 0.015);
      cyl(p, m.chrome, w * 0.16, 1.93, -0.14, 0.11, 0.11, 0.025, 22);
      box(p, m.glass, -w * 0.3, 0.93, d * 0.48, w * 0.32, 1.8, 0.012);
      break;
    case "wc":
      box(p, m.porcelain, 0, 0.59, -d * 0.35, w * 0.77, 0.39, 0.17, 0.042);
      ball(p, m.porcelain, 0, 0.28, 0.015, w * 0.41, 0.23, d * 0.45);
      ball(p, m.dark, 0, 0.433, 0.055, w * 0.34, 0.013, d * 0.33);
      ball(p, m.porcelain, 0, 0.449, 0.05, w * 0.4, 0.02, d * 0.4);
      break;
    case "vanity":
      box(p, m.oakLight, 0, h * 0.46, 0, w - 0.03, h * 0.72, d - 0.03, 0.018);
      box(p, m.counter, 0, h - 0.03, 0, w, 0.065, d, 0.022);
      ball(p, m.porcelain, 0, h + 0.035, 0, w * 0.31, 0.09, d * 0.37);
      cyl(p, m.chrome, 0.18, h + 0.115, 0.14, 0.012, 0.012, 0.22);
      box(p, m.mirror, 0, 1.5, d * 0.44, w * 0.7, 0.65, 0.025, 0.01);
      break;
    default:
      throw new Error("未知家具类型 " + o.type);
  }
}
export function makeFurniture(level, m, editable = false) {
  const groups = { furniture: new T.Group(), green: new T.Group(), art: new T.Group(), cabinets: new T.Group() };
  const panels = [];
  Object.entries(groups).forEach(([k, g]) => g.name = k);
  for (const o of level.furniture) {
    if (o.type === "wardrobe") {
      const [w2, d2, h] = o.size, p2 = new T.Group();
      groups.cabinets.add(p2);
      p2.name = o.id;
      p2.userData = { roomId: o.room, type: o.type };
      p2.position.set(o.position[0], 0, o.position[1]);
      p2.rotation.y = T.MathUtils.degToRad(o.rotation || 0);
      const part = (mat, x, b, t, z, W, D) => {
        const a = box(p2, mat, x, (b + t) / 2, z, W, t - b, D);
        panels.push({ a, b, t });
      };
      part(m.walnut, 0, 0.03, 0.12, 0, w2, d2);
      for (const side of [-1, 1]) {
        part(m.oakLight, side * (w2 / 2 - 0.014), 0.12, h, 0, 0.028, d2);
        part(m.oakLight, 0, 0.12, h, side * (d2 / 2 - 0.014), w2, 0.027);
      }
      part(m.oakLight, 0, h - 0.035, h, 0, w2, d2);
      for (const ht of [0.58, 1.16, 1.75]) part(m.oakLight, 0, ht, ht + 0.03, 0, w2 - 0.04, d2 - 0.04);
      for (let i = 0; i < 3; i++) part(i % 2 ? m.linen : m.sage, 0, 0.62 + i * 0.057, 0.67 + i * 0.057, 0, w2 * 0.65, d2 * 0.58);
      for (const side of [-1, 1]) {
        if (d2 > w2) {
          part(m.oak, w2 * 0.5, 0.12, h - 0.03, side * d2 * 0.25, 0.026, d2 * 0.485);
          part(m.brass, w2 * 0.5 + 0.022, 0.91, 1.15, side * 0.045, 0.022, 0.018);
        } else {
          part(m.oak, side * w2 * 0.25, 0.12, h - 0.03, -d2 * 0.5, w2 * 0.485, 0.026);
          part(m.brass, side * 0.045, 0.91, 1.15, -d2 * 0.5 - 0.022, 0.018, 0.022);
        }
      }
      continue;
    }
    const p = new T.Group(), layer = o.type === "plant" ? groups.green : ["artwork", "curtain", "upperKitchen"].includes(o.type) ? groups.art : groups.furniture;
    layer.add(p);
    p.name = o.id;
    p.userData = { roomId: o.room, type: o.type };
    p.position.set(o.position[0], 0, o.position[1]);
    p.rotation.y = T.MathUtils.degToRad(o.rotation || 0);
    const [w, d] = o.size;
    pad(p, m.contact, 0, 0, w * 1.6, d * 1.43, 0.031);
    model(p, m, o);
    if (o.type === "vanity" || o.type === "shower") {
      const detail = new T.Group();
      detail.position.copy(p.position);
      detail.rotation.copy(p.rotation);
      groups.art.add(detail);
      for (const node of [...p.children]) if (node.position.y > 1.18) detail.add(node);
    }
  }
  if (!editable) [groups.furniture, groups.green, groups.art].forEach(batch);
  groups.cutCabinets = (height) => {
    for (const { a, b, t } of panels) {
      const top = Math.min(height, t);
      a.visible = top > b;
      if (a.visible) {
        a.position.y = (top + b) / 2;
        a.scale.y = top - b;
      }
    }
  };
  return groups;
}
