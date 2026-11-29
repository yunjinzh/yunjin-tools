const paths = {
  model: '<path d="M3 18V9l8-5 10 5v10l-8-4-6 4-4-1Zm8-14v10m-8-5 8 5 10-5m-8 6v-5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.6 2.6 0 0 1 5 .6c0 1.9-2.6 2.1-2.6 4M12 17h.01"/>',
  full: '<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.2"/>',
  orbit: '<ellipse cx="12" cy="12" rx="10" ry="4.8" transform="rotate(-28 12 12)"/><circle cx="12" cy="12" r="4"/>',
  fit: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5"/>',
  eye: '<path d="M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/>',
  house: '<path d="m2 11 10-8 10 8M5 10v10h14V10m-9 10v-6h4v6"/>',
  cube: '<path d="m3 8 9-5 9 5v10l-9 4-9-5zM3 8l9 5 9-5m-9 5v9m-5-8 4 2"/>',
  plan: '<path d="M4 3h16v18H4zM4 11h6m4 0h6m-8 0V3m2 18v-6"/>',
  walk: '<circle cx="14" cy="4" r="1.6"/><path d="m8 22 3-8 3 2 2 6m-9-11 4-4 3 1 2 4 4 1m-6-5-3 6"/>',
  mouse: '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 5v5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  bed: '<path d="M3 18V6m18 12v-7H3m0 6h18M6 11V8h4v3m2 0V8h5l3 3"/>',
  living: '<path d="M5 12V8q0-3 3-3h8q3 0 3 3v4M5 16H3v-5h3l1 3h10l1-3h3v7H3m2 0v2m14-2v2"/>',
  kitchen: '<path d="M4 7h16v14H4zM4 11h16"/><circle cx="12" cy="16" r="3"/><path d="M7 4h3m4 0h3"/>',
  bath: '<path d="M3 12h18l-2 6H6l-3-6Zm2 0V6q0-4 4-3M7 18v2m10-2v2"/>',
  plant: '<path d="M7 14h10l-2 7H9l-2-7Zm5 0V8m0 3Q5 10 5 4q7 0 7 7Zm0-3q1-6 7-6-1 6-7 7"/>',
  door: '<path d="M4 21h16M7 21V3h10v18m-8-1V6l6-1v15m-2-7h.01"/>'
};
export const icon = (name) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || paths.plan) + "</svg>";
export function fillIcons(el = document) {
  el.querySelectorAll("[data-icon]").forEach((e) => e.innerHTML = icon(e.dataset.icon));
}
