"use strict";
(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => Array.from(document.querySelectorAll(s)),
    V = StrataView;
  const paths = {
    map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15m6-12v15",
    full: "M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5",
    walk: "M13 6a2 2 0 100-4 2 2 0 000 4z M10 21l2-7-2-4 3-3 3 4 4 1 M5 12l3-1 2-3 M12 14l4 3 2 4",
    target:
      "M3 8V4h4m10 0h4v4M3 16v4h4m14-4v4h-4 M12 8a4 4 0 100 8 4 4 0 000-8z",
    reset: "M4 10a8 8 0 111 9m-1-9V4m0 6h6",
    drag: "M10 17l-4-4c-1-2 1-3 2-1l2 1V5a1.4 1.4 0 013 0v6-2a1.4 1.4 0 013 0v2a1.4 1.4 0 013 0v2a1.4 1.4 0 013 0v3c0 3-2 5-5 5h-2c-2 0-3-2-5-4z",
    play: "M7 4l13 8-13 8z",
    pause: "M8 5v14m8-14v14",
    close: "M5 5l14 14M19 5L5 19",
    entry: "M4 21V4l10-2v19M14 5h6v16M8 12v1",
    archive: "M3 7h18v12H3z M3 7l3-4h12l3 4 M7 12h10 M9 14h6",
    table: "M2 15l7-11 4 6 3-3 6 8-10 6z M2 15l10 3 10-3",
    gallery: "M2 5h8v14H2z M14 5h8v14h-8z M4 15l2-3 2 3m8 0 2-3 2 3",
    theatre: "M2 4h20v13H2z M7 21h10m-5-4v4",
    seminar: "M3 10h18v3H3z M5 13v7m14-7v7 M7 8V4h10v4",
    home: "M3 11l9-8 9 8 M5 10v11h14V10",
    eye: "M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z M12 9a3 3 0 100 6 3 3 0 000-6z",
  };
  const icon = (k, size = 18) =>
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    (paths[k] || paths.eye) +
    '"/></svg>';
  $$("[data-icon]").forEach((x) => (x.innerHTML = icon(x.dataset.icon)));
  const stage = $("#stage"),
    live = $("#live"),
    overlay = $("#overlay"),
    pan = new V.Panorama($("#pano"), overlay),
    hint = $("#hint span");
  const stations = [
    {
      id: "entry",
      name: "入口全景",
      short: "入口",
      info: "沿窗看岩心，向前进入教学区。",
      pos: [2.05, 1.62, 5.75],
      target: [-0.9, 1.34, -2.95],
    },
    {
      id: "archive",
      name: "岩心展柜",
      short: "岩心展柜",
      info: "点选三组岩心，旋转观察柱壁和断面。",
      pos: [-2.59, 1.56, 4.16],
      target: [-4.4, 0.98, 3.48],
    },
    {
      id: "table",
      name: "地质沙盘",
      short: "地质沙盘",
      info: "移动剖面，比较三处钻孔穿过的层位。",
      pos: [-1.53, 1.58, 0.03],
      target: [-0.25, 1.03, -1.73],
    },
    {
      id: "gallery",
      name: "学生成果墙",
      short: "成果展墙",
      info: "近看四幅教学示例，可在本机换展。",
      pos: [2.6, 1.6, -0.69],
      target: [5.03, 1.78, -2.75],
    },
    {
      id: "theatre",
      name: "应用大屏",
      short: "应用大屏",
      info: "点击屏幕，播放案例并调整演示参数。",
      pos: [0, 1.56, -3.52],
      target: [0.95, 1.97, -6.74],
    },
    {
      id: "seminar",
      name: "研讨工位",
      short: "研讨工位",
      info: "用观察记录串起标本、剖面与动态演示。",
      pos: [3.2, 1.64, -3.54],
      target: [-0.66, 1.05, 2.76],
    },
  ];
  const cores = ["浅色长柱", "灰绿短柱", "红褐碎段"];
  let coreNames = cores;
  const desc = [
    "从侧面观察长轴方向的纹理，再转到断口，比较断面颗粒和柱壁的差异。",
    "挑选相邻的短柱，比较灰绿色调、断口倾斜方向及两段能否在外形上对应。",
    "先找到仍保有圆柱轮廓的部分，再看看周边碎块的棱角和大小变化。",
  ];
  const boardZ = [-5.2, -2.72, -0.24, 2.24];
  const mCases = StrataMedia.cases;
  const targets = [
    ...cores.map((n, i) => ({
      id: "core" + i,
      n,
      p: [-4.39, 1.04, [4.73, 2.52, 0.31][i]],
      st: 1,
    })),
    { id: "terrain", n: "剖切地质沙盘", p: [-0.23, 1.18, -1.68], st: 2 },
    ...mCases.map((m, i) => ({
      id: "board" + i,
      n: m.short,
      p: [4.927, 1.94, boardZ[i]],
      st: 3,
    })),
    { id: "screen", n: "操控应用大屏", p: [0.92, 1.82, -6.68], st: 4 },
    { id: "lesson", n: "研讨任务", p: [1.95, 0.88, 0.24], st: 5 },
  ];
  const cam = { pos: stations[0].pos.slice(), yaw: 0, pitch: 0, fov: 62 };
  V.look(cam, stations[0].target);
  let station = 0,
    mode = "pano",
    scene = null,
    engine = null,
    engineP = null,
    walkType = "",
    renderLoading = false,
    req = 0,
    entered = false,
    ready = false,
    tour = false,
    tourTime = 0,
    muted = false,
    showPins = true,
    lastMove = 0,
    needs = true,
    pointStart = null,
    dragging = false,
    moved = false,
    suppressTap = false,
    lastT = 0,
    lastMedia = -1000,
    pausedDialog = false,
    isModal = "",
    modalCleanup = null,
    priorFocus = null,
    toastTime = 0;
  let sampleIndex = 0,
    caseIndex = 0,
    clock = 0.1,
    intensity = 0.66,
    playing = true,
    automatic = true;
  const duration = 24;
  const screenCan = document.createElement("canvas");
  screenCan.width = 840;
  screenCan.height = 350;
  screenCan.dataset.frame = "0";
  let overrides = { screen: screenCan },
    overlaySources = {},
    custom = {},
    workspaceDB = null,
    uploadIndex = 0,
    clockVersion = 0,
    screenDirty = true,
    matDefs = [];
  const keys = new Set(),
    pointers = new Map();
  function safeText(x) {
    return ("" + x).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  const goButtons = stations.map((s, i) => {
    let b = document.createElement("button");
    b.innerHTML = icon(s.id) + "<span>" + s.short + "</span>";
    b.onclick = () => {
      stopTour();
      go(i);
    };
    $("#stations").append(b);
    return b;
  });
  const pins = targets.map((t) => {
    let b = document.createElement("button");
    b.className = "pin";
    b.innerHTML = "<i>+</i><span>" + t.n + "</span>";
    b.hidden = true;
    b.style.display = "none";
    b.onclick = (e) => {
      e.stopPropagation();
      openObject(t.id);
    };
    $("#pins").append(b);
    return b;
  });
  function notify(msg) {
    $("#toast").textContent = msg;
    $("#toast").classList.add("on");
    toastTime = performance.now() + 3000;
  }
  function updateSurfaceDefs() {
    matDefs = [
      {
        id: "screen",
        axis: "z",
        x: 0.97,
        y: 1.97,
        z: -6.725,
        w: 6.02,
        h: 2.44,
        sw: screenCan.width,
        sh: screenCan.height,
      },
    ];
    Object.entries(custom).forEach(([i, b]) => {
      if (b.im)
        matDefs.push({
          id: "board" + i,
          axis: "x",
          x: 4.945,
          y: 1.94,
          z: boardZ[i],
          w: 1.2,
          h: 1.6,
          sw: b.im.width,
          sh: b.im.height,
        });
    });
    pan.setSurfaces(matDefs);
    needs = true;
  }
  function drawMedia() {
    StrataMedia.draw(screenCan, caseIndex, clock, intensity);
    screenCan.dataset.frame = "" + ++clockVersion;
    const pix = screenCan.getContext("2d").getImageData(0, 0, 840, 350).data;
    overlaySources.screen = {
      version: clockVersion,
      buf: new Uint32Array(pix.buffer),
    };
    if (isModal === "screen") {
      const c = $("#bigscreen");
      if (c) {
        StrataMedia.draw(c, caseIndex, clock, intensity);
        $("#seek").value = Math.round(clock * 1000);
        $("#time").textContent =
          String(Math.floor(clock * duration)).padStart(2, "0") +
          " / " +
          duration +
          " 秒";
        $("#metric").textContent =
          Number(
            StrataMedia.chartVal(caseIndex, clock, intensity),
          ).toLocaleString("zh-CN", { maximumFractionDigits: 1 }) +
          " " +
          mCases[caseIndex].unit;
      }
    }
    screenDirty = false;
  }
  function stationUI() {
    const s = stations[station];
    $("#stationName").textContent = mode === "walk" ? "自由行走" : s.name;
    $("#stationInfo").textContent =
      mode === "walk" ? "拖动环视，用方向键或 WASD 移动。" : s.info;
    $("#modeLabel").textContent = mode === "walk" ? "三维漫游" : "全景观察";
    $("#count").innerHTML =
      String(station + 1).padStart(2, "0") + " <em>/ 06</em>";
    goButtons.forEach((b, i) => {
      b.classList.toggle("current", station === i && mode === "pano");
      b.setAttribute(
        "aria-current",
        station === i && mode === "pano" ? "location" : "false",
      );
    });
    $("#modeBtn").innerHTML =
      icon(mode === "walk" ? "eye" : "walk") +
      "<span>" +
      (mode === "walk" ? "全景观察" : "自由行走") +
      "</span>";
    $("#modeBtn").setAttribute(
      "aria-label",
      mode === "walk" ? "返回全景观察" : "自由行走",
    );
    $("#modeBtn").title =
      mode === "walk" ? "返回就近全景观察点" : "在教室内连续行走";
    stage.classList.toggle("walk", mode === "walk");
    hint.textContent =
      mode === "walk"
        ? "拖动环视 · WASD / 方向键行走"
        : "拖动环顾 · 滚轮缩放 · 点击展品";
  }
  async function go(i, preserveTour = false) {
    i = (i + stations.length) % stations.length;
    let ticket = ++req,
      oldMode = mode;
    station = i;
    mode = "pano";
    const s = stations[i];
    cam.pos = s.pos.slice();
    V.look(cam, s.target);
    cam.fov = innerWidth < 630 ? 72 : 62;
    stationUI();
    ready = false;
    needs = true;
    $("#hero").style.backgroundImage = 'url("' + V.res("views/hero.jpg") + '")';
    if (!entered) {
      $("#hero").style.opacity = "1";
    } else $("#hero").style.opacity = "0";
    pins.forEach((b) => (b.style.display = "none"));
    try {
      if ((await pan.load(s.id)) && ticket === req) {
        live.style.display = "none";
        $("#pano").style.display = "block";
        overlay.style.display = "block";
        pan.draw(cam, false);
        pan.paintOver(overlaySources);
        $("#hero").style.opacity = "0";
        entered = true;
        ready = true;
        needs = true;
        if (preserveTour) tourTime = 0;
      }
    } catch (e) {
      if (ticket === req) {
        notify("该全景未载入，已切换到连续三维漫游。");
        await enterWalk(true);
      }
    }
  }
  async function loadScene() {
    if (!scene) {
      scene =
        (window.FILE_SCENE_GET ? window.FILE_SCENE_GET() : null) ||
        (await (await fetch(V.res("scene.json"))).json());
    }
    return scene;
  }
  async function setupEngine() {
    if (!engineP)
      engineP = (async () => {
        let data = await loadScene();
        try {
          let probe = document.createElement("canvas");
          const gl = probe.getContext("webgl2") || probe.getContext("webgl");
          if (!gl) throw Error("no webgl");
          gl.getExtension("WEBGL_lose_context")?.loseContext();
          let e = await StrataGL.create(live, data, V.image);
          walkType = "WebGL";
          return e;
        } catch (e) {
          let can = $("#live");
          if (can.getContext("2d") === null) {
            let newCan = document.createElement("canvas");
            newCan.id = "live";
            can.replaceWith(newCan);
            newCan.style.display = "block";
            can = newCan;
          }
          let out = await StrataSoftware.create(can, data, V.image);
          walkType = "兼容三维";
          return out;
        }
      })();
    return engineP;
  }
  async function enterWalk(skip) {
    if (renderLoading) return;
    stopTour();
    let ticket = ++req;
    renderLoading = true;
    $("#modeBtn").disabled = true;
    notify("正在载入连续行走场景…");
    try {
      engine = await setupEngine();
      if (ticket !== req) return;
      mode = "walk";
      ready = true;
      cam.pitch = V.clamp(cam.pitch, -1.22, 1.22);
      $("#live").style.display = "block";
      $("#pano").style.display = "none";
      overlay.style.display = "none";
      $("#hero").style.opacity = "0";
      stationUI();
      needs = true;
      notify("可用 WASD 或方向键行走，拖动调整朝向。");
      stage.focus({ preventScroll: true });
    } catch (e) {
      engineP = null;
      console.error(e);
      notify("三维行走暂时无法载入，可使用六个全景观察点。");
      if (skip) ready = false;
    } finally {
      renderLoading = false;
      $("#modeBtn").disabled = false;
    }
  }
  function nearest() {
    return stations
      .map((s, i) => [
        i,
        Math.hypot(s.pos[0] - cam.pos[0], s.pos[2] - cam.pos[2]),
      ])
      .sort((a, b) => a[1] - b[1])[0][0];
  }
  function stopTour() {
    tour = false;
    tourTime = 0;
    $("#tour").innerHTML = icon("play") + "<span>自动导览</span>";
  }
  function startTour() {
    if (tour) {
      stopTour();
      return;
    }
    tour = true;
    tourTime = 0;
    $("#tour").innerHTML = icon("pause") + "<span>停止导览</span>";
    go(mode === "walk" ? nearest() : station, true);
  }
  const boxes = [
    [-4.41, 2.52, 1.1, 6.78],
    [-0.25, -1.7, 3.15, 1.74],
    [1.95, 0.42, 1.86, 1.4],
    [-0.5, 2.48, 1.86, 1.4],
    [1.94, 3.51, 1.86, 1.4],
    [-2.05, 5.69, 1.84, 1.2],
    [0.94, -6.7, 7.6, 0.7],
    [4.57, 5.83, 0.55, 0.55],
  ];
  function canWalk(x, z) {
    return (
      Math.abs(x) < 4.94 &&
      Math.abs(z) < 6.95 &&
      !boxes.some(
        ([a, b, w, d]) =>
          Math.abs(x - a) < w * 0.5 + 0.15 && Math.abs(z - b) < d * 0.5 + 0.15,
      )
    );
  }
  function advance(dt) {
    let ax =
        (keys.has("d") || keys.has("arrowright") ? 1 : 0) -
        (keys.has("a") || keys.has("arrowleft") ? 1 : 0),
      az =
        (keys.has("w") || keys.has("arrowup") ? 1 : 0) -
        (keys.has("s") || keys.has("arrowdown") ? 1 : 0);
    if (!ax && !az) return;
    let k = (dt * (keys.has("shift") ? 2.9 : 1.65)) / Math.hypot(ax, az);
    let dx = (Math.cos(cam.yaw) * ax + Math.sin(cam.yaw) * az) * k,
      dz = (Math.sin(cam.yaw) * ax - Math.cos(cam.yaw) * az) * k;
    if (canWalk(cam.pos[0] + dx, cam.pos[2])) cam.pos[0] += dx;
    if (canWalk(cam.pos[0], cam.pos[2] + dz)) cam.pos[2] += dz;
    needs = true;
    lastMove = performance.now();
  }
  function renderPins() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    let rects = [];
    let priority = targets
      .map((t, i) => ({ t, i, proj: V.project(cam, t.p, W, H) }))
      .sort((a, b) => {
        let score = (o) => (o.t.st === station ? 0 : 5) + o.proj.dist * 0.11;
        return score(a) - score(b);
      });
    for (const { t, i, proj: p } of priority) {
      let b = pins[i];
      b.style.display = "none";
      if (
        !ready ||
        !showPins ||
        isModal ||
        p.z <= 0 ||
        p.x < 12 ||
        p.x > W - 48 ||
        p.y < 56 ||
        p.y > H - 37
      )
        continue;
      if (mode === "pano" && !pan.visible(t.p, cam, 0.45)) continue;
      if (mode === "walk" && t.st === 3 && cam.pos[0] > 4.96) continue;
      if (t.st === 3 && station !== 3 && t.id !== "board1" && mode === "pano")
        continue;
      if (t.st === 1 && station !== 1 && t.id !== "core1" && mode === "pano")
        continue;
      if (
        station === 0 &&
        mode === "pano" &&
        (t.id === "lesson" || (p.dist > 9 && t.id !== "screen"))
      )
        continue;
      let width = innerWidth < 660 ? 32 : 105;
      let rect = [
        p.x - 9,
        p.y - 12,
        Math.min(p.x - 9 + width, W - 4),
        p.y + 14,
      ];
      if (
        rects.length >= (station === 3 ? 5 : 4) ||
        rects.some(
          (a) =>
            a[0] < rect[2] + 7 &&
            a[2] + 7 > rect[0] &&
            a[1] < rect[3] + 7 &&
            a[3] + 7 > rect[1],
        )
      )
        continue;
      if (p.x < Math.min(250, W * 0.45) && p.y < 105) continue;
      rects.push(rect);
      b.style.left = Math.min(p.x - 11, W - 72) + "px";
      b.style.top = p.y - 11 + "px";
      b.style.display = "flex";
      b.querySelector("span").textContent = t.id.startsWith("board")
        ? custom[t.id.slice(5)]?.title || t.n
        : t.n;
    }
  }
  function setActivity() {
    lastMove = performance.now();
    needs = true;
  }
  function tap(x, y) {
    if (!ready) return;
    let w = stage.clientWidth,
      h = stage.clientHeight;
    let id = mode === "walk" && engine?.pick?.(x / w, y / h);
    if (id && targets.some((a) => a.id === id)) {
      openObject(id);
      return;
    }
    const d = V.dir(cam),
      f = h / (2 * Math.tan((cam.fov * Math.PI) / 360)),
      sx = (x - w / 2) / f,
      sy = (h / 2 - y) / f,
      ray = d.fwd.map((a, i) => a + d.right[i] * sx + d.up[i] * sy);
    let hits = [];
    function hit(t, p) {
      if (t > 0 && (mode === "walk" || pan.visible(p, cam, 0.32)))
        hits.push({ t, id: active });
    }
    let active = "";
    function plane(axis, val, check) {
      let t = (val - cam.pos[axis]) / ray[axis],
        p = ray.map((u, i) => u * t + cam.pos[i]);
      if (t > 0 && check(p)) hit(t, p);
    }
    active = "screen";
    plane(
      2,
      -6.725,
      (p) => Math.abs(p[0] - 0.97) < 3.01 && Math.abs(p[1] - 1.97) < 1.22,
    );
    boardZ.forEach((z, i) => {
      active = "board" + i;
      plane(
        0,
        4.945,
        (p) => Math.abs(p[2] - z) < 0.6 && Math.abs(p[1] - 1.94) < 0.8,
      );
    });
    [4.73, 2.52, 0.31].forEach((z, i) => {
      active = "core" + i;
      plane(
        1,
        1.04,
        (p) => Math.abs(p[0] + 4.41) < 0.54 && Math.abs(p[2] - z) < 1.08,
      );
      plane(
        0,
        -3.89,
        (p) => p[1] > 0.3 && p[1] < 1.25 && Math.abs(p[2] - z) < 1.08,
      );
    });
    active = "terrain";
    plane(
      1,
      1.1,
      (p) => Math.abs(p[0] + 0.25) < 1.53 && Math.abs(p[2] + 1.7) < 0.85,
    );
    active = "lesson";
    for (const [a, b] of [
      [1.95, 0.21],
      [-0.5, 2.27],
      [1.94, 3.3],
      [-2.05, 5.84],
    ])
      plane(
        1,
        0.82,
        (p) => Math.abs(p[0] - a) < 0.93 && Math.abs(p[2] - b) < 0.4,
      );
    hits.sort((a, b) => a.t - b.t);
    if (hits[0]) openObject(hits[0].id);
  }
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || isModal) return;
    stage.focus({ preventScroll: true });
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.size === 1) {
      stopTour();
      pointStart = [e.clientX, e.clientY];
      dragging = true;
      moved = false;
      suppressTap = false;
      stage.classList.add("drag");
    } else {
      suppressTap = true;
      moved = true;
    }
  });
  stage.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    let old = pointers.get(e.pointerId),
      other = [...pointers].find(([id]) => id !== e.pointerId)?.[1];
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (other) {
      let a = Math.hypot(old[0] - other[0], old[1] - other[1]),
        b = Math.hypot(e.clientX - other[0], e.clientY - other[1]);
      if (a > 1 && b > 1) cam.fov = V.clamp((cam.fov * a) / b, 35, 94);
      setActivity();
      return;
    }
    const dx = e.clientX - old[0],
      dy = e.clientY - old[1];
    if (
      pointStart &&
      Math.hypot(e.clientX - pointStart[0], e.clientY - pointStart[1]) > 3
    )
      moved = true;
    if (moved) {
      let s = (cam.fov * Math.PI) / 180 / stage.clientHeight;
      cam.yaw -= dx * s;
      cam.pitch = V.clamp(cam.pitch + dy * s, -1.44, 1.44);
      setActivity();
    }
  });
  function pointerEnd(e, cancel = false) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (!pointers.size) {
      dragging = false;
      stage.classList.remove("drag");
      setActivity();
      if (!cancel && !moved && !suppressTap) {
        let r = stage.getBoundingClientRect();
        tap(e.clientX - r.left, e.clientY - r.top);
      }
    }
  }
  stage.addEventListener("pointerup", (e) => pointerEnd(e));
  stage.addEventListener("pointercancel", (e) => pointerEnd(e, true));
  stage.addEventListener(
    "wheel",
    (e) => {
      if (e.target.closest("button")) return;
      e.preventDefault();
      stopTour();
      cam.fov = V.clamp(cam.fov + Math.sign(e.deltaY) * 3, 35, 94);
      setActivity();
    },
    { passive: false },
  );
  $$("[data-move]").forEach((b) => {
    b.onpointerdown = (e) => {
      e.stopPropagation();
      b.setPointerCapture(e.pointerId);
      keys.add(b.dataset.move);
    };
    b.onpointerup = b.onpointercancel = () => keys.delete(b.dataset.move);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isModal) closeDialog();
      else stopTour();
      return;
    }
    if (isModal) {
      if (e.key === "Tab") {
        let ls = [
          ...$("#dialog").querySelectorAll(
            'button:not([disabled]),input:not([hidden]),select,[tabindex="0"]',
          ),
        ].filter((x) => x.offsetParent !== null);
        if (!ls.length) return;
        let a = ls[0],
          b = ls.at(-1);
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          b.focus();
        } else if (!e.shiftKey && document.activeElement === b) {
          e.preventDefault();
          a.focus();
        }
      }
      return;
    }
    let k = e.key.toLowerCase();
    if (
      [
        "w",
        "a",
        "s",
        "d",
        "arrowup",
        "arrowdown",
        "arrowright",
        "arrowleft",
        "shift",
      ].includes(k)
    ) {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      e.preventDefault();
      if (k !== "shift" && mode === "pano" && !renderLoading) enterWalk();
      keys.add(k);
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", () => {
    pan.key = "";
    setActivity();
  });
  function shell(id, kicker, title, html) {
    const openBefore = !!isModal;
    if (!openBefore) priorFocus = document.activeElement;
    if (modalCleanup) {
      modalCleanup();
      modalCleanup = null;
    }
    isModal = id;
    stopTour();
    keys.clear();
    $("#dkicker").textContent = kicker;
    $("#dtitle").textContent = title;
    $("#content").innerHTML = html;
    $("#backdrop").hidden = false;
    $("#content").scrollTop = 0;
    $("#close").focus({ preventScroll: true });
    renderPins();
  }
  function closeDialog() {
    if (!isModal) return;
    if (modalCleanup) modalCleanup();
    modalCleanup = null;
    $("#content").innerHTML = "";
    $("#backdrop").hidden = true;
    isModal = "";
    screenDirty = true;
    needs = true;
    let focus = priorFocus;
    priorFocus = null;
    if (focus?.isConnected && focus.offsetParent)
      focus.focus({ preventScroll: true });
    else stage.focus({ preventScroll: true });
  }
  $("#close").onclick = closeDialog;
  $("#backdrop").onclick = (e) => {
    if (e.target === $("#backdrop")) closeDialog();
  };
  function openCore(i) {
    sampleIndex = i;
    let tabs = cores
      .map(
        (n, j) =>
          '<button class="pill ' +
          (i === j ? "on" : "") +
          '" data-core="' +
          j +
          '">' +
          n +
          "</button>",
      )
      .join("");
    shell(
      "core",
      "岩心陈列  /  形态观察",
      cores[i],
      '<div class="tabrow">' +
        tabs +
        '</div><div class="split"><div id="specbox" style="height:clamp(290px,44vh,470px)"></div><div class="sidecol"><h3>观察这件标本</h3><p>' +
        desc[i] +
        '</p><div class="hintbox">拖动标本可从各个方向近看。轻点柱壁或断面，比较两处的表面特征。</div><div class="actions"><button class="btn" id="rawpic">对照现场照片</button><button class="btn" id="tonear">前往展柜</button></div><p class="fine" style="margin-top:12px">展品按照片中的颜色与完整程度分组。岩性、孔号和取样深度有待实物编录确认。</p></div></div>',
    );
    const study = StrataSpecimen.mount($("#specbox"), i);
    modalCleanup = () => study.dispose();
    $$("[data-core]").forEach(
      (b) => (b.onclick = () => openCore(+b.dataset.core)),
    );
    $("#rawpic").onclick = () => reference("photo");
    $("#tonear").onclick = () => {
      closeDialog();
      go(1);
    };
  }
  function openTerrain() {
    shell(
      "terrain",
      "地质教学岛  /  交互剖面",
      "河谷地层与钻孔",
      '<div id="terrainbox" class="studybox"></div><div class="actions" style="margin-top:12px"><button class="btn" id="toScreen">在大屏观察地层剖面</button><button class="btn" id="totable">前往沙盘</button></div>',
    );
    const study = StrataTerrain.mount($("#terrainbox"));
    modalCleanup = () => study.dispose();
    $("#toScreen").onclick = () => {
      setCase(0);
      screenDialog();
    };
    $("#totable").onclick = () => {
      closeDialog();
      go(2);
    };
  }
  function setCase(i) {
    caseIndex = i;
    clock = 0;
    screenDirty = true;
  }
  function screenDialog() {
    const m = mCases[caseIndex];
    let tabs = mCases
      .map(
        (a, i) =>
          '<button class="pill ' +
          (caseIndex === i ? "on" : "") +
          '" data-case="' +
          i +
          '">' +
          a.short +
          "</button>",
      )
      .join("");
    shell(
      "screen",
      "教学投影  /  模拟数据",
      "应用场景大屏",
      '<div class="tabrow">' +
        tabs +
        '</div><canvas id="bigscreen" class="mainscreen" width="1200" height="500" aria-label="' +
        m.title +
        '教学演示"></canvas><div class="pcontrol"><button id="playmode" class="solid"></button><label>时间进度 <input type="range" id="seek" min="0" max="1000" value="' +
        Math.round(clock * 1000) +
        '"></label><small id="time"></small><label><input id="autoCases" type="checkbox" ' +
        (automatic ? "checked" : "") +
        '>案例轮播</label></div><div class="pcontrol"><label>' +
        m.parameter +
        ' <input id="strength" type="range" min="0" max="100" value="' +
        Math.round(intensity * 100) +
        '"></label><strong id="intValue">' +
        Math.round(intensity * 100) +
        '%</strong><span class="muted">' +
        m.metric +
        ' <b id="metric"></b></span></div><div class="hintbox">' +
        m.question +
        '</div><div class="actions"><button class="btn" id="wall">回到室内看大屏</button></div>',
    );
    const playLabel = () =>
      ($("#playmode").textContent = playing ? "暂停播放" : "继续播放");
    playLabel();
    $$("[data-case]").forEach(
      (b) =>
        (b.onclick = () => {
          setCase(+b.dataset.case);
          screenDialog();
        }),
    );
    $("#playmode").onclick = () => {
      playing = !playing;
      playLabel();
      screenDirty = true;
    };
    $("#seek").oninput = (e) => {
      clock = +e.target.value / 1000;
      playing = false;
      playLabel();
      drawMedia();
    };
    $("#autoCases").onchange = (e) => (automatic = e.target.checked);
    $("#strength").oninput = (e) => {
      intensity = +e.target.value / 100;
      $("#intValue").textContent = e.target.value + "%";
      drawMedia();
    };
    $("#wall").onclick = () => {
      closeDialog();
      go(4);
    };
    drawMedia();
  }
  function connectDB() {
    return new Promise((ok, fail) => {
      if (!window.indexedDB) return fail(Error("no local DB"));
      const r = indexedDB.open("strata-classroom-exhibits", 1);
      r.onupgradeneeded = () =>
        r.result.createObjectStore("boards", { keyPath: "id" });
      r.onsuccess = () => ok(r.result);
      r.onerror = () => fail(r.error);
    });
  }
  async function readLocalBoards() {
    try {
      workspaceDB = await connectDB();
      let data = await new Promise((ok, fail) => {
        let r = workspaceDB
          .transaction("boards")
          .objectStore("boards")
          .getAll();
        r.onsuccess = () => ok(r.result);
        r.onerror = () => fail(r.error);
      });
      for (let record of data) await applyBoard(record);
    } catch {}
  }
  function dbWrite(i, record) {
    return new Promise((ok, fail) => {
      if (!workspaceDB) return fail(Error("storage unavailable"));
      let tx = workspaceDB.transaction("boards", "readwrite"),
        s = tx.objectStore("boards");
      if (record) s.put(record);
      else s.delete(i);
      tx.oncomplete = ok;
      tx.onerror = () => fail(tx.error);
      tx.onabort = () => fail(tx.error);
    });
  }
  function imageFrom(src) {
    return new Promise((ok, fail) => {
      let im = new Image();
      im.onload = () => ok(im);
      im.onerror = fail;
      im.src = src;
    });
  }
  async function applyBoard(b) {
    let im = await imageFrom(b.image);
    let pix = V.pixels(im);
    custom[b.id] = { ...b, im };
    overrides["board" + b.id] = im;
    overlaySources["board" + b.id] = { buf: pix.buf, version: Date.now() };
    updateSurfaceDefs();
  }
  async function revertBoard(i) {
    let original = await V.image("media/board" + i + ".jpg");
    try {
      await dbWrite(i, null);
    } catch {}
    delete custom[i];
    delete overlaySources["board" + i];
    overrides["board" + i] = original;
    updateSurfaceDefs();
    boardDialog(i);
    notify("已恢复教学示例。");
  }
  function boardDialog(i) {
    const m = mCases[i],
      b = custom[i],
      title = b?.title || m.title;
    let tabs = mCases
      .map(
        (m, j) =>
          '<button data-board="' +
          j +
          '" class="pill ' +
          (i === j ? "on" : "") +
          '">' +
          safeText(custom[j]?.title || m.short) +
          "</button>",
      )
      .join("");
    const prompts = [
      "结合地表孔位、分层色带与地下剖面，描述一次从实物取样到数字表达的过程。",
      "辨认建筑、用能节点和配电支路。调整用能强度，比较建筑负荷曲线。",
      "先看流域地形和主河道，再用大屏比较降雨峰值和流量峰值出现的时刻。",
      "沿轴线区分动力输入、提升和给进机构，观察演示转速改变时各部分的运动。",
    ];
    shell(
      "board",
      "成果展墙  /  " + (b ? "本机作品" : "教学示例"),
      title,
      '<div class="tabrow">' +
        tabs +
        '</div><div class="split"><img id="poster" class="artboard" alt="' +
        safeText(title) +
        '展板"><div class="sidecol"><h3>' +
        (b ? "作品展签" : "作品观察") +
        "</h3><p>" +
        safeText(b?.note || prompts[i]) +
        '</p><div class="actions"><button class="solid" id="related">播放对应案例</button><button class="btn" id="onsite">前往成果墙</button></div><details style="margin-top:22px"><summary>教师换展</summary><p class="fine" style="margin-top:7px">上传 JPG、PNG 或 WebP，建议竖版。更换结果保存在当前浏览器，并同步展示在三维墙面。</p><label>作品名称 <input id="arttitle" class="field" maxlength="35" value="' +
        safeText(title) +
        '"></label><label style="display:block;margin:7px 0">展签说明 <input id="artnote" class="field" maxlength="180" value="' +
        safeText(b?.note || "") +
        '"></label><div class="actions"><button class="btn" id="replaceImg">选择作品图片</button>' +
        (b ? '<button class="btn" id="revertImg">恢复示例</button>' : "") +
        '</div><div class="fine" id="uploadMsg" role="status"></div><div class="classbundle"><strong>班级展墙文件</strong><p class="fine">把已换展的作品带到其他教室。导入后对应编号的展位会采用文件中的图片和展签。</p><div class="actions"><button class="btn" id="exportClass">导出作品包</button><button class="btn" id="importClass">导入作品包</button></div></div></details></div></div>',
    );
    $("#poster").src = b?.image || V.res("media/board" + i + ".jpg");
    $$("[data-board]").forEach(
      (o) => (o.onclick = () => boardDialog(+o.dataset.board)),
    );
    $("#related").onclick = () => {
      setCase(i);
      screenDialog();
    };
    $("#onsite").onclick = () => {
      closeDialog();
      go(3);
    };
    $("#replaceImg").onclick = () => {
      uploadIndex = i;
      $("#boardfile").click();
    };
    if ($("#revertImg")) $("#revertImg").onclick = () => revertBoard(i);
    $("#exportClass").onclick = exportClass;
    $("#importClass").onclick = () => $("#classfile").click();
  }
  function exportClass() {
    let items = Object.values(custom).map(({ id, title, note, image }) => ({
      id,
      title,
      note,
      image,
    }));
    if (!items.length) {
      $("#uploadMsg").textContent =
        "先为一个展位选择作品图片，即可导出班级作品包。";
      return;
    }
    let url = URL.createObjectURL(
        new Blob([JSON.stringify({ format: "strata-class-v1", items })], {
          type: "application/json",
        }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "岩序_班级展墙.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    $("#uploadMsg").textContent = "已导出 " + items.length + " 幅作品及展签。";
  }
  $("#classfile").onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f || isModal !== "board") return;
    let msg = $("#uploadMsg");
    try {
      if (f.size > 18e6) throw Error();
      let obj = JSON.parse(await f.text());
      if (
        obj.format !== "strata-class-v1" ||
        !Array.isArray(obj.items) ||
        !obj.items.length ||
        obj.items.length > 4
      )
        throw Error();
      let list = [],
        seen = new Set();
      for (const b of obj.items) {
        if (
          !Number.isInteger(b.id) ||
          b.id < 0 ||
          b.id > 3 ||
          seen.has(b.id) ||
          typeof b.title !== "string" ||
          typeof b.note !== "string" ||
          typeof b.image !== "string" ||
          !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.image)
        )
          throw Error();
        seen.add(b.id);
        const im = await imageFrom(b.image);
        if (im.width !== 870 || im.height !== 1160) throw Error();
        list.push({
          id: b.id,
          title: b.title.slice(0, 35),
          note: b.note.slice(0, 180),
          image: b.image,
        });
      }
      let saved = true;
      try {
        await new Promise((ok, fail) => {
          if (!workspaceDB) return fail();
          let tx = workspaceDB.transaction("boards", "readwrite"),
            store = tx.objectStore("boards");
          list.forEach((b) => store.put(b));
          tx.oncomplete = ok;
          tx.onerror = tx.onabort = fail;
        });
      } catch {
        saved = false;
      }
      for (const b of list) await applyBoard(b);
      boardDialog(list[0].id);
      $("#content").insertAdjacentHTML(
        "afterbegin",
        '<p class="hintbox">已导入 ' +
          list.length +
          " 幅作品" +
          (saved ? "并保存到当前浏览器。" : "，仅保留在本次展示中。") +
          "</p>",
      );
    } catch {
      if (msg.isConnected)
        msg.textContent = "未能读取此作品包，请选择由本教室导出的 JSON 文件。";
    }
  };
  $("#boardfile").onchange = async (e) => {
    let file = e.target.files[0];
    e.target.value = "";
    if (!file || isModal !== "board") return;
    let i = uploadIndex,
      title = (
        $("#arttitle").value.trim() || file.name.replace(/\.[^.]+$/, "")
      ).slice(0, 35),
      note = $("#artnote").value.trim();
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 18e6
    ) {
      $("#uploadMsg").textContent =
        "请选择 18 MB 以内的 JPG、PNG 或 WebP 图片。";
      return;
    }
    let url = URL.createObjectURL(file);
    try {
      let im = await imageFrom(url);
      let c = document.createElement("canvas");
      c.width = 870;
      c.height = 1160;
      let ctx = c.getContext("2d");
      ctx.fillStyle = "#e6e2d4";
      ctx.fillRect(0, 0, 870, 1160);
      let r = Math.min(870 / im.width, 1160 / im.height);
      ctx.drawImage(
        im,
        (870 - im.width * r) / 2,
        (1160 - im.height * r) / 2,
        im.width * r,
        im.height * r,
      );
      let b = {
        id: i,
        title,
        note: note || "本机上传的教学作品。",
        image: c.toDataURL("image/jpeg", 0.9),
      };
      let saved = true;
      try {
        await dbWrite(i, b);
      } catch {
        saved = false;
      }
      await applyBoard(b);
      boardDialog(i);
      $("#content").insertAdjacentHTML(
        "afterbegin",
        '<p class="hintbox">' +
          (saved
            ? "已替换并保存到当前浏览器。"
            : "本次展示已替换。当前浏览器未允许持久保存。") +
          "</p>",
      );
    } catch {
      if ($("#uploadMsg"))
        $("#uploadMsg").textContent = "该图片暂时无法读取，请更换文件。";
    } finally {
      URL.revokeObjectURL(url);
    }
  };
  function reference(kind = "video") {
    const v = kind === "video";
    shell(
      "reference",
      "空间档案  /  原始拍摄",
      "现场对照",
      '<div class="tabrow"><button id="refv" class="pill ' +
        (v ? "on" : "") +
        '">教室环拍</button><button id="refp" class="pill ' +
        (!v ? "on" : "") +
        '">岩心原照</button></div><div class="split"><div>' +
        (v
          ? '<video id="sourceVideo" class="reference-media" controls playsinline preload="metadata"></video>'
          : '<img id="sourcePhoto" class="reference-media" alt="现场木柜旁的岩心分槽托盘">') +
        '</div><div class="sidecol"><h3>' +
        (v ? "从原教室到教学展厅" : "从地面托盘到观察展柜") +
        "</h3><p>" +
        (v
          ? "环拍中可辨认连续黑框窗、浅色方格吊顶、木质展柜、金属桌架与前墙屏幕。改造沿用窗边采光，把前墙作为集体演示区，右墙留给学生展板。"
          : "原照中既有完整的浅色柱段，也有灰绿色短段与红褐碎块。三维展柜提取了照片中的颜色和颗粒纹理，给每组标本保留了近观空间。") +
        '</p><div class="hintbox">' +
        (v
          ? "房间尺度与入口轴线按画面比例推定。教学岛、座椅布置和展墙属于本次改造设计。"
          : "材料未提供岩性鉴定、孔号或取样深度。这里按可见形态安排观察任务。") +
        '</div><button class="btn" id="refgo">' +
        (v ? "查看改造布局" : "观察三维岩心") +
        "</button></div></div>",
    );
    if (v) {
      $("#sourceVideo").src = V.res("arch/room.mp4");
      $("#sourceVideo").poster = V.res("arch/roomstill.jpg");
    } else $("#sourcePhoto").src = V.res("arch/reference.webp");
    $("#refv").onclick = () => reference("video");
    $("#refp").onclick = () => reference("photo");
    $("#refgo").onclick = () => (v ? mapDialog() : openCore(sampleIndex));
  }
  function catalog() {
    let list = [
      ...cores.map((n, i) => ["core" + i, n, "岩心标本 · 交互近观"]),
      ["terrain", "河谷地层与钻孔", "地质沙盘 · 三维剖切"],
      ...mCases.map((m, i) => [
        "board" + i,
        custom[i]?.title || m.title,
        custom[i] ? "本机学生作品" : "成果墙 · 教学示例",
      ]),
      ["screen", "应用场景大屏", "四个可调参数的动态案例"],
      ["lesson", "小组观察记录", "研讨与课堂任务"],
    ];
    shell(
      "catalog",
      "空间索引",
      "展品目录",
      '<div class="cardgrid">' +
        list
          .map(
            ([id, n, d]) =>
              '<button class="listcard" data-item="' +
              id +
              '"><strong>' +
              safeText(n) +
              "</strong><span>" +
              d +
              "</span></button>",
          )
          .join("") +
        "</div>",
    );
    $$("[data-item]").forEach(
      (b) => (b.onclick = () => openObject(b.dataset.item)),
    );
  }
  let lessonStep = 0;
  const questions = [
    [
      "从三组岩心中，哪一组最适合比较碎块的棱角？",
      ["浅色长柱", "灰绿短柱", "红褐碎段"],
      2,
      "红褐组同时保留局部柱形与多个碎散棱角，适合比较破碎程度。",
    ],
    [
      "想比较 B 孔与 C 孔穿过的各层厚度，应查看哪一项？",
      ["展柜照明", "钻孔层柱", "校园负荷曲线"],
      1,
      "选择不同钻孔，层柱会给出该位置各层的相对厚度。",
    ],
    [
      "在流域演示中，哪个现象能体现河道汇流的时间差？",
      [
        "流量峰值晚于降雨峰值",
        "两条曲线数值总是相同",
        "所有坡面的降雨同时抵达出口",
      ],
      0,
      "坡面来水需要经过汇集与传输，模拟流量峰出现在降雨峰之后。",
    ],
  ];
  let answered = [null, null, null];
  function lesson() {
    let q = questions[lessonStep],
      val = answered[lessonStep];
    shell(
      "lesson",
      "研讨工位  /  随堂观察",
      "小组观察记录",
      '<div class="tabrow">' +
        questions
          .map(
            (_, i) =>
              '<button class="pill ' +
              (i === lessonStep ? "on" : "") +
              '" data-q="' +
              i +
              '">任务 ' +
              (i + 1) +
              "</button>",
          )
          .join("") +
        "</div><h3>" +
        q[0] +
        '</h3><div class="actions">' +
        q[1]
          .map(
            (s, i) =>
              '<button class="pill ' +
              (val === i ? "on" : "") +
              '" data-ans="' +
              i +
              '">' +
              s +
              "</button>",
          )
          .join("") +
        "</div>" +
        (val === null
          ? '<div class="hintbox">先到对应展项观察，再回来记录判断。</div>'
          : '<div class="hintbox">' +
            (val === q[2]
              ? "判断正确。" + q[3]
              : "再观察一次，留意这两项是否存在对应关系。") +
            "</div>") +
        '<div class="actions"><button class="btn" id="observe">去观察</button><button class="btn" id="nq">下一项</button><small>已完成 ' +
        answered.filter((v, i) => v === questions[i][2]).length +
        " / 3</small></div>",
    );
    $$("[data-q]").forEach(
      (b) =>
        (b.onclick = () => {
          lessonStep = +b.dataset.q;
          lesson();
        }),
    );
    $$("[data-ans]").forEach(
      (b) =>
        (b.onclick = () => {
          answered[lessonStep] = +b.dataset.ans;
          lesson();
        }),
    );
    $("#nq").onclick = () => {
      lessonStep = (lessonStep + 1) % 3;
      lesson();
    };
    $("#observe").onclick = () => {
      if (lessonStep === 0) openCore(0);
      else if (lessonStep === 1) openTerrain();
      else {
        setCase(2);
        screenDialog();
      }
    };
  }
  function mapDialog(tab = "plan") {
    function px(x) {
      return 64 + (x + 5.2) * 39;
    }
    function py(z) {
      return 24 + (z + 7.2) * 23.5;
    }
    const rec = (x, z, w, d, col) =>
      '<rect x="' +
      px(x - w / 2) +
      '" y="' +
      py(z - d / 2) +
      '" width="' +
      w * 39 +
      '" height="' +
      d * 23.5 +
      '" rx="2" fill="' +
      col +
      '"/>';
    let layout =
      '<svg viewBox="0 0 540 395" role="img" aria-label="六个可跳转观察点的教学空间平面图"><rect x="64" y="24" width="405" height="338" fill="#f4f1e7" stroke="#657467" stroke-width="3"/><path d="M66 25v335M66 360h215m51 0h136" fill="none" stroke="#89b7b4" stroke-width="5"/>' +
      rec(0.97, -6.87, 6.18, 0.25, "#344e44") +
      rec(-0.25, -1.7, 3.1, 1.7, "#a0ab8a") +
      [4.73, 2.52, 0.31]
        .map((z) => rec(-4.41, z, 1.06, 2.13, "#ba8968"))
        .join("") +
      boardZ.map((z) => rec(4.96, z, 0.15, 1.32, "#956449")).join("") +
      [
        [1.95, 0.21],
        [-0.5, 2.27],
        [1.94, 3.3],
        [-2.05, 5.84],
      ]
        .map(([x, z]) => rec(x, z, 1.82, 0.78, "#baa589"))
        .join("") +
      '<text x="295" y="384" text-anchor="middle" font-size="12" fill="#59675b">入口</text>' +
      stations
        .map((s, i) => {
          let x = px(s.pos[0]),
            y = py(s.pos[2]),
            left = i === 3 || i === 5;
          return (
            '<g class="mapmark" tabindex="0" role="button" aria-label="前往' +
            s.name +
            '" data-st="' +
            i +
            '"><circle cx="' +
            x +
            '" cy="' +
            y +
            '" r="10" fill="' +
            (i === station ? "#a25a3f" : "#466153") +
            '"/><text x="' +
            x +
            '" y="' +
            (y + 4) +
            '" text-anchor="middle" font-size="11" fill="white">' +
            (i + 1) +
            '</text><text x="' +
            (x + (left ? -14 : 14)) +
            '" y="' +
            (y + 4) +
            '" text-anchor="' +
            (left ? "end" : "start") +
            '" font-size="12" fill="#27392d">' +
            s.short +
            "</text></g>"
          );
        })
        .join("") +
      "</svg>";
    shell(
      "map",
      "教室布局  /  教学动线",
      "空间导览",
      '<div class="tabrow"><button class="pill ' +
        (tab === "plan" ? "on" : "") +
        '" id="mp">平面选点</button><button class="pill ' +
        (tab === "axon" ? "on" : "") +
        '" id="ma">三维剖视</button></div><div class="split"><div class="mapwrap">' +
        (tab === "plan"
          ? layout
          : '<div class="axonwrap"><img id="axon" alt="教室剖开屋顶后的整体轴测图">' +
            [
              [0.744, 0.71],
              [0.407, 0.677],
              [0.451, 0.454],
              [0.616, 0.27],
              [0.368, 0.23],
              [0.661, 0.575],
            ]
              .map(
                ([x, y], i) =>
                  '<button class="axonpin" data-st="' +
                  i +
                  '" title="' +
                  stations[i].name +
                  '" aria-label="从轴测图进入' +
                  stations[i].name +
                  '" style="left:' +
                  x * 100 +
                  "%;top:" +
                  y * 100 +
                  '%">' +
                  (i + 1) +
                  "</button>",
              )
              .join("") +
            "</div>") +
        '</div><div class="sidecol"><h3>从实物到数字模型</h3><p>入门向左观察岩心，在中央沙盘上对照地层，再到前墙大屏调整模拟参数。右侧展墙用于讲评和换展。</p><div class="actions">' +
        stations
          .map(
            (s, i) =>
              '<button class="btn" data-st="' +
              i +
              '">' +
              s.short +
              "</button>",
          )
          .join("") +
        "</div></div></div>",
    );
    if (tab === "axon") $("#axon").src = V.res("views/axon.jpg");
    $("#mp").onclick = () => mapDialog("plan");
    $("#ma").onclick = () => mapDialog("axon");
    $$("[data-st]").forEach((b) => {
      const jump = () => {
        closeDialog();
        go(+b.dataset.st);
      };
      b.onclick = jump;
      b.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          jump();
        }
      };
    });
  }
  function openObject(id) {
    if (id.startsWith("core")) openCore(+id.slice(4));
    else if (id.startsWith("board")) boardDialog(+id.slice(5));
    else if (id === "screen") screenDialog();
    else if (id === "terrain") openTerrain();
    else if (id === "lesson") lesson();
  }
  async function action(k) {
    if (k === "map") mapDialog();
    if (k === "catalog") catalog();
    if (k === "reference") reference();
    if (k === "home") {
      closeDialog();
      stopTour();
      go(0);
    }
    if (k === "tour") startTour();
    if (k === "full") {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        notify("当前窗口未开放全屏显示。");
      }
    }
    if (k === "reset") {
      stopTour();
      go(mode === "walk" ? nearest() : station);
    }
    if (k === "mode") {
      if (mode === "walk") go(nearest());
      else await enterWalk();
    }
    if (k === "pins") {
      showPins = !showPins;
      $("#tagBtn").setAttribute("aria-pressed", "" + showPins);
      needs = true;
    }
  }
  $$("[data-action]").forEach(
    (b) => (b.onclick = () => action(b.dataset.action)),
  );
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = lastT ? Math.min((now - lastT) / 1000, 0.12) : 0;
    lastT = now;
    if (document.hidden) return;
    if (toastTime && now > toastTime) {
      $("#toast").classList.remove("on");
      toastTime = 0;
    }
    if (playing && (!isModal || isModal === "screen")) {
      clock += dt / duration;
      if (clock >= 1) {
        clock %= 1;
        if (automatic) {
          caseIndex = (caseIndex + 1) % 4;
          if (isModal === "screen") screenDialog();
        }
      }
    }
    if (tour && ready && !isModal) {
      tourTime += dt;
      cam.yaw += dt * 0.041;
      needs = true;
      if (tourTime > 8) {
        tourTime = 0;
        go((station + 1) % 6, true);
      }
    }
    if (mode === "walk" && !isModal) advance(dt);
    const updateMedia =
      screenDirty ||
      (playing &&
        (!isModal || isModal === "screen") &&
        now - lastMedia > (isModal === "screen" ? 92 : 135));
    if (updateMedia) {
      drawMedia();
      lastMedia = now;
    }
    if (isModal || !ready) return;
    if (mode === "pano") {
      let motion = dragging || tour || now - lastMove < 90;
      pan.draw(cam, motion);
      pan.paintOver(overlaySources);
    } else if (engine && (needs || updateMedia)) {
      engine.draw(cam, overrides);
    }
    if (needs) {
      renderPins();
      needs = false;
    }
  }
  updateSurfaceDefs();
  drawMedia();
  stationUI();
  go(0);
  readLocalBoards();
  requestAnimationFrame(frame);
})();
