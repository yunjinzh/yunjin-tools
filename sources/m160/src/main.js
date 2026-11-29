import source from "../house-config.json";
import { canStand } from "./navigation.js";
import { Viewer } from "./viewer.js";
import { loading } from "./materials.js";
import { fillIcons, icon } from "./ui/icons.js";
import { panel, updateClock, presets, esc, $ } from "./ui/panels.js";
import { download, exportGLB, screenshot } from "./export.js";
fillIcons();
const s = { mode: "doll", level: "f1", room: null, preset: "default", cut: 0.87, time: 14, labels: false, dims: false, roof: true, furniture: true, green: true, spin: false };
let v, cfg, lastMode = "doll", pop = "", timer;
const note = (msg) => {
  const e = $("#toast");
  e.textContent = msg;
  e.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => e.hidden = true, 2400);
};
let showLoading = true;
loading.onLoad = () => {
  showLoading = false;
  $("#loading").hidden = true;
  if (v) {
    v.r.shadowMap.needsUpdate = true;
    v.dirty = true;
  }
};
loading.onError = () => {
  note("部分材质载入失败，请检查资源文件");
};
function update() {
  panel(v, s);
  updateClock(s);
  $("#level").value = s.level;
  $("#time").value = s.time;
  v.dirty = true;
}
function closePop() {
  pop = "";
  $("#popover").hidden = true;
}
function setMode(mode) {
  closePop();
  if (mode === "walk") {
    enter(v.level.rooms.find((r) => r.id === s.room) || v.level.rooms.find((r) => r.id === "living") || v.level.rooms[0]);
    return;
  }
  if (s.mode === "walk") {
    v.keys.clear();
    v.stick = [0, 0];
    s.room = null;
  }
  s.mode = mode;
  s.preset = "default";
  s.spin = false;
  s.labels = mode === "plan";
  if (mode === "exterior") {
    s.room = null;
    s.roof = true;
  }
  s.level = mode === "exterior" ? "all" : v.level.id;
  v.sync();
  v.fit("default");
  update();
}
function enter(r) {
  if (s.mode !== "walk") lastMode = s.mode;
  try {
    v.startWalk(r);
    s.level = v.level.id;
    v.sync();
    closePop();
    update();
    if (innerWidth <= 760) {
      $(".inspector").classList.remove("open");
      $("#sheet").setAttribute("aria-expanded", "false");
    }
  } catch (e) {
    note(e.message);
  }
}
function select(id) {
  const r = v.level.rooms.find((r2) => r2.id === id);
  if (!r) return;
  if (s.mode === "walk") {
    enter(r);
    return;
  }
  if (s.mode === "exterior") {
    s.mode = "doll";
    s.level = v.level.id;
  }
  s.room = r.id;
  s.preset = "default";
  s.spin = false;
  v.sync();
  v.fit("default", true, r);
  update();
}
function overview() {
  s.room = null;
  if (s.mode === "walk") {
    setMode(lastMode);
    return;
  }
  s.preset = "default";
  v.sync();
  v.fit("default");
  update();
}
function allocateLabels() {
  const a = $("#annotations");
  a.innerHTML = "";
  for (const r of v.level.rooms) {
    const b = document.createElement("button");
    b.className = "label";
    b.dataset.room = r.id;
    a.append(b);
  }
  for (let i = 0; i < 2; i++) {
    const d = document.createElement("span");
    d.className = "dim";
    a.append(d);
  }
  const ns = "http://www.w3.org/2000/svg";
  const el = document.createElementNS(ns, "svg");
  el.setAttribute("width", "100%");
  el.setAttribute("height", "100%");
  el.style.cssText = "position:absolute;inset:0;pointer-events:none";
  el.innerHTML = '<g stroke="#687563" stroke-width="1" stroke-opacity=".75" fill="none"><path/><path/></g>';
  a.prepend(el);
}
function annotations() {
  const l = v.level, r = l.rooms.find((r2) => r2.id === s.room), height = l.elevation;
  const p = v.cam.position, t = v.controls.target;
  const deg = s.mode === "walk" ? v.yaw * 180 / Math.PI : Math.atan2(p.x - t.x, p.z - t.z) * 180 / Math.PI;
  $("#needle").style.transform = "rotate(" + deg + "deg)";
  $("#needle").dataset.angle = deg;
  const marks = $("#annotations").querySelectorAll(".label");
  l.rooms.forEach((room, i) => {
    const label = marks[i];
    const [x2, z2, X2, Z2] = room.bounds;
    const point = v.project((x2 + X2) / 2, height + 0.4, (z2 + Z2) / 2);
    label.hidden = !(s.labels && point.visible && s.mode !== "walk" && (!r || s.mode === "plan" || r.id === room.id));
    if (!label.hidden) {
      label.style.left = point.x + "px";
      label.style.top = point.y + "px";
      label.innerHTML = esc(room.name) + (s.mode === "plan" || s.dims ? "<small>" + room.area.toFixed(1) + " m²" + (s.dims ? " · " + (X2 - x2).toFixed(2) + " × " + (Z2 - z2).toFixed(2) + " m" : "") + "</small>" : "");
      label.classList.toggle("selected", r?.id === room.id);
    }
  });
  const ext = r ? r.polygon : l.outline, xs = ext.map((q) => q[0]), zs = ext.map((q) => q[1]), x = Math.min(...xs), X = Math.max(...xs), z = Math.min(...zs), Z = Math.max(...zs), off = r ? 0.15 : 0.43;
  const dims = [[x, Z + off, X, Z + off], [x - off, z, x - off, Z]];
  const ann = $("#annotations"), lines = ann.querySelector("svg");
  lines.style.display = s.dims && s.mode !== "walk" ? "" : "none";
  ann.querySelectorAll(".dim").forEach((d, i) => {
    const [a, b, c, e] = dims[i], A = v.project(a, height + 0.06, b), B = v.project(c, height + 0.06, e);
    d.hidden = !s.dims || s.mode === "walk" || !A.visible && !B.visible;
    if (d.hidden) return;
    const gx = B.x - A.x, gy = B.y - A.y, n = Math.hypot(gx, gy) || 1, dx = -gy / n * 4, dy = gx / n * 4;
    lines.querySelectorAll("path")[i].setAttribute("d", `M${A.x} ${A.y}L${B.x} ${B.y} M${A.x - dx} ${A.y - dy}l${2 * dx} ${2 * dy} M${B.x - dx} ${B.y - dy}l${2 * dx} ${2 * dy}`);
    d.style.left = (A.x + B.x) / 2 + "px";
    d.style.top = (A.y + B.y) / 2 + "px";
    d.textContent = "≈ " + (i ? Z - z : X - x).toFixed(2) + " m";
  });
  if (s.mode === "walk") {
    const dot = $("#walkDot");
    if (dot) {
      const xx = l.outline.map((q) => q[0]), zz = l.outline.map((q) => q[1]), mx = Math.max(...xx), mz = Math.min(...zz), scale = Math.min(235 / (Math.max(...zz) - mz), 51 / (mx - Math.min(...xx)));
      dot.setAttribute("cx", 24 + (p.z - mz) * scale);
      dot.setAttribute("cy", 7 + (mx - p.x) * scale);
      dot.setAttribute("visibility", "visible");
    }
  }
}
function openPop(key) {
  if (pop === key) {
    closePop();
    return;
  }
  pop = key;
  const opts = [["furniture", "家具与软装"], ["labels", "房间标签"], ["roof", "屋盖"], ["green", "绿植景观"], ["dims", "尺寸标注"], ["spin", "自动环绕"]];
  $("#popover").innerHTML = '<div class="popHead">' + (key === "views" ? "摄像机视角" : "显示设置") + '<button id="popX" aria-label="关闭">×</button></div>' + (key === "views" ? '<div class="viewGrid">' + Object.entries(presets).map(([id, n]) => '<button data-preset="' + id + '">' + n + "</button>").join("") + "</div>" : opts.map(([id, n]) => '<label class="opt">' + n + '<input type="checkbox" data-option="' + id + '" ' + (s[id] ? "checked" : "") + (id === "roof" && s.mode !== "exterior" ? ' disabled title="外观模式下可切换屋盖"' : id === "spin" && s.mode === "plan" ? " disabled" : "") + "></label>").join("") + '<label class="opt">剖切高度 <output id="cutValue">' + s.cut.toFixed(2) + ' m</output></label><input id="cut" aria-label="剖切高度" type="range" step=".02" min=".15" max="' + cfg.defaults.height + '" value="' + s.cut + '" ' + (s.mode === "doll" ? "" : "disabled") + ">");
  $("#popover").hidden = false;
}
function dialog(title, html) {
  $("#dialogTitle").textContent = title;
  $("#dialogBody").innerHTML = html;
  if (!$("#dialog").open) $("#dialog").showModal();
}
function help() {
  dialog("操作与模型资料", '<p><b>观察住宅</b>　拖动旋转，滚轮缩放，右键拖动平移。触屏可双指缩放及平移。</p><p><b>进入房间</b>　点击索引或小地图中的房间，再选择“进入房间”。使用 WASD 或方向键行走，拖动鼠标环顾，Shift 加速，Esc 退出。手机使用摇杆移动。</p><p class="dataNotes">' + cfg.assumptions.map(esc).join(" ") + '</p><div class="dialogLinks"><button class="subBtn" id="ref">原始户型图</button><a class="subBtn" href="house-config.json" download>下载房屋配置</a><a class="subBtn" href="assets/models/nanshu-apartment.glb" download>下载完整住宅 GLB</a><button class="subBtn" id="modelExport">导出当前模型 GLB</button></div>');
}
function exportBox() {
  dialog("导出视图", '<label class="opt">图片长边<select id="outSize"><option>2048</option><option selected>3072</option><option>4096</option></select></label><label class="opt">包含控制界面<input id="outUi" type="checkbox"></label><label class="opt">包含房间标签<input id="outLabels" type="checkbox" ' + (s.labels ? "checked" : "") + '></label><label class="opt">包含尺寸标注<input id="outDims" type="checkbox" ' + (s.dims ? "checked" : "") + '></label><button id="savePng" class="primary">' + icon("camera") + "保存 PNG 图片</button>");
}
function attach() {
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button,[data-room]");
    if (!b) {
      if (!e.target.closest("#popover")) closePop();
      return;
    }
    if (!b.closest("#popover") && !["display", "views"].includes(b.id)) closePop();
    if (b.dataset.room) {
      select(b.dataset.room);
      return;
    }
    if (b.dataset.mode) {
      setMode(b.dataset.mode);
      return;
    }
    if (b.dataset.preset) {
      const pick = b.dataset.preset;
      if (s.mode === "plan" && pick === "top") {
        closePop();
        return;
      }
      if (s.mode === "plan") s.mode = "doll";
      s.preset = pick;
      s.spin = false;
      v.sync();
      v.fit(pick);
      update();
      closePop();
      return;
    }
    switch (b.id) {
      case "overview":
      case "reset":
        overview();
        break;
      case "enter":
        enter(v.level.rooms.find((r) => r.id === s.room));
        break;
      case "display":
      case "views":
        openPop(b.id);
        break;
      case "popX":
        closePop();
        break;
      case "compass":
        setMode("plan");
        break;
      case "sheet": {
        const on = $(".inspector").classList.toggle("open");
        b.setAttribute("aria-expanded", on);
        break;
      }
      case "full":
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch {
          note("当前浏览器未允许全屏显示");
        }
        break;
      case "clean":
      case "restore": {
        const on = document.body.classList.toggle("isClean");
        $("#restore").hidden = !on;
        break;
      }
      case "exitWalk":
        setMode(lastMode);
        break;
      case "help":
        help();
        break;
      case "ref":
        dialog("原始户型图", '<img alt="用户提供的六空间户型图" id="sourceImg" src="assets/floorplan-reference.png">');
        break;
      case "export":
        exportBox();
        break;
      case "closeDialog":
        $("#dialog").close();
        break;
      case "modelExport":
        b.disabled = true;
        try {
          download(await exportGLB(v), cfg.name + "-当前模型.glb");
          note("模型已导出");
        } catch (e2) {
          note("导出失败：" + e2.message);
        } finally {
          b.disabled = false;
        }
        break;
      case "savePng": {
        const opts = { ui: $("#outUi").checked, labels: $("#outLabels").checked, dims: $("#outDims").checked, longEdge: Number($("#outSize").value) };
        $("#dialog").close();
        try {
          download(await screenshot(v, s, opts), cfg.name + "-" + s.mode + ".png");
          note("图片已导出");
        } catch (e2) {
          note("图片导出失败：" + e2.message);
        }
        break;
      }
    }
  });
  $("#time").oninput = (e) => {
    v.setTime(e.target.value);
    updateClock(s);
  };
  $("#level").onchange = (e) => {
    s.level = e.target.value;
    s.room = null;
    if (s.mode === "walk") s.mode = "doll";
    s.preset = "default";
    v.sync();
    v.fit();
    allocateLabels();
    update();
  };
  $("#popover").oninput = (e) => {
    const el = e.target;
    if (el.id === "cut") {
      s.cut = Number(el.value);
      $("#cutValue").value = s.cut.toFixed(2) + " m";
    } else if (el.dataset.option) s[el.dataset.option] = el.checked;
    v.sync();
    v.dirty = true;
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || $("#dialog").open) return;
    if (document.body.classList.contains("isClean")) $("#restore").click();
    else if (pop) closePop();
    else if (s.mode === "walk") setMode(lastMode);
  });
  $("#dialog").addEventListener("click", (e) => {
    if (e.target === $("#dialog")) {
      const r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });
}
async function init() {
  cfg = source;
  if (location.protocol !== "file:") {
    const resp = await fetch("./house-config.json", { cache: "no-cache" });
    if (!resp.ok) throw Error("房屋配置缺失");
    cfg = await resp.json();
  }
  if (!cfg.levels?.length || !cfg.levels[0].rooms?.length) throw Error("请检查 house-config.json 中的楼层和房间");
  s.level = cfg.levels[0].id;
  $("#brandName").textContent = cfg.name;
  document.title = cfg.name + " · 三维户型浏览";
  $("#level").innerHTML = '<option value="all">整户</option>' + cfg.levels.map((l) => '<option value="' + esc(l.id) + '">' + esc(l.code) + " · " + esc(l.name) + "</option>").join("");
  v = new Viewer($("#view"), cfg, s, () => update());
  allocateLabels();
  v.labelFn = annotations;
  attach();
  update();
  if (!showLoading) $("#loading").hidden = true;
  if (new URLSearchParams(location.search).has("qa")) window.houseQA = { v, s, cfg, canStand, select, setMode, enter, overview, exportGLB, screenshot };
}
init().catch((e) => {
  console.error(e);
  $("#loading").hidden = false;
  $("#loading").textContent = "模型加载失败。请使用支持 WebGL 2 的浏览器，并检查配置及资源。 " + e.message;
});
