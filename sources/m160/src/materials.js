import * as T from "../vendor/three.module.js";
import oakUrl from "../assets/textures/oak.webp";
import boardsUrl from "../assets/textures/boards.webp";
import stoneUrl from "../assets/textures/limestone.webp";
import fabricUrl from "../assets/textures/fabric.webp";
import celadonUrl from "../assets/textures/celadon.webp";
import artA from "../assets/textures/landscape-0.webp";
import artB from "../assets/textures/landscape-1.webp";
import plaster from "../assets/textures/plaster.webp";
export const loading = new T.LoadingManager();
export function materials(p) {
  const loader = new T.TextureLoader(loading);
  const tex = (url, u = 1, v = 1) => {
    const t = loader.load(url);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(u, v);
    t.anisotropy = 4;
    return t;
  };
  const oak = tex(oakUrl), cloth = tex(fabricUrl, 2, 2);
  const mat = (col, rough = 0.78, map = null, metal = 0) => new T.MeshStandardMaterial({ color: col, map, roughness: rough, metalness: metal });
  const m = { wall: mat(p.plaster, 0.93, tex(plaster, 3, 3)), artA: mat("#fff9ef", 0.88, tex(artA)), artB: mat("#fff9ef", 0.88, tex(artB)), cap: mat(p.cap), white: mat("#f5f0e4"), oak: mat(p.wood, 0.61, oak), oakLight: mat("#fff0d8", 0.68, oak), walnut: mat("#9f8163", 0.64, oak), dark: mat("#51493e"), black: mat("#363c39", 0.44, null, 0.37), brass: mat("#b4976b", 0.4, null, 0.55), chrome: mat("#a8aba3", 0.27, null, 0.68), paper: mat("#eee7d5"), terra: mat("#ad6753"), sage: mat(p.sage, 0.9, cloth), linen: mat(p.linen, 0.95, cloth), cream: mat("#f8f0e7", 0.87, cloth), tan: mat("#b48c66", 0.92, cloth), rust: mat("#ae7260", 0.9, cloth), rug: mat("#d9c8af", 0.99, cloth), leaf1: mat("#5d704d"), leaf2: mat("#7e8a61"), leaf3: mat("#435b43"), soil: mat("#55493e"), porcelain: mat("#e9ebe3", 0.27), counter: mat("#e6ded0", 0.4, tex(stoneUrl)), tile: mat("#f7f3e9", 0.77, tex(stoneUrl)), bath: mat("#f3f3e6", 0.52, tex(celadonUrl)), boards: mat("#fff4e4", 0.68, tex(boardsUrl)), glass: new T.MeshPhysicalMaterial({ color: "#b4c9c6", transparent: true, opacity: 0.22, roughness: 0.13, metalness: 0.09, depthWrite: false, side: T.DoubleSide }), mirror: mat("#afc3bf", 0.2, null, 0.4), bulb: new T.MeshStandardMaterial({ color: "#ffebc6", emissive: "#ffcb8d", emissiveIntensity: 0.45 }), foundation: mat("#a89c8c"), inset: mat("#696154"), screen: mat("#383d38", 0.3) };
  const can = document.createElement("canvas");
  can.width = can.height = 128;
  const c = can.getContext("2d");
  const g = c.createRadialGradient(64, 64, 7, 64, 64, 64);
  g.addColorStop(0, "rgba(47,35,25,.36)");
  g.addColorStop(0.5, "rgba(47,35,25,.23)");
  g.addColorStop(1, "rgba(47,35,25,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  m.contact = new T.MeshBasicMaterial({ map: new T.CanvasTexture(can), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  for (const key of ["leaf1", "leaf2", "leaf3"]) m[key].side = T.DoubleSide;
  return m;
}
