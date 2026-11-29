export function inside(x, z, poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i], [c, d] = poly[j];
    if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) hit = !hit;
  }
  return hit;
}
const distSeg = (x, z, a, b) => {
  const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz);
};
export function canStand(level, blocks, x, z, visible = true, plants = true, r = 0.185) {
  if (!inside(x, z, level.outline)) return false;
  if (blocks.some((b) => distSeg(x, z, b.a, b.b) < b.r + r)) return false;
  for (const f of level.furniture) {
    if (f.type === "shower" && visible) {
      const [cx, cz] = f.position, [w, d] = f.size;
      if (distSeg(x, z, [cx - 0.46 * w, cz + 0.48 * d], [cx - 0.14 * w, cz + 0.48 * d]) < r + 7e-3) return false;
    }
    if (["artwork", "curtain", "upperKitchen", "shower"].includes(f.type) || (f.type === "plant" ? !plants : !visible)) continue;
    const dx = x - f.position[0], dz = z - f.position[1], a = (f.rotation || 0) * Math.PI / 180;
    const lx = dx * Math.cos(a) - dz * Math.sin(a), lz = dx * Math.sin(a) + dz * Math.cos(a);
    const margin = f.type === "plant" ? 0.7 : 1;
    if (Math.hypot(Math.max(0, Math.abs(lx) - f.size[0] * margin / 2), Math.max(0, Math.abs(lz) - f.size[1] * margin / 2)) < r) return false;
  }
  return true;
}
export function clearPoint(level, blocks, room, show, plants) {
  const [x, z] = room.spawn;
  if (canStand(level, blocks, x, z, show, plants)) return [x, z];
  for (let rad = 0.12; rad < 2; rad += 0.12) for (let i = 0; i < 16; i++) {
    const X = x + rad * Math.cos(i * Math.PI / 8), Z = z + rad * Math.sin(i * Math.PI / 8);
    if (inside(X, Z, room.polygon) && canStand(level, blocks, X, Z, show, plants)) return [X, Z];
  }
  throw Error("房间没有足够通行净空");
}
