import * as T from "../vendor/three.module.js";
import { RoundedBoxGeometry } from "../vendor/RoundedBoxGeometry.js";
import { mergeGeometries } from "../vendor/BufferGeometryUtils.js";
const unit = new T.BoxGeometry(1, 1, 1), round = /* @__PURE__ */ new Map(), sphere = new T.SphereGeometry(1, 14, 10);
export function mesh(p, geo, mat, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, mat);
  o.position.set(x, y, z);
  o.castShadow = !mat.transparent;
  o.receiveShadow = true;
  p.add(o);
  return o;
}
export function box(p, m, x, y, z, w, h, d, r = 0) {
  if (r) {
    const k = [w, h, d, r].map((v) => v.toFixed(3)).join("/");
    if (!round.has(k)) round.set(k, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)));
    return mesh(p, round.get(k), m, x, y, z);
  }
  const o = mesh(p, unit, m, x, y, z);
  o.scale.set(w, h, d);
  return o;
}
export function ball(p, m, x, y, z, w, h, d) {
  const o = mesh(p, sphere, m, x, y, z);
  o.scale.set(w, h, d);
  return o;
}
export function cyl(p, m, x, y, z, rt, rb, h, n = 20) {
  return mesh(p, new T.CylinderGeometry(rt, rb, h, n), m, x, y, z);
}
export function rod(p, m, a, b, r = 0.014, r2 = r) {
  const va = new T.Vector3(...a), vb = new T.Vector3(...b), v = vb.clone().sub(va), o = cyl(p, m, 0, 0, 0, r2, r, v.length(), 10);
  o.position.copy(va.add(v.multiplyScalar(0.5)));
  o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
  return o;
}
export function pad(p, m, x, z, w, d, y = 0.012) {
  const o = mesh(p, new T.PlaneGeometry(w, d), m, x, y, z);
  o.rotation.x = -Math.PI / 2;
  o.castShadow = false;
  return o;
}
export function slab(p, m, poly, y, h) {
  const s = new T.Shape();
  poly.forEach(([x, z], i) => i ? s.lineTo(x, -z) : s.moveTo(x, -z));
  s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  return mesh(p, g, m, 0, y, 0);
}
// Batch fixed meshes per material while preserving separate architectural layers.
export function batch(group) {
  const buckets = /* @__PURE__ */ new Map();
  group.updateWorldMatrix(true, true);
  const inv = group.matrixWorld.clone().invert();
  group.traverse((o) => {
    if (!o.isMesh) return;
    const mat = o.material;
    if (!buckets.has(mat)) buckets.set(mat, []);
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    buckets.get(mat).push(g);
  });
  group.clear();
  for (const [mat, gs] of buckets) {
    const g = mergeGeometries(gs);
    const o = mesh(group, g, mat);
    if (mat.transparent) o.castShadow = false;
    gs.forEach((x) => x.dispose());
  }
}
export function rug(p, m, x, z, w, d) {
  box(p, m.rug, x, 0.014, z, w, 0.02, d, 9e-3);
  for (let i = 0; i < 7; i++) {
    const dz = (i - 3) * 0.024;
    for (const end of [-1, 1]) box(p, i % 3 ? m.tan : m.cream, x, 0.027, z + end * (d * 0.5 - 0.15) + dz, w * 0.96, 3e-3, 8e-3);
  }
}
// Wall sections and cabinet panels share one box geometry. Update matrices only
// when their visible heights change, leaving the detailed source nodes exportable.
export function instanceBoxes(root, sourceGroups) {
  const display = new T.Group(), entries = [];
  root.add(display);
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert();
  const byMaterial = /* @__PURE__ */ new Map();
  for (const source of sourceGroups) {
    source.traverse((o) => {
      if (o.isMesh) {
        const a = byMaterial.get(o.material) || [];
        a.push(o);
        byMaterial.set(o.material, a);
      }
    });
  }
  for (const [mat, objects] of byMaterial) {
    const inst = new T.InstancedMesh(unit, mat, objects.length);
    inst.castShadow = !mat.transparent;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    display.add(inst);
    entries.push({ inst, objects });
  }
  const matrix = new T.Matrix4();
  return { display, update() {
    for (const source of sourceGroups) source.updateWorldMatrix(true, true);
    for (const { inst, objects } of entries) {
      let n = 0;
      for (const o of objects) {
        if (!o.visible) continue;
        inst.setMatrixAt(n++, matrix.multiplyMatrices(inv, o.matrixWorld));
      }
      inst.count = n;
      inst.instanceMatrix.needsUpdate = true;
    }
  } };
}
