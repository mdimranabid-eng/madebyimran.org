/* Standalone hero. The DOM is the accessible source; WebGL is a progressive enhancement. */
const $ = (s) => document.querySelector(s);
const block = $("#block"),
  nav = $("#nav");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(pointer: fine)");
let W, H, BW, BH, NH, PH, S, L;
let showDetails = false,
  transition = null,
  engine = null,
  disposed = false;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function layout() {
  W = innerWidth;
  H = innerHeight;
  const phone = W < 700;
  BW = phone ? W - 32 : W * 0.89;
  BH = phone ? H - 32 : H * 0.83;
  NH = BH * 0.108;
  PH = BH - NH - 14;
  S = BW / 1730;
  const x = BW * (phone ? 0.085 : 0.075);
  const title = Math.min(BW * (phone ? 0.09 : 0.062), PH * 0.2);
  const y = PH * (phone ? 0.15 : 0.135);
  const titleY = y + (phone ? 44 : 52);
  const subY = titleY + title * 1.94 + (phone ? 22 : 30);
  const actionsY = Math.min(PH - 110, subY + (phone ? 110 : 88));
  L = { x, y, title, titleY, subY, actionsY, phone };
  const set = (id, style) => Object.assign($(id).style, style);
  set("#eyebrow", {
    left: x + "px",
    top: y + "px",
    fontSize: (phone ? 9 : Math.max(10, 11 * S)) + "px",
  });
  set("#headline", {
    left: x + "px",
    top: titleY + "px",
    fontSize: title + "px",
  });
  set("#intro", {
    left: x + "px",
    top: subY + "px",
    fontSize: (phone ? 12 : Math.max(14, 18 * S)) + "px",
    width: Math.min(BW - x * 2, 620) + "px",
  });
  set("#actions", { left: x + "px", top: actionsY + "px" });
  set("#foot-left", {
    left: x + "px",
    bottom: "25px",
    fontSize: (phone ? 9 : 11) + "px",
  });
  set("#foot-right", { right: x + "px", bottom: "25px" });
}
layout();
function staticDetails(open) {
  showDetails = open;
  block.inert = open;
  $("#principles").inert = !open;
  $("#principles").classList.toggle("visible", open);
  $("#principles").style.opacity = open ? "1" : "0";
  block.style.visibility = open ? "hidden" : "visible";
  (open ? $("#principles-title") : $("#read")).focus({ preventScroll: true });
}
function changeView(open) {
  if (transition || showDetails === open) return;
  if (!engine || reduced.matches) {
    staticDetails(open);
    return;
  }
  showDetails = open;
  block.inert = true;
  $("#principles").inert = !open;
  $("#principles").classList.add("visible");
  block.style.visibility = "hidden";
  transition = { start: performance.now(), open };
  engine.startFlight(open);
}
$("#read").addEventListener("click", () => changeView(true));
$("#back").addEventListener("click", () => changeView(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && showDetails) changeView(false);
});
const hover = { start: false, read: false };
for (const [id, key] of [
  ["#start", "start"],
  ["#read", "read"],
]) {
  $(id).addEventListener("pointerenter", () => {
    hover[key] = true;
    engine?.redraw();
  });
  $(id).addEventListener("pointerleave", () => {
    hover[key] = false;
    engine?.redraw();
  });
  $(id).addEventListener("focus", () => {
    hover[key] = true;
    engine?.redraw();
  });
  $(id).addEventListener("blur", () => {
    hover[key] = false;
    engine?.redraw();
  });
}
let resizeTimer;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    layout();
    engine?.resize();
  }, 120);
});
function fallback() {
  document.body.classList.remove("webgl");
  $("#scene").replaceChildren();
  block.style.transform = "";
  block.style.visibility = showDetails ? "hidden" : "visible";
  engine = null;
}
async function boot() {
  // Touch and motion-sensitive users receive the complete static HTML experience.
  if (reduced.matches || !fine.matches) return;
  try {
    const [THREE, { RoomEnvironment }] = await Promise.all([
      import("three"),
      import("three/addons/environments/RoomEnvironment.js"),
    ]);
    if (disposed || reduced.matches || showDetails) return;
    init(THREE, RoomEnvironment);
  } catch (error) {
    console.info("Glass hero uses its static fallback.", error.message);
    fallback();
  }
}
function init(T, RoomEnvironment) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x050507);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  $("#scene").append(renderer.domElement);
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    stop();
    fallback();
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 10, 10000);
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.42;
  room.dispose();
  pmrem.dispose();
  const key = new T.DirectionalLight(0xdfe7ff, 3.5);
  key.position.set(-BW * 0.45, BH * 0.7, 900);
  scene.add(key);
  const fill = new T.DirectionalLight(0xc0adff, 0.8);
  fill.position.set(BW * 0.6, -BH * 0.1, 600);
  scene.add(fill);
  const slab = new T.Group();
  scene.add(slab);
  const mouse = new T.Vector2(3, 3),
    normalized = new T.Vector2();
  const glowPointer = new T.Vector3(1e5, 1e5, 0);
  const raycaster = new T.Raycaster();
  const plane = new T.Plane(new T.Vector3(0, 0, 1), 0);
  const glow = { value: 0 },
    radius = { value: 1 };
  let inside = false,
    picked = -1,
    age = 0,
    last = performance.now(),
    raf = 0,
    visible = true;
  let disposedEngine = false,
    flightStart = 0;
  let isReturn = true,
    backHover = false;
  const backGroup = new T.Group();
  scene.add(backGroup);
  const backMaterial = new T.MeshPhysicalMaterial({
    color: 0x17171b,
    roughness: 0.36,
    clearcoat: 0.7,
    iridescence: 0.35,
    envMapIntensity: 1.4,
  });
  const backBody = new T.Mesh(new T.BufferGeometry(), backMaterial);
  const backInk = new T.Mesh(
    new T.BufferGeometry(),
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  backGroup.add(backBody, backInk);
  const backEnter = () => {
      backHover = true;
      drawBack();
    },
    backLeave = () => {
      backHover = false;
      drawBack();
    };
  $("#back").addEventListener("pointerenter", backEnter);
  $("#back").addEventListener("pointerleave", backLeave);
  const pieces = [];
  let panelTexture, navTexture, panelCanvas, navCanvas;
  function makeTexture(canvas) {
    const t = new T.CanvasTexture(canvas);
    t.colorSpace = T.SRGBColorSpace;
    t.minFilter = T.LinearFilter;
    t.magFilter = T.LinearFilter;
    t.generateMipmaps = false;
    return t;
  }
  function newCanvas(width, height) {
    const c = document.createElement("canvas");
    const dpr = Math.min(Math.max(devicePixelRatio, 1.5), 2);
    c.width = Math.ceil(width * dpr);
    c.height = Math.ceil(height * dpr);
    const ctx = c.getContext("2d");
    ctx.scale(dpr, dpr);
    return [c, ctx];
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function drawPanel(ctx) {
    ctx.clearRect(0, 0, BW, PH);
    const { x, y, title, titleY, subY, actionsY, phone } = L;
    ctx.textBaseline = "top";
    ctx.font = "400 " + (phone ? 9 : Math.max(10, 11 * S)) + "px Inter, Arial";
    ctx.letterSpacing = ".18em";
    ctx.fillStyle = "#a3a3af";
    ctx.fillText("WEB & MOBILE EXPERIENCES", x, y);
    ctx.letterSpacing = "0px";
    const gradient = ctx.createLinearGradient(0, titleY, 0, titleY + title * 2);
    gradient.addColorStop(0, "#dedee4");
    gradient.addColorStop(1, "#bdbdc7");
    ctx.fillStyle = gradient;
    ctx.font = "500 " + title + "px Inter, Arial";
    ctx.letterSpacing = -title * 0.045 + "px";
    // Canvas baselines are aligned to the DOM's em-box top.
    ctx.fillText("Designed to be felt.", x, titleY - title * 0.055);
    ctx.fillText("Built to perform.", x, titleY + title * 0.915);
    ctx.letterSpacing = "0px";
    const font = phone ? 12 : Math.max(14, 18 * S);
    ctx.font = "400 " + font + "px Inter, Arial";
    ctx.fillStyle = "#bcbcc6";
    const words =
      "Custom websites with a distinct visual identity, crafted end to end, from design to development.".split(
        " ",
      );
    const maxWidth = Math.min(BW - x * 2, 620);
    let line = "";
    let lineY = subY;
    for (const word of words) {
      const next = line ? line + " " + word : word;
      if (line && ctx.measureText(next).width > maxWidth) {
        ctx.fillText(line, x, lineY);
        lineY += font * 1.6;
        line = word;
      } else line = next;
    }
    ctx.fillText(line, x, lineY);
    const bw = button.width || 135;
    ctx.fillStyle = hover.start ? "#36d67e" : "#e4e4e9";
    roundRect(ctx, x, actionsY, bw, 40, 6);
    ctx.font = "400 13px Inter, Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#15151a";
    ctx.fillText("My Work", x + bw / 2, actionsY + 20);
    ctx.textAlign = "left";
    ctx.fillStyle = "#dadade";
    ctx.fillText("How I build →", x + bw + 26, actionsY + 20);
    if (hover.read) {
      ctx.fillRect(x + bw + 26, actionsY + 32, 90, 1);
    }
    ctx.textBaseline = "top";
    ctx.font = "400 " + (phone ? 9 : 11) + "px Inter, Arial";
    ctx.fillStyle = "#a0a0ad";
    ctx.fillText("Independent design & development", x, PH - 37);
    ctx.fillStyle = "#292930";
    roundRect(ctx, BW - x - 100, PH - 65, 100, 40, 6);
    ctx.fillStyle = "#eeeeee";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Let’s Talk", BW - x - 50, PH - 45);
    ctx.textAlign = "left";
  }
  function drawNav(ctx) {
    ctx.clearRect(0, 0, BW, NH);
    ctx.fillStyle = "#dcdce0";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.translate(BW * 0.04, NH / 2 - 17.5);
    ctx.scale(35 / 64, 35 / 64);
    ctx.fill(
      new Path2D(
        "M8 48V22h9v6c4-10 16-10 20 0 5-10 19-7 19 4v16h-9V34c0-7-10-7-10 0v14h-9V34c0-7-11-7-11 0v14Z",
      ),
    );
    ctx.fillStyle = "#c9ad86";
    ctx.beginPath();
    ctx.arc(52, 12, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.font = "500 17px Inter, Arial";
    ctx.fillText("made by imran.", BW * 0.04 + 47, NH / 2);
    ctx.font = "400 13px Inter, Arial";
    ctx.fillStyle = "#b0b0b8";
    const links = [...nav.querySelectorAll(".nav-links a")];
    links.forEach((link) => {
      ctx.fillText(link.textContent, link.offsetLeft, NH / 2);
    });
    ctx.textAlign = "right";
    ctx.fillStyle = "#dcdce0";
    ctx.fillText("Contact", BW * 0.96, NH / 2);
    ctx.textAlign = "left";
  }

  function redraw() {
    if (!panelCanvas) return;
    const pc = panelCanvas.getContext("2d"),
      nc = navCanvas.getContext("2d");
    drawPanel(pc);
    drawNav(nc);
    panelTexture.needsUpdate = true;
    navTexture.needsUpdate = true;
  }
  function physical() {
    const mat = new T.MeshPhysicalMaterial({
      color: 0x17171b,
      roughness: 0.36,
      metalness: 0.05,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
      specularIntensity: 0.7,
      iridescence: 0.55,
      iridescenceIOR: 1.3,
      iridescenceThicknessRange: [250, 650],
      envMapIntensity: 1,
    });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uGlassPointer = { value: glowPointer };
      shader.uniforms.uGlassGlow = glow;
      shader.uniforms.uGlassRadius = radius;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vGlassWorld;",
      );
      shader.vertexShader = shader.vertexShader.replace(
        "#include <worldpos_vertex>",
        "#include <worldpos_vertex>\nvGlassWorld=(modelMatrix*vec4(transformed,1.)).xyz;",
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vGlassWorld; uniform vec3 uGlassPointer; uniform float uGlassGlow; uniform float uGlassRadius;",
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\nfloat gd=distance(vGlassWorld.xy,uGlassPointer.xy)/uGlassRadius; totalEmissiveRadiance+=vec3(.42,.37,.62)*.16*exp(-1.6*gd*gd)*uGlassGlow;",
      );
    };
    return mat;
  }
  for (let i = 0; i < 6; i++) {
    const group = new T.Group(),
      mat = physical();
    const body = new T.Mesh(new T.BufferGeometry(), mat);
    const ink = new T.Mesh(
      new T.BufferGeometry(),
      new T.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        side: T.DoubleSide,
      }),
    );
    group.add(body, ink);
    slab.add(group);
    pieces.push({
      group,
      body,
      ink,
      mat,
      center: new T.Vector3(),
      z: 0,
      v: 0,
      rx: 0,
      ry: 0,
      flight: new T.Vector3(),
      spin: new T.Vector3(),
      seed: i * 0.84,
    });
  }
  function insetPolygon(points, gap) {
    // Convex-cell offset: intersect adjacent inward-shifted edge lines.
    const area = points.reduce((sum, p, i) => {
      const q = points[(i + 1) % points.length];
      return sum + p.x * q.y - q.x * p.y;
    }, 0);
    const sign = area > 0 ? 1 : -1;
    return points.map((p, i) => {
      const a = points[(i + points.length - 1) % points.length],
        b = points[(i + 1) % points.length];
      const e1 = new T.Vector2(p.x - a.x, p.y - a.y).normalize(),
        e2 = new T.Vector2(b.x - p.x, b.y - p.y).normalize();
      const n1 = new T.Vector2(-e1.y * sign, e1.x * sign),
        n2 = new T.Vector2(-e2.y * sign, e2.x * sign);
      const v = n1.clone().add(n2);
      return p.clone().addScaledVector(v, gap / Math.max(0.15, v.dot(n1)));
    });
  }
  function rounded(points, r) {
    const shape = new T.Shape();
    const cuts = points.map((p, i) => {
      const prev = points[(i + points.length - 1) % points.length],
        next = points[(i + 1) % points.length];
      const d = Math.min(
        r,
        p.distanceTo(prev) * 0.22,
        p.distanceTo(next) * 0.22,
      );
      return {
        p,
        a: p.clone().lerp(prev, d / p.distanceTo(prev)),
        b: p.clone().lerp(next, d / p.distanceTo(next)),
      };
    });
    shape.moveTo(cuts[0].b.x, cuts[0].b.y);
    for (let j = 1; j <= cuts.length; j++) {
      const c = cuts[j % cuts.length];
      shape.lineTo(c.a.x, c.a.y);
      shape.quadraticCurveTo(c.p.x, c.p.y, c.b.x, c.b.y);
    }
    shape.closePath();
    return shape;
  }
  function cells(t) {
    const base = {
      TL: [0, 0],
      TR: [1, 0],
      BL: [0, 1],
      BR: [1, 1],
      tAB: [0.22, 0],
      tBC: [0.515, 0],
      tCE: [0.84, 0],
      bAD: [0.34, 1],
      bDE: [0.865, 1],
      J0: [0.385, 0.72],
      J1: [0.48, 0.62],
      J2: [0.716, 0.49],
    };
    const keys = Object.keys(base);
    keys.forEach((k, i) => {
      if (k.length === 2 && !k.startsWith("J")) return;
      const p = base[k];
      p[0] += 0.022 * Math.sin(t * (0.31 + i * 0.013) + i);
      if (k.startsWith("J"))
        p[1] += 0.037 * Math.sin(t * (0.39 + i * 0.011) + i * 1.7);
      if (inside) {
        const px = (normalized.x + 1) / 2,
          py = (1 - normalized.y) / 2,
          dx = p[0] - px,
          dy = p[1] - py,
          d = Math.hypot(dx, dy);
        if (d < 0.6 && d > 0.01) {
          const push = 0.035 * (1 - d / 0.6);
          p[0] += (dx / d) * push;
          if (k.startsWith("J")) p[1] += (dy / d) * push;
        }
      }
    });
    const pattern = [
      ["TL", "tAB", "J0", "bAD", "BL"],
      ["tAB", "tBC", "J1", "J0"],
      ["tBC", "tCE", "J2", "J1"],
      ["J0", "J1", "J2", "bDE", "bAD"],
      ["tCE", "TR", "BR", "bDE", "J2"],
    ];
    return pattern.map((cell) =>
      cell.map((k) => new T.Vector2(base[k][0] * BW, -base[k][1] * PH)),
    );
  }
  function rebuild(t) {
    const outlines = cells(t);
    outlines.unshift([
      new T.Vector2(0, 0),
      new T.Vector2(BW, 0),
      new T.Vector2(BW, -NH),
      new T.Vector2(0, -NH),
    ]);
    const depth = Math.max(5, 13 * S),
      bevel = Math.max(0.8, 2.6 * S);
    outlines.forEach((outline, i) => {
      const p = pieces[i],
        isNav = i === 0,
        height = isNav ? NH : PH;
      const points = insetPolygon(outline, Math.max(3, 7 * S) + bevel * 0.5);
      const center = points
        .reduce((sum, v) => sum.add(v), new T.Vector2())
        .multiplyScalar(1 / points.length);
      p.center.set(
        center.x - BW / 2,
        center.y + BH / 2 - (isNav ? 0 : NH + 14),
        0,
      );
      const local = points.map((v) => v.clone().sub(center));
      const shape = rounded(local, 20 * S);
      const geom = new T.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: 3,
        steps: 1,
        curveSegments: 4,
      });
      p.body.geometry.dispose();
      p.body.geometry = geom;
      const face = new T.ShapeGeometry(shape, 4),
        pos = face.attributes.position,
        uv = face.attributes.uv;
      for (let j = 0; j < pos.count; j++)
        uv.setXY(
          j,
          (pos.getX(j) + center.x) / BW,
          (pos.getY(j) + center.y) / height + 1,
        );
      p.ink.geometry.dispose();
      p.ink.geometry = face;
      p.ink.position.z = depth + bevel + 2;
      const texture = isNav ? navTexture : panelTexture;
      if (p.ink.material.map !== texture) {
        p.ink.material.map = texture;
        p.ink.material.needsUpdate = true;
      }
    });
  }
  let backCanvas, backTexture, backBounds;
  function drawBack() {
    if (!backCanvas) return;
    const ctx = backCanvas.getContext("2d");
    ctx.clearRect(0, 0, backBounds.width, backBounds.height);
    ctx.fillStyle = backHover ? "#b9abff" : "#eeeef3";
    ctx.font = "500 " + Math.max(11, W * 0.0066) + "px Inter,Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      "← Back",
      W * 0.219 - backBounds.left,
      H * 0.238 - backBounds.top,
    );
    backTexture.needsUpdate = true;
  }
  function buildBack() {
    const raw = [
      [0.147, 0.243],
      [0.252, 0.169],
      [0.287, 0.277],
      [0.151, 0.258],
    ].map(([x, y]) => new T.Vector2(x * W - W / 2, H / 2 - y * H));
    const center = raw
      .reduce((sum, v) => sum.add(v), new T.Vector2())
      .multiplyScalar(0.25);
    const shape = rounded(
      raw.map((v) => v.clone().sub(center)),
      (8 * W) / 1918,
    );
    const depth = (11 * W) / 1918;
    backBody.geometry.dispose();
    backBody.geometry = new T.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSize: 1.5,
      bevelThickness: 1.5,
      bevelSegments: 3,
      curveSegments: 5,
    });
    const geom = new T.ShapeGeometry(shape),
      pos = geom.attributes.position,
      uv = geom.attributes.uv;
    const minX = Math.min(...raw.map((v) => v.x)),
      maxX = Math.max(...raw.map((v) => v.x)),
      minY = Math.min(...raw.map((v) => v.y)),
      maxY = Math.max(...raw.map((v) => v.y));
    for (let j = 0; j < pos.count; j++)
      uv.setXY(
        j,
        (pos.getX(j) + center.x - minX) / (maxX - minX),
        (pos.getY(j) + center.y - minY) / (maxY - minY),
      );
    backInk.geometry.dispose();
    backInk.geometry = geom;
    backInk.position.z = depth + 2;
    backBounds = {
      width: maxX - minX,
      height: maxY - minY,
      left: minX + W / 2,
      top: H / 2 - maxY,
    };
    let ctx;
    [backCanvas, ctx] = newCanvas(backBounds.width, backBounds.height);
    void ctx;
    backTexture?.dispose();
    backTexture = makeTexture(backCanvas);
    backInk.material.map = backTexture;
    backInk.material.needsUpdate = true;
    backGroup.position.set(center.x, center.y, 0);
    drawBack();
  }
  function resize() {
    renderer.setSize(W, H);
    camera.aspect = W / H;
    camera.position.z = H / (2 * Math.tan(T.MathUtils.degToRad(15)));
    camera.far = camera.position.z + 15000;
    camera.updateProjectionMatrix();
    radius.value = Math.max(120, 300 * S);
    panelTexture?.dispose();
    navTexture?.dispose();
    let c;
    [panelCanvas, c] = newCanvas(BW, PH);
    drawPanel(c);
    panelTexture = makeTexture(panelCanvas);
    [navCanvas, c] = newCanvas(BW, NH);
    drawNav(c);
    navTexture = makeTexture(navCanvas);
    rebuild(age);
    buildBack();
  }
  function pointer(e) {
    mouse.set((e.clientX / W) * 2 - 1, -(e.clientY / H) * 2 + 1);
    normalized.copy(mouse);
    inside = true;
  }
  function leave() {
    inside = false;
    mouse.set(3, 3);
    picked = -1;
  }
  addEventListener("pointermove", pointer, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  function solveHomography(corners) {
    const src = [
        [0, 0],
        [BW, 0],
        [BW, BH],
        [0, BH],
      ],
      A = [],
      b = [];
    src.forEach(([x, y], i) => {
      const [u, v] = corners[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
      b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
      b.push(v);
    });
    for (let i = 0; i < 8; i++) {
      let best = i;
      for (let j = i + 1; j < 8; j++)
        if (Math.abs(A[j][i]) > Math.abs(A[best][i])) best = j;
      [A[i], A[best]] = [A[best], A[i]];
      [b[i], b[best]] = [b[best], b[i]];
      const d = A[i][i];
      if (Math.abs(d) < 1e-8) return null;
      for (let k = i; k < 8; k++) A[i][k] /= d;
      b[i] /= d;
      for (let j = 0; j < 8; j++) {
        if (i === j) continue;
        const f = A[j][i];
        for (let k = i; k < 8; k++) A[j][k] -= f * A[i][k];
        b[j] -= f * b[i];
      }
    }
    return [
      b[0],
      b[3],
      0,
      b[6],
      b[1],
      b[4],
      0,
      b[7],
      0,
      0,
      1,
      0,
      b[2],
      b[5],
      0,
      1,
    ];
  }
  function mapDOM() {
    slab.updateMatrixWorld(true);
    const depth = Math.max(5, 13 * S) + Math.max(0.8, 2.6 * S);
    const corners = [
      [-BW / 2, BH / 2],
      [BW / 2, BH / 2],
      [BW / 2, -BH / 2],
      [-BW / 2, -BH / 2],
    ].map(([x, y]) => {
      const v = new T.Vector3(x, y, depth)
        .applyMatrix4(slab.matrixWorld)
        .project(camera);
      return [
        ((v.x + 1) * W) / 2 - (W - BW) / 2,
        ((1 - v.y) * H) / 2 - (H - BH) / 2,
      ];
    });
    const m = solveHomography(corners);
    if (m) block.style.transform = "matrix3d(" + m.join(",") + ")";
  }
  function startFlight(open) {
    isReturn = !open;
    flightStart = performance.now();
    pieces.forEach((p, i) => {
      const sign = p.center.x < 0 ? -1 : 1;
      p.flight.set(
        sign * (180 + Math.abs(p.center.x) * 0.65),
        -180 - Math.abs(p.center.y) * 0.3,
        Math.min(camera.position.z * 0.65, 650 * S + 180),
      );
      p.spin.set(
        (i % 2 ? 1 : -1) * 2.6,
        sign * (2 + i * 0.15),
        i % 2 ? -0.8 : 0.8,
      );
    });
  }
  const easeOutBack = (x) =>
    1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2);
  function frame(now) {
    if (disposedEngine) return;
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.035);
    last = now;
    age += dt;
    const mix = 1 - Math.exp(-dt / 0.3);
    const targetY = inside ? normalized.x * 0.122 - 0.021 : 0,
      targetX = inside ? -normalized.y * 0.096 + 0.014 : 0;
    slab.rotation.y += (targetY - slab.rotation.y) * mix;
    slab.rotation.x += (targetX - slab.rotation.x) * mix;
    if (inside && !showDetails && !transition) {
      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(plane, glowPointer);
      const hit = raycaster.intersectObjects(
        pieces.map((p) => p.body),
        false,
      )[0];
      picked = hit ? pieces.findIndex((p) => p.body === hit.object) : -1;
    } else picked = -1;
    document.body.dataset.hoveredPiece = String(picked);
    backGroup.visible = showDetails || !!transition;
    const backScale = transition
      ? transition.open
        ? clamp((now - transition.start - 300) / 400, 0, 1)
        : 1 - clamp((now - transition.start) / 250, 0, 1)
      : showDetails
        ? 1
        : 0;
    backGroup.scale.setScalar(backScale);
    backGroup.rotation.set(
      0.08 + Math.sin(age * 1.4) * 0.03 + (backHover ? normalized.y * 0.1 : 0),
      -0.16 +
        Math.sin(age * 1.1) * 0.04 +
        (backHover ? normalized.x * 0.14 : 0),
      0,
    );
    pieces.forEach((p) => {
      p.group.visible = !showDetails || !!transition;
      // Native text remains crisp at rest; the canvas slices appear only in flight.
      p.ink.visible = !!transition;
    });
    glow.value += ((inside && !showDetails ? 1 : 0) - glow.value) * mix;
    pieces.forEach((p, i) => {
      const on = i === picked && !showDetails;
      const target = on ? (i === 0 ? 32 : 50) * Math.max(0.55, S) : 0;
      p.v += (170 * (target - p.z) - 19 * p.v) * dt;
      p.z += p.v * dt;
      p.rx += ((on ? clamp(normalized.y * 0.19, -0.24, 0.24) : 0) - p.rx) * mix;
      p.ry += ((on ? clamp(normalized.x * 0.19, -0.24, 0.24) : 0) - p.ry) * mix;
      p.mat.iridescence += ((on ? 1 : 0.55) - p.mat.iridescence) * mix;
      p.mat.envMapIntensity += ((on ? 1.9 : 1) - p.mat.envMapIntensity) * mix;
      let f = 0;
      if (transition || flightStart > 0) {
        const elapsed = (now - flightStart - i * 30) / 720,
          progress = clamp(elapsed, 0, 1);
        f = isReturn ? 1 - easeOutBack(progress) : progress ** 3;
        if (elapsed > 1.3 && !transition) flightStart = 0;
      }
      p.group.position.copy(p.center).addScaledVector(p.flight, f);
      p.group.position.y -= f * f * 220 * Math.max(0.5, S);
      p.group.position.z += p.z;
      p.group.rotation.set(
        p.rx + p.spin.x * f,
        p.ry + p.spin.y * f,
        p.spin.z * f,
      );
    });
    if (transition) {
      const elapsed = now - transition.start;
      const opacity = transition.open
        ? clamp((elapsed - 280) / 400, 0, 1)
        : 1 - clamp(elapsed / 250, 0, 1);
      $("#principles").style.opacity = opacity;
      if (elapsed > 1000) {
        const open = transition.open;
        transition = null;
        if (!open) {
          $("#principles").classList.remove("visible");
          block.inert = false;
          block.style.visibility = "visible";
          $("#read").focus({ preventScroll: true });
        } else $("#principles-title").focus({ preventScroll: true });
      }
    }
    if (!showDetails && !transition) mapDOM();
    renderer.render(scene, camera);
  }
  function visibility() {
    last = performance.now();
  }
  document.addEventListener("visibilitychange", visibility);
  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    last = performance.now();
  });
  observer.observe(document.documentElement);
  function stop() {
    if (disposedEngine) return;
    disposedEngine = true;
    cancelAnimationFrame(raf);
    observer.disconnect();
    removeEventListener("pointermove", pointer);
    document.documentElement.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", visibility);
    pieces.forEach((p) => {
      p.body.geometry.dispose();
      p.ink.geometry.dispose();
      p.mat.dispose();
      p.ink.material.dispose();
    });
    panelTexture?.dispose();
    navTexture?.dispose();
    backBody.geometry.dispose();
    backInk.geometry.dispose();
    backMaterial.dispose();
    backInk.material.dispose();
    backTexture?.dispose();
    $("#back").removeEventListener("pointerenter", backEnter);
    $("#back").removeEventListener("pointerleave", backLeave);
    env.dispose();
    renderer.dispose();
  }
  engine = { resize, redraw, startFlight, stop };
  resize();
  pieces.forEach((p, i) => {
    p.flight.set((i % 2 ? -1 : 1) * 200, -160, 400);
    p.spin.set(0.4 * (i % 2 ? 1 : -1), 0.5, 0.1);
  });
  pieces.forEach((p) => {
    p.group.position.copy(p.center);
    p.ink.visible = false;
  });
  slab.updateMatrixWorld(true);
  renderer.render(scene, camera);
  document.body.classList.add("webgl");
  document.body.dataset.geometryMode = "resize-only";
  document.fonts.ready.then(() => {
    if (!disposedEngine) redraw();
  });
  raf = requestAnimationFrame(frame);
  addEventListener("pagehide", (event) => {
    if (!event.persisted) stop();
  });
}
reduced.addEventListener("change", () => {
  if (reduced.matches) {
    engine?.stop();
    fallback();
  } else if (!engine) boot();
});
addEventListener("pagehide", (event) => {
  if (!event.persisted) disposed = true;
  clearTimeout(resizeTimer);
});
boot();
