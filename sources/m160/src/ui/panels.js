import { icon } from "./icons.js";
import { wallIntervals, wallInfo } from "../architecture.js";
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const $ = (s) => document.querySelector(s);
export const nameMode = { doll: ["户型剖切", "DOLLHOUSE"], exterior: ["建筑外观", "EXTERIOR"], plan: ["楼层平面", "FLOOR PLAN"], walk: ["室内漫游", "WALKTHROUGH"] };
export const presets = { default: "默认视角", perspective: "透视视角", front: "南立面", back: "北立面", left: "西立面", right: "东立面", top: "顶部", iso: "等距轴测" };
export function mini(l, state) {
  const all = l.outline, xs = all.map((q) => q[0]), zs = all.map((q) => q[1]), minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const s = Math.min(235 / (maxZ - minZ), 51 / (maxX - minX));
  const f = ([x, z]) => [24 + (z - minZ) * s, 7 + (maxX - x) * s], pt = (p) => f(p).map((a) => a.toFixed(2)).join(",");
  const shapes = l.rooms.map((r) => '<polygon class="mapRoom" data-room="' + esc(r.id) + '" aria-label="' + esc(r.name) + '" points="' + r.polygon.map(pt).join(" ") + '" fill="' + esc(r.color) + '" fill-opacity="' + (!state.room || state.room === r.id ? 0.76 : 0.27) + '"><title>' + esc(r.name) + "</title></polygon>").join("");
  let walls = "";
  for (const w of l.walls) {
    const u = wallInfo(w);
    for (const [a, b, o] of wallIntervals(w)) {
      if (o && o.kind !== "window") continue;
      const A = f([w.a[0] + u.dx * a, w.a[1] + u.dz * a]), B = f([w.a[0] + u.dx * b, w.a[1] + u.dz * b]);
      walls += '<path d="M' + A.join(" ") + " L" + B.join(" ") + '" stroke="' + (o ? "#868e7e" : "#53634f") + '" stroke-width="' + (o ? 0.8 : 1.6) + '"/>';
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (31 + (maxZ - minZ) * s) + " " + (15 + (maxX - minX) * s) + '" role="group" aria-label="可选房间小地图"><g fill="#63735e" font-family="Arial" font-size="8"><text x="3" y="22">N</text><path d="M2 27l6-2v4z"/></g>' + shapes + '<g fill="none" pointer-events="none">' + walls + '</g><circle id="walkDot" cx="0" cy="0" r="2.7" fill="#9f5543" stroke="#fff" stroke-width="1" visibility="hidden"/></svg>';
}
export function panel(v, s) {
  const l = v.level, r = l.rooms.find((r2) => r2.id === s.room);
  $("#map").innerHTML = mini(l, s);
  $("#roomCount").textContent = l.rooms.length;
  $("#total").textContent = l.rooms.reduce((a, r2) => a + r2.area, 0).toFixed(1);
  $("#rooms").hidden = !!r;
  $("#detail").hidden = !r;
  $("#overview").hidden = !r;
  $("#roomUnit").hidden = !!r;
  $("#rooms").innerHTML = l.rooms.map((r2, i) => '<button class="roomRow" data-room="' + esc(r2.id) + '"><span class="roomIcon" style="background:' + esc(r2.color) + '32">' + icon(["bed", "living", "kitchen", "bath", "bed", "plant"][i] || "plan") + '</span><span class="roomName">' + esc(r2.name) + '<span class="roomEn" lang="en">' + esc(r2.en || "") + '</span></span><span class="roomArea">' + r2.area.toFixed(1) + "</span></button>").join("");
  if (r) {
    const [x, z, X, Z] = r.bounds;
    $("#detail").innerHTML = '<div class="detailHead"><h3>' + esc(r.name) + "</h3><span>" + r.area.toFixed(1) + ' m²</span></div><p class="detailDesc">' + esc(r.function) + '</p><div class="dataRow"><span>所属楼层</span><b>' + esc(l.name) + '</b></div><div class="dataRow"><span>主体净跨约</span><b>' + (X - x).toFixed(2) + " × " + (Z - z).toFixed(2) + ' m</b></div><div class="dataRow"><span>主要材质</span><b>' + esc(r.finish) + '</b></div><button class="primary" id="enter">' + icon("walk") + (s.mode === "walk" ? "回到房间入口" : "进入房间") + "</button>";
  }
  const mode = nameMode[s.mode];
  $("#modeTitle").textContent = r && s.mode !== "walk" ? r.name : mode[0];
  $("#modeEn").textContent = mode[1];
  $("#stageCaption").textContent = l.name + " · " + (s.mode === "plan" ? "正交俯视" : s.mode === "walk" ? r?.name || "室内漫游" : s.mode === "exterior" ? "单元外轮廓" : s.preset === "default" ? "轴测视图" : presets[s.preset] || "轴测视图");
  document.querySelectorAll("[data-mode]").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === s.mode);
    b.setAttribute("aria-pressed", b.dataset.mode === s.mode);
  });
  $("#exitWalk").hidden = s.mode !== "walk";
  $("#joystick").hidden = s.mode !== "walk" || !matchMedia("(pointer:coarse), (max-width:760px)").matches;
  document.body.classList.toggle("isWalk", s.mode === "walk");
  $("#hint").textContent = s.mode === "walk" ? "WASD 移动 · 拖动观察 · Esc 退出" : s.mode === "plan" ? "右键拖动平移 · 滚轮缩放" : "拖动旋转 · 滚轮缩放";
}
export function updateClock(s) {
  const h = s.time, hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  $("#clock").value = String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
  $("#period").textContent = (h < 5 || h >= 19 ? "夜晚" : h < 8 ? "清晨" : h < 13 ? "白天" : h < 17 ? "午后" : "黄昏") + " · 概念模拟";
}
