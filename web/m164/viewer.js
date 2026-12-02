"use strict";
window.StrataView = (() => {
  const imageCache = new Map();
  function res(path) {
    return (window.FILE_ASSETS && window.FILE_ASSETS[path]) || (window.__resolveToolURL || String)(new URL(path, document.baseURI).href);
  }
  function image(path) {
    if (!imageCache.has(path))
      imageCache.set(
        path,
        new Promise((ok, fail) => {
          const i = new Image();
          i.crossOrigin = "anonymous";
          i.onload = () => ok(i);
          i.onerror = () => fail(Error(path));
          i.src = res(path);
        }),
      );
    return imageCache.get(path);
  }
  function pixels(im, max = 4100) {
    let can = document.createElement("canvas"),
      ratio = Math.min(1, max / im.width);
    can.width = Math.round(im.width * ratio);
    can.height = Math.round(im.height * ratio);
    let ctx = can.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(im, 0, 0, can.width, can.height);
    let data = ctx.getImageData(0, 0, can.width, can.height);
    return {
      w: can.width,
      h: can.height,
      buf: new Uint32Array(data.data.buffer),
      data: data.data,
    };
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
    TAU = Math.PI * 2;
  const at = new Float32Array(8193),
    as = new Float32Array(16385);
  for (let i = 0; i <= 8192; i++) at[i] = Math.atan(i / 8192);
  for (let i = 0; i <= 16384; i++) as[i] = Math.asin(i / 8192 - 1);
  function azimuth(x, z) {
    const a = Math.abs(x),
      b = Math.abs(z);
    let u =
      a > b
        ? Math.PI / 2 - at[Math.min(8192, ((8192 * b) / (a || 1)) | 0)]
        : at[Math.min(8192, ((8192 * a) / (b || 1)) | 0)];
    if (z < 0) u = Math.PI - u;
    return x < 0 ? -u : u;
  }
  function mixPixel(a, b, k) {
    const r = (a & 255) + ((((b & 255) - (a & 255)) * k) >> 8),
      g = ((a >> 8) & 255) + (((((b >> 8) & 255) - ((a >> 8) & 255)) * k) >> 8),
      bl =
        ((a >> 16) & 255) +
        (((((b >> 16) & 255) - ((a >> 16) & 255)) * k) >> 8);
    return (0xff000000 | (bl << 16) | (g << 8) | r) >>> 0;
  }
  const norm = (v) => Math.hypot(...v);
  function dir(c) {
    let cy = Math.cos(c.yaw),
      sy = Math.sin(c.yaw),
      cp = Math.cos(c.pitch),
      sp = Math.sin(c.pitch);
    return {
      right: [cy, 0, sy],
      up: [-sy * sp, cp, cy * sp],
      fwd: [sy * cp, sp, -cy * cp],
    };
  }
  function project(c, p, w, h) {
    let v = p.map((n, i) => n - c.pos[i]),
      o = dir(c),
      d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
      z = d(v, o.fwd),
      f = h / (2 * Math.tan((c.fov * Math.PI) / 360));
    return {
      x: w * 0.5 + (f * d(v, o.right)) / z,
      y: h * 0.5 - (f * d(v, o.up)) / z,
      z,
      dist: norm(v),
    };
  }
  function look(c, t) {
    let d = t.map((v, i) => v - c.pos[i]);
    c.yaw = Math.atan2(d[0], -d[2]);
    c.pitch = Math.atan2(d[1], Math.hypot(d[0], d[2]));
  }
  class Panorama {
    constructor(canvas, overlay) {
      this.canvas = canvas;
      this.overlay = overlay;
      this.ctx = canvas.getContext("2d", { alpha: false });
      this.oc = overlay.getContext("2d");
      this.station = null;
      this.map = null;
      this.revision = 0;
      this.pending = 0;
      this.sources = {};
      this.warps = [];
      this.cache = new Map();
      this.sized = "";
      this.key = "";
      this.lastCam = null;
    }
    async load(id) {
      let ticket = ++this.pending;
      if (!this.cache.has(id)) {
        let prom = Promise.all([
          image("views/" + id + ".jpg").then((im) => {
            const b = pixels(im, innerWidth < 720 ? 2304 : 4100);
            imageCache.delete("views/" + id + ".jpg");
            return b;
          }),
          image("views/" + id + "-depth.png")
            .then((im) => pixels(im))
            .catch(() => null),
        ]);
        this.cache.set(id, prom);
        if (this.cache.size > 3) {
          let first = this.cache.keys().next().value;
          if (first !== id) this.cache.delete(first);
        }
      }
      const [pic, dep] = await this.cache.get(id);
      if (ticket !== this.pending) return false;
      this.map = pic;
      this.depth = dep;
      this.station = id;
      this.revision++;
      this.key = "";
      return true;
    }
    setSurfaces(defs) {
      this.defs = defs;
      this.key = "";
    }
    clear() {
      this.oc.clearRect(0, 0, this.overlay.width, this.overlay.height);
    }
    visible(p, c, slack = 0.3) {
      if (!this.depth || !this.map) return true;
      const [dx, dy, dz] = p.map((n, i) => n - c.pos[i]);
      const r = Math.hypot(dx, dy, dz);
      if (r < 0.12) return true;
      const u = (((Math.atan2(dx, -dz) / TAU + 0.5) % 1) + 1) % 1,
        v = 0.5 - Math.asin(clamp(dy / r, -1, 1)) / Math.PI,
        d = this.depth;
      let b =
        d.data[
          4 *
            (clamp((v * d.h) | 0, 0, d.h - 1) * d.w +
              clamp((u * d.w) | 0, 0, d.w - 1))
        ];
      return b === 0 || b >= 249 || r <= b * 0.1 + slack;
    }
    draw(c, moving) {
      if (!this.map) return;
      const W = this.canvas.clientWidth,
        H = this.canvas.clientHeight;
      if (!W || !H) return;
      const ratio = Math.min(
        window.devicePixelRatio || 1.05,
        moving ? Math.min(1, 900 / W) : Math.min(1.4, 1700 / W),
      );
      const w = Math.max(1, Math.round(W * ratio)),
        h = Math.max(1, Math.round(H * ratio));
      let key = [
        w,
        h,
        c.yaw.toFixed(5),
        c.pitch.toFixed(5),
        c.fov,
        this.revision,
      ].join("/");
      if (key === this.key) return;
      this.key = key;
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
        this.frame = this.ctx.createImageData(w, h);
        this.packed = new Uint32Array(this.frame.data.buffer);
      }
      const { w: sw, h: sh, buf } = this.map;
      const f = h / (2 * Math.tan((c.fov * Math.PI) / 360)),
        sp = Math.sin(c.pitch),
        cp = Math.cos(c.pitch),
        out = this.packed;
      if (this.sized !== w + "_" + h + "_" + c.fov) {
        this.sized = w + "_" + h + "_" + c.fov;
        this.rx = Float32Array.from(
          { length: w },
          (_, x) => (x + 0.5 - w / 2) / f,
        );
        this.ry = Float32Array.from(
          { length: h },
          (_, y) => (h / 2 - y - 0.5) / f,
        );
        this.mags = new Float32Array(w * h);
        for (let y = 0, n = 0; y < h; y++)
          for (let x = 0; x < w; x++, n++)
            this.mags[n] =
              1 /
              Math.sqrt(this.rx[x] * this.rx[x] + this.ry[y] * this.ry[y] + 1);
      }
      const yaw = ((c.yaw % TAU) + TAU) % TAU,
        xf = sw / TAU,
        yf = sh / Math.PI;
      for (let y = 0, n = 0; y < h; y++) {
        let yy = this.ry[y],
          forward = cp - yy * sp,
          up = sp + yy * cp;
        for (let x = 0; x < w; x++, n++) {
          let tx = sw * 0.5 + xf * (yaw + azimuth(this.rx[x], forward)) - 0.5;
          if (tx >= sw) tx -= sw;
          if (tx >= sw) tx -= sw;
          if (tx < 0) tx += sw;
          let ix = tx | 0;
          const ai = clamp(((up * this.mags[n] + 1) * 8192) | 0, 0, 16384);
          let ty = clamp(sh * 0.5 - as[ai] * yf - 0.5, 0, sh - 1),
            iy = ty | 0,
            p = iy * sw + ix;
          if (moving) {
            out[n] = buf[p];
          } else {
            const dx = ix + 1 < sw ? 1 : 1 - sw,
              dy = iy + 1 < sh ? sw : 0,
              k = ((tx - ix) * 256) | 0,
              l = ((ty - iy) * 256) | 0;
            out[n] = mixPixel(
              mixPixel(buf[p], buf[p + dx], k),
              mixPixel(buf[p + dy], buf[p + dy + dx], k),
              l,
            );
          }
        }
      }
      this.ctx.putImageData(this.frame, 0, 0);
      const or = Math.min(1, 1100 / W);
      this.overlay.width = Math.max(1, Math.round(W * or));
      this.overlay.height = Math.max(1, Math.round(H * or));
      this.buildWarps(c);
    }
    buildWarps(c) {
      this.warps = [];
      if (!this.defs) return;
      let w = this.overlay.width,
        h = this.overlay.height,
        o = dir(c),
        f = h / (2 * Math.tan((c.fov * Math.PI) / 360));
      for (const d of this.defs) {
        const P = (u, v) =>
          d.axis === "z"
            ? [d.x + (u - 0.5) * d.w, d.y + (0.5 - v) * d.h, d.z]
            : [d.x, d.y + (0.5 - v) * d.h, d.z + (u - 0.5) * d.w];
        let pp = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)].map((p) =>
          project(c, p, w, h),
        );
        if (
          (d.axis === "z" && c.pos[2] < d.z) ||
          (d.axis === "x" && c.pos[0] > d.x) ||
          pp.every((p) => p.z < 0.01)
        )
          continue;
        let bounds = pp.every((p) => p.z > 0.03)
          ? [
              Math.floor(Math.min(...pp.map((p) => p.x))),
              Math.floor(Math.min(...pp.map((p) => p.y))),
              Math.ceil(Math.max(...pp.map((p) => p.x))),
              Math.ceil(Math.max(...pp.map((p) => p.y))),
            ]
          : [0, 0, w, h];
        let [x0, y0, x1, y1] = [
          clamp(bounds[0], 0, w),
          clamp(bounds[1], 0, h),
          clamp(bounds[2], 0, w),
          clamp(bounds[3], 0, h),
        ];
        let W = x1 - x0,
          H = y1 - y0;
        if (W < 2 || H < 2) continue;
        let im = this.oc.createImageData(W, H);
        let lut = new Int32Array(W * H);
        lut.fill(-1);
        const isZ = d.axis === "z",
          axis = isZ ? 2 : 0,
          distance = (isZ ? d.z : d.x) - c.pos[axis];
        let any = false;
        for (let y = 0, n = 0; y < H; y++) {
          const sy = (h / 2 - y - y0 - 0.5) / f;
          for (let x = 0; x < W; x++, n++) {
            let sx = (x + x0 + 0.5 - w / 2) / f;
            let ray = [0, 1, 2].map(
              (i) => o.fwd[i] + o.right[i] * sx + o.up[i] * sy,
            );
            let k = distance / ray[axis];
            if (k <= 0.035) continue;
            let p = ray.map((v, i) => v * k + c.pos[i]);
            let u = 0.5 + (isZ ? p[0] - d.x : p[2] - d.z) / d.w,
              v = 0.5 - (p[1] - d.y) / d.h;
            if (u < 0 || v < 0 || u >= 1 || v >= 1 || !this.visible(p, c, 0.21))
              continue;
            lut[n] =
              Math.min(d.sw - 1, (u * d.sw) | 0) +
              Math.min(d.sh - 1, (v * d.sh) | 0) * d.sw;
            any = true;
          }
        }
        if (any)
          this.warps.push({
            id: d.id,
            frame: im,
            out: new Uint32Array(im.data.buffer),
            lut,
            x: x0,
            y: y0,
          });
      }
      this.versions = {};
    }
    paintOver(sources) {
      for (const v of this.warps) {
        let s = sources[v.id];
        if (!s || this.versions?.[v.id] === s.version) continue;
        this.versions[v.id] = s.version;
        for (let i = 0; i < v.lut.length; i++) {
          let j = v.lut[i];
          v.out[i] = j >= 0 ? s.buf[j] : 0;
        }
        this.oc.putImageData(v.frame, v.x, v.y);
      }
    }
  }
  return { res, image, pixels, project, dir, look, Panorama, clamp };
})();
