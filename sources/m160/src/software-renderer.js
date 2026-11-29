// Depth-buffer rasterizer for systems without WebGL2. It consumes the same Three.js
// meshes, UVs, transforms, sunlight, clipping geometry and cameras as the GPU path.
import * as T from "../vendor/three.module.js";
import { mergeVertices } from "../vendor/BufferGeometryUtils.js";
const STRIDE = 11, texCache = /* @__PURE__ */ new WeakMap(), geomCache = /* @__PURE__ */ new WeakMap();
function texture(t) {
  if (!t || !t.image?.width) return null;
  if (texCache.has(t)) return texCache.get(t);
  const c = document.createElement("canvas");
  c.width = Math.min(512, t.image.width);
  c.height = Math.min(512, t.image.height);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(t.image, 0, 0, c.width, c.height);
  const out = { data: ctx.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height, u: t.repeat.x, v: t.repeat.y };
  texCache.set(t, out);
  return out;
}
function geometry(g) {
  let c = geomCache.get(g);
  if (c) return c;
  const q = g.index ? g : mergeVertices(g, 1e-5);
  c = { p: q.attributes.position.array, n: q.attributes.normal.array, uv: q.attributes.uv.array, ix: q.index.array };
  geomCache.set(g, c);
  return c;
}
function shadowTri(map, size, A, B, C) {
  const ax = A[0], ay = A[1], bx = B[0], by = B[1], cx = C[0], cy = C[1], den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
  if (Math.abs(den) < 0.02) return;
  const loX = Math.max(0, Math.floor(Math.min(ax, bx, cx))), hiX = Math.min(size - 1, Math.ceil(Math.max(ax, bx, cx))), loY = Math.max(0, Math.floor(Math.min(ay, by, cy))), hiY = Math.min(size - 1, Math.ceil(Math.max(ay, by, cy)));
  for (let y = loY; y <= hiY; y++) for (let x = loX; x <= hiX; x++) {
    const i = ((by - cy) * (x + 0.5 - cx) + (cx - bx) * (y + 0.5 - cy)) / den, j = ((cy - ay) * (x + 0.5 - cx) + (ax - cx) * (y + 0.5 - cy)) / den, k = 1 - i - j;
    if (i < 0 || j < 0 || k < 0) continue;
    const z = i * A[2] + j * B[2] + k * C[2], idx = x + y * size;
    if (z < map[idx]) map[idx] = z;
  }
}
export class SoftwareRenderer {
  constructor() {
    this.domElement = document.createElement("canvas");
    this.ctx = this.domElement.getContext("2d", { alpha: false });
    this.ratio = 1;
    this.shadowMap = { needsUpdate: true };
    this.cache = /* @__PURE__ */ new WeakMap();
    this.shadowSize = 640;
    this.shadow = new Float32Array(this.shadowSize ** 2);
    this.shadowCamera = new T.OrthographicCamera(-10, 10, 10, -10, 0.01, 55);
    this.info = { render: { calls: 0, triangles: 0 } };
    this.isSoftware = true;
  }
  setPixelRatio(a) {
    this.ratio = a;
  }
  getPixelRatio() {
    return this.ratio;
  }
  setSize(w, h) {
    this.domElement.width = Math.max(1, Math.round(w * this.ratio));
    this.domElement.height = Math.max(1, Math.round(h * this.ratio));
    this.img = this.ctx.createImageData(this.domElement.width, this.domElement.height);
    this.depth = new Float32Array(this.img.width * this.img.height);
  }
  world(mesh) {
    const geo = geometry(mesh.geometry), p = geo.p, n = geo.n, e = mesh.matrixWorld.elements;
    let entry = this.cache.get(mesh);
    if (entry && entry.matrix.every((v, i) => v === e[i])) return entry;
    const normal = new T.Matrix3().getNormalMatrix(mesh.matrixWorld).elements, out = new Float32Array(p.length * 2);
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i], y = p[i + 1], z = p[i + 2], a = n[i], b = n[i + 1], c = n[i + 2], j = i * 2;
      out[j] = e[0] * x + e[4] * y + e[8] * z + e[12];
      out[j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
      out[j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      const nx = normal[0] * a + normal[3] * b + normal[6] * c, ny = normal[1] * a + normal[4] * b + normal[7] * c, nz = normal[2] * a + normal[5] * b + normal[8] * c, h = Math.hypot(nx, ny, nz) || 1;
      out[j + 3] = nx / h;
      out[j + 4] = ny / h;
      out[j + 5] = nz / h;
    }
    entry = { geo, out, matrix: [...e], mesh, proj: new Float32Array(p.length / 3 * STRIDE) };
    this.cache.set(mesh, entry);
    return entry;
  }
  render(scene, camera) {
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    const meshes = [], lamps = [];
    let sun;
    scene.traverseVisible((o) => {
      if (o.isPointLight) lamps.push(o);
      if (o.isMesh) meshes.push(this.world(o));
      if (o.isDirectionalLight && o.castShadow) sun = o;
    });
    if (!sun) return;
    const day = Math.min(1, sun.intensity / 2.2), tint = sun.color.getHex(), sunG = (tint >> 8 & 255) / 255, sunB = (tint & 255) / 255, dir = sun.position.clone().sub(sun.target.position).normalize(), shadowCam = this.shadowCamera;
    shadowCam.position.copy(sun.position);
    shadowCam.lookAt(sun.target.position);
    shadowCam.updateMatrixWorld();
    const sm = new T.Matrix4().multiplyMatrices(shadowCam.projectionMatrix, shadowCam.matrixWorldInverse).elements, pv = new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements, size = this.shadowSize;
    const shadowVec = (x, y, z) => [(sm[0] * x + sm[4] * y + sm[8] * z + sm[12] + 1) * size / 2, (1 - sm[1] * x - sm[5] * y - sm[9] * z - sm[13]) * size / 2, sm[2] * x + sm[6] * y + sm[10] * z + sm[14]];
    if (this.shadowMap.needsUpdate) {
      this.shadow.fill(1e6);
      for (const a of meshes) {
        if (!a.mesh.castShadow) continue;
        const pts = [];
        for (let j = 0; j < a.out.length; j += 6) pts.push(shadowVec(a.out[j], a.out[j + 1], a.out[j + 2]));
        const ix = a.geo.ix;
        for (let k = 0; k < ix.length; k += 3) shadowTri(this.shadow, size, pts[ix[k]], pts[ix[k + 1]], pts[ix[k + 2]]);
      }
      this.shadowMap.needsUpdate = false;
    }
    this.depth.fill(1e6);
    const bg = scene.background.getHex(), u32 = new Uint32Array(this.img.data.buffer);
    u32.fill((4278190080 | (bg & 255) << 16 | bg & 65280 | bg >>> 16) >>> 0);
    const W = this.img.width, H = this.img.height, data = this.img.data;
    meshes.sort((a, b) => Number(a.mesh.material.transparent) - Number(b.mesh.material.transparent));
    let tris = 0;
    for (const obj of meshes) {
      const { out, geo, proj, mesh } = obj, mat = mesh.material, map = texture(mat.map), hex = mat.color.getHex(), R = hex >> 16, G = hex >> 8 & 255, B = hex & 255, opacity = mat.opacity, contact = mat.isMeshBasicMaterial && mat.transparent, emits = mat.emissiveIntensity > 0 && mat.emissive?.getHex() > 0;
      for (let i = 0, j = 0, k = 0; j < out.length; i += STRIDE, j += 6, k += 2) {
        const x = out[j], y = out[j + 1], z = out[j + 2], nx = out[j + 3], ny = out[j + 4], nz = out[j + 5], w = pv[3] * x + pv[7] * y + pv[11] * z + pv[15];
        proj[i] = pv[0] * x + pv[4] * y + pv[8] * z + pv[12];
        proj[i + 1] = pv[1] * x + pv[5] * y + pv[9] * z + pv[13];
        proj[i + 2] = pv[2] * x + pv[6] * y + pv[10] * z + pv[14];
        proj[i + 3] = w;
        proj[i + 4] = geo.uv[k];
        proj[i + 5] = geo.uv[k + 1];
        const amb = (0.55 + 0.16 * ((ny + 1) * 0.5) + 0.08 * Math.max(0, -nx * 0.7 + nz * 0.38)) * (0.52 + 0.48 * day);
        const direct = Math.max(0, nx * dir.x + ny * dir.y + nz * dir.z) * (0.28 + 0.1 * day);
        let local = 0;
        if (day < 0.85 && mesh.castShadow) {
          for (const lamp of lamps) {
            const lx = lamp.position.x - x, ly = lamp.position.y - y, lz = lamp.position.z - z, dist = lx * lx + ly * ly + lz * lz;
            if (dist < 16) local += 0.061 * lamp.intensity * Math.max(0.12, (lx * nx + ly * ny + lz * nz) / Math.sqrt(dist + 1e-3)) / (1 + dist);
          }
        }
        proj[i + 6] = contact ? 1 : amb + direct + local;
        proj[i + 7] = (sm[0] * x + sm[4] * y + sm[8] * z + sm[12] + 1) * size / 2;
        proj[i + 8] = (1 - sm[1] * x - sm[5] * y - sm[9] * z - sm[13]) * size / 2;
        proj[i + 9] = sm[2] * x + sm[6] * y + sm[10] * z + sm[14];
        proj[i + 10] = y;
      }
      const draw = (arr, a, b, c) => {
        const wa = 1 / arr[a + 3], wb = 1 / arr[b + 3], wc = 1 / arr[c + 3];
        const ax = (1 + arr[a] * wa) * W / 2, ay = (1 - arr[a + 1] * wa) * H / 2, bx = (1 + arr[b] * wb) * W / 2, by = (1 - arr[b + 1] * wb) * H / 2, cx = (1 + arr[c] * wc) * W / 2, cy = (1 - arr[c + 1] * wc) * H / 2, den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
        if (Math.abs(den) < 0.08 || den > 0 && mat.side !== T.DoubleSide) return;
        const l = Math.max(0, Math.floor(Math.min(ax, bx, cx))), r = Math.min(W - 1, Math.ceil(Math.max(ax, bx, cx))), t = Math.max(0, Math.floor(Math.min(ay, by, cy))), bot = Math.min(H - 1, Math.ceil(Math.max(ay, by, cy)));
        if (l > r || t > bot) return;
        tris++;
        const da = (by - cy) / den, db = (cy - ay) / den, za = arr[a + 2] * wa, zb = arr[b + 2] * wb, zc = arr[c + 2] * wc;
        for (let y = t; y <= bot; y++) {
          let i = ((by - cy) * (l + 0.5 - cx) + (cx - bx) * (y + 0.5 - cy)) / den, j = ((cy - ay) * (l + 0.5 - cx) + (ax - cx) * (y + 0.5 - cy)) / den;
          for (let x = l; x <= r; x++, i += da, j += db) {
            const k = 1 - i - j;
            if (i < -1e-5 || j < -1e-5 || k < -1e-5) continue;
            const idx = y * W + x, depth = i * za + j * zb + k * zc;
            if (depth > this.depth[idx] + 1e-7 || depth < -1 || depth > 1) continue;
            const inv = 1 / (i * wa + j * wb + k * wc), A = i * wa * inv, Q = j * wb * inv, C = k * wc * inv;
            let red = R, green = G, blue = B, alpha = opacity;
            if (map) {
              let u = (A * arr[a + 4] + Q * arr[b + 4] + C * arr[c + 4]) * map.u, v = (A * arr[a + 5] + Q * arr[b + 5] + C * arr[c + 5]) * map.v;
              u -= Math.floor(u);
              v -= Math.floor(v);
              const pix = (Math.min(map.h - 1, (1 - v) * map.h | 0) * map.w + Math.min(map.w - 1, u * map.w | 0)) * 4;
              red *= map.data[pix] / 255;
              green *= map.data[pix + 1] / 255;
              blue *= map.data[pix + 2] / 255;
              alpha *= map.data[pix + 3] / 255;
            }
            let light = A * arr[a + 6] + Q * arr[b + 6] + C * arr[c + 6];
            if (day > 0.01 && !contact) {
              const sx = A * arr[a + 7] + Q * arr[b + 7] + C * arr[c + 7] | 0, sy = A * arr[a + 8] + Q * arr[b + 8] + C * arr[c + 8] | 0, sd = A * arr[a + 9] + Q * arr[b + 9] + C * arr[c + 9];
              if (sx > 0 && sx < size - 2 && sy > 0 && sy < size - 2) {
                const n = sx + sy * size, th = sd - 165e-5;
                let sh = (this.shadow[n] < th) + (this.shadow[n + 1] < th) + (this.shadow[n + size] < th) + (this.shadow[n + size + 1] < th);
                light *= 1 - 0.053 * day * sh;
              }
            }
            if (!day && !contact && mesh.castShadow) light += 0.12;
            if (emits) light = 1.08;
            green *= 0.94 + 0.06 * sunG;
            blue *= 0.84 + 0.16 * sunB;
            const o = idx * 4;
            data[o] = red * light * alpha + data[o] * (1 - alpha);
            data[o + 1] = green * light * alpha + data[o + 1] * (1 - alpha);
            data[o + 2] = blue * light * alpha + data[o + 2] * (1 - alpha);
            if (mat.depthWrite) this.depth[idx] = depth;
          }
        }
      };
      const ix = geo.ix;
      for (let k = 0; k < ix.length; k += 3) {
        const a = ix[k] * STRIDE, b = ix[k + 1] * STRIDE, c = ix[k + 2] * STRIDE;
        const near = (id) => proj[id + 2] + proj[id + 3];
        if (near(a) >= 0 && near(b) >= 0 && near(c) >= 0) {
          draw(proj, a, b, c);
          continue;
        }
        if (near(a) < 0 && near(b) < 0 && near(c) < 0) continue;
        const clipped = [];
        for (const [i, j] of [[a, b], [b, c], [c, a]]) {
          const u = near(i), v = near(j);
          if (u >= 0) for (let q = 0; q < STRIDE; q++) clipped.push(proj[i + q]);
          if (u < 0 !== v < 0) {
            const t = u / (u - v);
            for (let q = 0; q < STRIDE; q++) clipped.push(proj[i + q] + t * (proj[j + q] - proj[i + q]));
          }
        }
        for (let j = STRIDE; j < clipped.length - STRIDE; j += STRIDE) draw(clipped, 0, j, j + STRIDE);
      }
    }
    this.ctx.putImageData(this.img, 0, 0);
    this.info.render = { calls: meshes.length, triangles: tris };
  }
}
