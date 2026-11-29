import * as T from "../vendor/three.module.js";
import { SoftwareRenderer } from "./software-renderer.js";
import { OrbitControls } from "../vendor/OrbitControls.js";
import { instanceBoxes } from "./geometry.js";
import { buildLevel } from "./architecture.js";
import { materials } from "./materials.js";
import { canStand, clearPoint, inside } from "./navigation.js";
const V = (x, y, z) => new T.Vector3(x, y, z);
const dirs = { default: [-15, 14, 8.3], iso: [-14, 14, 9], front: [0, 1, 18], back: [0, 1, -18], left: [-18, 1, 0], right: [18, 1, 0], top: [0, 20, 1e-3] };
export class Viewer {
  constructor(host, cfg, state, changed) {
    this.host = host;
    this.cfg = cfg;
    this.s = state;
    this.changed = changed;
    this.scene = new T.Scene();
    this.scene.background = new T.Color("#e7e7de");
    this.scene.fog = new T.FogExp2("#e7e7de", 0.015);
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
    const r = this.r = gl ? new T.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: false }) : new SoftwareRenderer();
    r.setPixelRatio(r.isSoftware ? Math.min(1, 1250 / host.clientWidth) : Math.min(window.devicePixelRatio, window.innerWidth < 760 ? 1.5 : 1.75));
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    r.shadowMap.autoUpdate = false;
    r.outputColorSpace = T.SRGBColorSpace;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.07;
    host.append(r.domElement);
    this.ortho = new T.OrthographicCamera(-10, 10, 8, -8, 0.05, 220);
    this.persp = new T.PerspectiveCamera(58, 1, 0.045, 160);
    this.exCam = new T.PerspectiveCamera(35, 1, 0.06, 220);
    this.cam = this.ortho;
    this.cam.position.set(-16, 18, 18);
    this.controls = new OrbitControls(this.ortho, r.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.12;
    this.controls.minZoom = 0.32;
    this.controls.maxZoom = 15;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.target.set(1.8, 0.35, 7.15);
    this.controls.addEventListener("start", () => {
      this.motion = null;
      this.interactive = true;
    });
    this.controls.addEventListener("end", () => {
      this.interactive = false;
    });
    this.controls.addEventListener("change", () => {
      this.dirty = true;
    });
    this.mat = materials(cfg.palette);
    this.house = new T.Group();
    this.scene.add(this.house);
    this.levels = cfg.levels.map((l) => buildLevel(l, cfg, this.mat));
    this.levels.forEach((l) => {
      this.house.add(l.group);
      if (!r.isSoftware) {
        l.wallInstances = instanceBoxes(l.group, [l.shell]);
        l.cabinetInstances = instanceBoxes(l.group, [l.furn.cabinets]);
      }
    });
    const ground = new T.Mesh(new T.PlaneGeometry(150, 150), new T.MeshStandardMaterial({ color: "#dfdfd3", roughness: 1 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = cfg.levels[0].elevation - 0.219;
    ground.receiveShadow = true;
    this.scene.add(ground);
    this.sky = new T.HemisphereLight("#fff4dc", "#c7b9a9", 1.6);
    this.scene.add(this.sky);
    this.sun = new T.DirectionalLight("#ffedca", 3.1);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(window.innerWidth < 760 ? 1024 : 2048);
    Object.assign(this.sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 0.1, far: 68 });
    this.sun.shadow.normalBias = 0.018;
    this.sun.shadow.bias = -2e-4;
    this.sun.shadow.radius = 3;
    this.scene.add(this.sun, this.sun.target);
    this.fill = new T.DirectionalLight("#f5f1e2", 0.65);
    this.fill.position.set(7, 12, 16);
    this.scene.add(this.fill);
    this.indoor = [];
    for (const l of cfg.levels) for (const room of l.rooms) {
      const [x, z, X, Z] = room.bounds;
      const a = new T.PointLight("#ffcf95", 0, 5, 2);
      a.position.set((x + X) / 2, l.elevation + cfg.defaults.height - 0.2, (z + Z) / 2);
      this.scene.add(a);
      this.indoor.push(a);
    }
    this.dirty = true;
    this.keys = /* @__PURE__ */ new Set();
    this.stick = [0, 0];
    this.pitch = 0;
    this.yaw = 0;
    this.motion = null;
    this.prev = performance.now();
    this.labelFn = () => {
    };
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(host);
    this.bindWalk();
    this.resize();
    this.sync();
    this.setTime(state.time);
    this.fit("default", false);
    this.run();
    r.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      document.querySelector("#loading").hidden = false;
      document.querySelector("#loading").textContent = "图形上下文已中断，请刷新页面重新载入。";
    });
  }
  get index() {
    return Math.max(0, this.cfg.levels.findIndex((l) => l.id === this.s.level));
  }
  get level() {
    return this.cfg.levels[this.index];
  }
  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.w = w;
    this.h = h;
    this.r.setSize(w, h, false);
    this.ortho.left = -(w / h) * 8;
    this.ortho.right = w / h * 8;
    this.ortho.top = 8;
    this.ortho.bottom = -8;
    this.ortho.updateProjectionMatrix();
    this.exCam.aspect = w / h;
    this.exCam.updateProjectionMatrix();
    this.persp.aspect = w / h;
    this.persp.updateProjectionMatrix();
    if (this.s.mode !== "walk") this.fit(this.s.preset || "default", false);
    this.dirty = true;
  }
  sync() {
    const s = this.s, cut = s.mode === "doll" || s.mode === "plan";
    this.cam = s.mode === "walk" ? this.persp : s.mode === "exterior" || s.mode === "doll" && s.preset === "perspective" ? this.exCam : this.ortho;
    if (s.mode !== "walk") this.controls.object = this.cam;
    this.controls.enabled = s.mode !== "walk";
    this.controls.enableRotate = s.mode !== "plan";
    this.controls.autoRotate = s.spin && s.mode !== "plan" && s.mode !== "walk";
    this.controls.autoRotateSpeed = 0.6;
    this.levels.forEach((o, i) => {
      const show = s.level === "all" || i === this.index;
      o.group.visible = show;
      o.setCut(cut ? s.mode === "plan" ? 1.1 : s.cut : this.cfg.defaults.height, cut);
      o.furn.furniture.visible = s.furniture;
      o.furn.cabinets.visible = s.furniture;
      o.furn.green.visible = s.green;
      o.furn.art.visible = s.furniture && !cut;
      o.roof.visible = s.roof && !cut;
      o.luminaires.visible = !cut;
      if (o.wallInstances) {
        o.shell.visible = false;
        o.furn.cabinets.visible = false;
        o.wallInstances.update();
        o.cabinetInstances.update();
        o.cabinetInstances.display.visible = s.furniture;
      }
    });
    this.r.shadowMap.needsUpdate = true;
    this.dirty = true;
  }
  fit(preset = "default", smooth = true, room = null) {
    if (this.s.mode === "walk") return;
    const roomId = this.s.room;
    room = room || this.level.rooms.find((r) => r.id === roomId);
    const poly = room ? room.polygon : this.level.outline, low = this.level.elevation, top = low + (room ? 1.35 : this.s.mode === "exterior" ? this.cfg.defaults.height + 0.17 : 1.35);
    const all = poly.flatMap(([x, z]) => [V(x, low - 0.17, z), V(x, top, z)]);
    const bounds = new T.Box3().setFromPoints(all), target = bounds.getCenter(new T.Vector3());
    const plan = this.s.mode === "plan";
    let vec = plan ? this.w / this.h > 1.05 ? [-1e-3, 22, 0] : [0, 22, 1e-3] : this.s.mode === "exterior" && preset === "default" ? [-9.5, 9, 14] : dirs[preset] || dirs.default;
    if (!plan && (preset === "iso" || preset === "default") && this.w / this.h < 0.9) vec = [-4.5, 16, 14];
    const a = V(...vec).normalize().multiplyScalar(25);
    const cam = this.ortho.clone();
    cam.zoom = 1;
    cam.up.set(0, 1, 0);
    cam.position.copy(target).add(a);
    cam.lookAt(target);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    const pts = all.map((q) => q.clone().project(cam));
    const rx = Math.max(...pts.map((p) => p.x)) - Math.min(...pts.map((p) => p.x)), ry = Math.max(...pts.map((p) => p.y)) - Math.min(...pts.map((p) => p.y));
    const narrow = this.w < 700;
    const zoom = Math.min((narrow ? 1.55 : 1.7) / Math.max(0.04, rx), (narrow ? 1.32 : 1.44) / Math.max(0.04, ry), room ? 6 : 4);
    const dst = this.cam;
    const right = V(1, 0, 0).applyQuaternion(cam.quaternion), up = V(0, 1, 0).applyQuaternion(cam.quaternion), toward = a.clone().normalize(), tan = Math.tan(T.MathUtils.degToRad(this.exCam.fov / 2));
    const dist = Math.max(...all.map((pt) => {
      const d = pt.clone().sub(target);
      return d.dot(toward) + Math.max(Math.abs(d.dot(right)) / (tan * this.exCam.aspect * 0.82), Math.abs(d.dot(up)) / (tan * 0.7));
    }));
    const dest = target.clone().add(dst === this.exCam ? a.clone().setLength(dist) : a);
    this.motion = smooth ? { start: performance.now(), from: dst.position.clone(), to: dest, tf: this.controls.target.clone(), tt: target, zf: this.ortho.zoom, zt: zoom } : null;
    if (!smooth) {
      this.controls.target.copy(target);
      dst.position.copy(dest);
      this.ortho.zoom = zoom;
      this.ortho.updateProjectionMatrix();
      this.controls.update();
    }
    this.dirty = true;
  }
  setTime(hour) {
    this.s.time = Number(hour);
    const t = (hour - 6) / 12 * Math.PI, alt = Math.sin(t), day = T.MathUtils.smoothstep(alt, -0.17, 0.46), warm = 1 - T.MathUtils.smoothstep(alt, 0.05, 0.8);
    const pol = this.level.outline, center = new T.Box2().setFromPoints(pol.map(([x, z]) => new T.Vector2(x, z))).getCenter(new T.Vector2());
    this.sun.target.position.set(center.x, 0, center.y);
    this.sun.position.set(center.x + Math.cos(t) * 14, Math.max(1, alt * 18) + 3, center.y + 4 + Math.sin(t) * 3);
    this.sun.color.set("#fff2db").lerp(new T.Color("#efae79"), warm * 0.9);
    this.sun.intensity = day * (2.75 - 0.5 * warm);
    this.sky.intensity = 0.38 + day * 1.45;
    this.fill.intensity = 0.22 + day * 0.52;
    this.sky.color.set("#abbcde").lerp(new T.Color("#fff6df"), day);
    this.scene.background.set("#66717b").lerp(new T.Color("#e7e7dd"), day);
    this.scene.fog.color.copy(this.scene.background);
    this.indoor.forEach((l) => l.intensity = 0.65 + 7 * (1 - day));
    this.mat.bulb.emissiveIntensity = 0.3 + 2 * (1 - day);
    this.r.shadowMap.needsUpdate = true;
    this.dirty = true;
  }
  startWalk(room) {
    const l = this.level, o = this.levels[this.index];
    const at = clearPoint(l, o.blocks, room, this.s.furniture, this.s.green);
    this.s.mode = "walk";
    this.s.room = room.id;
    this.pitch = -0.07;
    this.yaw = room.heading || 0;
    this.persp.position.set(at[0], l.elevation + this.cfg.defaults.eyeHeight, at[1]);
    this.motion = null;
    this.sync();
    this.look();
    this.host.focus({ preventScroll: true });
  }
  look() {
    this.persp.rotation.order = "YXZ";
    this.persp.rotation.set(this.pitch, this.yaw, 0, "YXZ");
    this.dirty = true;
  }
  walkStep(dt) {
    const k = this.keys;
    let forward = Number(k.has("KeyW") || k.has("ArrowUp")) - Number(k.has("KeyS") || k.has("ArrowDown")) - this.stick[1], right = Number(k.has("KeyD") || k.has("ArrowRight")) - Number(k.has("KeyA") || k.has("ArrowLeft")) + this.stick[0];
    if (!forward && !right) return;
    const n = Math.max(1, Math.hypot(forward, right)), v = dt * (k.has("ShiftLeft") || k.has("ShiftRight") ? 2.8 : 1.5) / n, dx = (right * Math.cos(this.yaw) - forward * Math.sin(this.yaw)) * v, dz = (-forward * Math.cos(this.yaw) - right * Math.sin(this.yaw)) * v;
    const p = this.persp.position, valid = (x, z) => canStand(this.level, this.levels[this.index].blocks, x, z, this.s.furniture, this.s.green);
    if (valid(p.x + dx, p.z)) p.x += dx;
    if (valid(p.x, p.z + dz)) p.z += dz;
    const rm = this.level.rooms.find((r) => inside(p.x, p.z, r.polygon));
    if (rm && rm.id !== this.s.room) {
      this.s.room = rm.id;
      this.changed("room");
    }
    this.dirty = true;
  }
  bindWalk() {
    const el = this.r.domElement;
    let pointer = null, last = [0, 0];
    el.addEventListener("pointerdown", (e) => {
      if (this.s.mode !== "walk") return;
      pointer = e.pointerId;
      last = [e.clientX, e.clientY];
      el.setPointerCapture(pointer);
    });
    el.addEventListener("pointermove", (e) => {
      if (this.s.mode !== "walk" || e.pointerId !== pointer) return;
      this.yaw -= (e.clientX - last[0]) * 5e-3;
      this.pitch = T.MathUtils.clamp(this.pitch - (e.clientY - last[1]) * 48e-4, -1.35, 1.35);
      last = [e.clientX, e.clientY];
      this.look();
    });
    const end = () => {
      pointer = null;
    };
    el.addEventListener("pointercancel", end);
    el.addEventListener("pointerup", end);
    addEventListener("keydown", (e) => {
      if (this.s.mode !== "walk" || e.target.matches("input,select") || document.querySelector("dialog[open]")) return;
      if (/^(Arrow|Shift|Key[WASD])/.test(e.code)) {
        e.preventDefault();
        this.keys.add(e.code);
      }
    });
    addEventListener("keyup", (e) => this.keys.delete(e.code));
    addEventListener("blur", () => {
      this.keys.clear();
      this.stick = [0, 0];
    });
    const joy = document.querySelector("#joystick");
    const move = (e) => {
      const b = joy.getBoundingClientRect();
      let x = (e.clientX - b.left - b.width / 2) / 32, z = (e.clientY - b.top - b.height / 2) / 32;
      const n = Math.max(1, Math.hypot(x, z));
      this.stick = [x / n, z / n];
      joy.firstElementChild.style.transform = "translate(" + x / n * 23 + "px," + z / n * 23 + "px)";
    };
    joy.onpointerdown = (e) => {
      joy.setPointerCapture(e.pointerId);
      move(e);
    };
    joy.onpointermove = (e) => {
      if (joy.hasPointerCapture(e.pointerId)) move(e);
    };
    joy.onpointercancel = joy.onpointerup = () => {
      this.stick = [0, 0];
      joy.firstElementChild.style.transform = "";
    };
  }
  project(x, y, z) {
    const v = V(x, y, z).project(this.cam);
    return { x: (v.x + 1) * this.w / 2, y: (1 - v.y) * this.h / 2, visible: v.z >= -1 && v.z <= 1 && Math.abs(v.x) < 1.03 && Math.abs(v.y) < 1.03 };
  }
  run() {
    const maxDpr = Math.min(window.devicePixelRatio, innerWidth < 760 ? 1.5 : 1.75);
    let cost = 16, lastQualityChange = 0, lastInput = 0;
    const tick = (now) => {
      requestAnimationFrame(tick);
      const frameMs = Math.min(120, now - this.prev);
      const dt = Math.min(0.05, frameMs / 1000);
      this.prev = now;
      if (document.hidden) return;
      if (this.motion) {
        const a = this.motion, f = T.MathUtils.clamp((now - a.start) / 550, 0, 1), t = f * f * (3 - 2 * f);
        this.cam.position.lerpVectors(a.from, a.to, t);
        this.controls.target.lerpVectors(a.tf, a.tt, t);
        this.ortho.zoom = T.MathUtils.lerp(a.zf, a.zt, t);
        this.ortho.updateProjectionMatrix();
        if (f >= 1) this.motion = null;
        this.dirty = true;
      }
      if (this.s.mode === "walk") this.walkStep(dt);
      else this.controls.update(dt);
      const moving = this.interactive || this.motion || this.controls.autoRotate || this.keys.size || this.stick.some((n) => n !== 0);
      if (moving) lastInput = now;
      if (!this.r.isSoftware && this.w && now - lastQualityChange > 650) {
        const old = this.r.getPixelRatio();
        if (moving) cost = cost * 0.75 + frameMs * 0.25;
        const desired = moving && cost > 32 ? Math.max(.65, old * .82) : !moving && now - lastInput > 400 ? maxDpr : old;
        if (Math.abs(desired - old) > .025) {
          this.r.setPixelRatio(desired);
          this.dirty = true;
          lastQualityChange = now;
        }
      }
      if (this.r.isSoftware && this.w) {
        const cap = moving ? 680 : 1250, ratio = Math.min(moving ? 0.85 : 1, cap / this.w);
        if (Math.abs(ratio - this.r.getPixelRatio()) > 0.015) {
          this.r.setPixelRatio(ratio);
          this.r.setSize(this.w, this.h, false);
          this.dirty = true;
        }
      }
      if (this.dirty) {
        this.r.render(this.scene, this.cam);
        this.labelFn();
        this.dirty = false;
      }
    };
    requestAnimationFrame(tick);
  }
}
