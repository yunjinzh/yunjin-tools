import { Group } from "../vendor/three.module.js";
import { buildLevel } from "./architecture.js";
import { GLTFExporter } from "../vendor/GLTFExporter.js";
export function download(blob, name) {
  const url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2e4);
}
export async function exportGLB(v) {
  const clone = new Group(), s = v.s;
  clone.name = v.cfg.name;
  clone.userData = { units: "metres", north: "-Z", source: v.cfg.source, assumptions: v.cfg.assumptions };
  for (const [i, l] of v.cfg.levels.entries()) {
    if (!v.levels[i].group.visible) continue;
    const e = buildLevel(l, v.cfg, v.mat, true), cut = s.mode === "plan" || s.mode === "doll";
    e.setCut(cut ? s.mode === "plan" ? 1.1 : s.cut : v.cfg.defaults.height, cut);
    e.furn.furniture.visible = s.furniture;
    e.furn.cabinets.visible = s.furniture;
    e.furn.art.visible = s.furniture && !cut;
    e.furn.green.visible = s.green;
    e.roof.visible = !cut && s.roof;
    clone.add(e.group);
  }
  const out = await new GLTFExporter().parseAsync(clone, { binary: true, onlyVisible: true, maxTextureSize: 1024 });
  return new Blob([out], { type: "model/gltf-binary" });
}
async function paintDOM(ctx, root, filter) {
  const svgImage = async (el) => {
    let svg = el.cloneNode(true);
    const col = getComputedStyle(el).color;
    const bb = el.getBoundingClientRect();
    svg.setAttribute("width", bb.width);
    svg.setAttribute("height", bb.height);
    if (!svg.hasAttribute("viewBox")) svg.setAttribute("viewBox", "0 0 " + bb.width + " " + bb.height);
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("color", col);
    if (el.classList.contains("icon")) {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", col);
      svg.setAttribute("stroke-width", "1.6");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("stroke-linecap", "round");
    }
    const needle = svg.querySelector("#needle");
    if (needle) {
      const deg = document.querySelector("#needle").dataset.angle || 0;
      needle.setAttribute("transform", "rotate(" + deg + " 21 21)");
      needle.removeAttribute("style");
    }
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await img.decode();
    return img;
  };
  async function draw(el) {
    if (!filter(el)) return;
    const st = getComputedStyle(el), b = el.getBoundingClientRect();
    if (!b.width || !b.height || st.display === "none" || st.visibility === "hidden") return;
    ctx.save();
    if (st.overflow === "hidden" || st.overflowY === "auto") {
      ctx.beginPath();
      ctx.rect(b.x, b.y, b.width, b.height);
      ctx.clip();
    }
    const bg = st.backgroundColor;
    if (bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.width, b.height, parseFloat(st.borderRadius) || 0);
      ctx.fill();
    }
    if (el.tagName.toLowerCase() === "svg") {
      try {
        ctx.drawImage(await svgImage(el), b.x, b.y, b.width, b.height);
      } catch {
      }
      ctx.restore();
      return;
    }
    if (el.tagName === "INPUT" && el.type === "range") {
      ctx.fillStyle = "#c2cabc";
      ctx.fillRect(b.x, b.y + b.height / 2, b.width, 2);
      ctx.fillStyle = "#43604d";
      ctx.beginPath();
      ctx.arc(b.x + b.width * (el.value - el.min) / (el.max - el.min), b.y + b.height / 2, 5, 0, 2 * Math.PI);
      ctx.fill();
    }
    if (el.tagName === "SELECT") {
      ctx.fillStyle = st.color;
      ctx.font = st.fontSize + " " + st.fontFamily;
      ctx.fillText(el.selectedOptions[0].text, b.x + 5, b.y + b.height * 0.69);
      ctx.restore();
      return;
    }
    for (const child of el.childNodes) {
      if (child.nodeType === 1) await draw(child);
      else if (child.nodeType === 3 && child.textContent.trim()) {
        const range = document.createRange();
        range.selectNodeContents(child);
        const r = range.getBoundingClientRect();
        ctx.font = st.fontWeight + " " + st.fontSize + " " + st.fontFamily;
        ctx.fillStyle = st.color;
        ctx.textBaseline = "middle";
        ctx.fillText(child.textContent.trim(), r.x, r.y + r.height / 2);
      }
    }
    ctx.restore();
  }
  await draw(root);
}
export async function screenshot(v, s, options) {
  const { ui, labels, dims, longEdge } = options, r = v.r, view = v.host.getBoundingClientRect(), out = document.createElement("canvas"), w = ui ? innerWidth : view.width, h = ui ? innerHeight : view.height, ratio = longEdge / Math.max(w, h);
  out.width = Math.round(w * ratio);
  out.height = Math.round(h * ratio);
  const ctx = out.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.fillStyle = "#f7f7f1";
  ctx.fillRect(0, 0, w, h);
  const old = r.getPixelRatio(), ll = s.labels, dd = s.dims;
  try {
    r.setPixelRatio(ratio);
    r.setSize(view.width, view.height, false);
    r.render(v.scene, v.cam);
    ctx.drawImage(r.domElement, ui ? view.x : 0, ui ? view.y : 0, view.width, view.height);
    s.labels = labels;
    s.dims = dims;
    v.labelFn();
    ctx.save();
    if (!ui) ctx.translate(-view.x, -view.y);
    const ignore = (el) => !["view", "annotations", "toast", "loading", "popover", "joystick", "restore"].includes(el.id) && el.tagName !== "DIALOG" && el.tagName !== "CANVAS";
    if (ui) {
      await paintDOM(ctx, document.querySelector(".appHeader"), ignore);
      await paintDOM(ctx, document.querySelector(".inspector"), ignore);
      for (const el of document.querySelector(".stage").children) if (ignore(el)) await paintDOM(ctx, el, ignore);
    }
    await paintDOM(ctx, document.querySelector("#annotations"), () => true);
    ctx.restore();
    return await new Promise((yes, no) => out.toBlob((b) => b ? yes(b) : no(new Error("PNG 编码失败")), "image/png"));
  } finally {
    s.labels = ll;
    s.dims = dd;
    r.setPixelRatio(old);
    r.setSize(view.width, view.height, false);
    v.dirty = true;
    v.labelFn();
  }
}
