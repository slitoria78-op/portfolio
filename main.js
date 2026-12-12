import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import * as BGU from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ------------------------------------------------------------------ config */
let skyBox = null;
const SKYBOX = { src: 'models/fantasy-sky.webp', yaw: 0 };
const TABLE_FIT = { size: 88, cx: 150, cz: 54 };
const CONFIG = {
  // Drop in a new designed screen: pageImages: { yellow: 'pages/yellow-v2.png' } (and pageLinks for clickable areas). Empty = built-in live text.
  pageImages: { about: 'pages/about-v2.webp', mint: 'pages/mint-v2.webp', lime: 'pages/lime-v2.webp', yellow: 'pages/yellow-v2.webp', orange: 'pages/orange-v3.webp' },
  pageLinks: {"about": [{"id": "close", "x": 0.879, "y": 0.04, "w": 0.076, "h": 0.066}], "mint": [{"id": "close", "x": 0.8693, "y": 0.0438, "w": 0.0675, "h": 0.0525}, {"id": "explore3d", "x": 0.5043, "y": 0.9038, "w": 0.3643, "h": 0.0388}], "lime": [{"id": "close", "x": 0.8696, "y": 0.0364, "w": 0.0681, "h": 0.0436}, {"id": "exploreIllus", "x": 0.6774, "y": 0.9207, "w": 0.1906, "h": 0.0312}], "orange": [{"id": "close", "x": 0.87, "y": 0.043, "w": 0.069, "h": 0.053}, {"id": "play", "x": 0.769, "y": 0.5215, "w": 0.0757, "h": 0.059}, {"id": "prev", "x": 0.685, "y": 0.5215, "w": 0.06, "h": 0.059}, {"id": "next", "x": 0.872, "y": 0.5215, "w": 0.06, "h": 0.059}, {"id": "seek", "x": 0.2368, "y": 0.5455, "w": 0.4147, "h": 0.03}, {"id": "heart", "x": 0.884, "y": 0.4555, "w": 0.045, "h": 0.04}, {"id": "playlist", "x": 0.0526, "y": 0.8975, "w": 0.896, "h": 0.075}], "yellow": [{"id": "close", "x": 0.868, "y": 0.047, "w": 0.07, "h": 0.06}, {"id": "vrcpr", "x": 0.05, "y": 0.645, "w": 0.89, "h": 0.046}, {"id": "jktyre", "x": 0.05, "y": 0.722, "w": 0.89, "h": 0.046}, {"id": "aqi", "x": 0.05, "y": 0.8, "w": 0.89, "h": 0.046}]},
  links: { vrcpr: '#', jktyre: '#', aqi: '#', explore3d: '#', playlist: 'https://open.spotify.com/playlist/37i9dQZF1EJI58TncGduRN', exploreIllus: '#', email: 'mailto:slitoria78@gmail.com', instagram: 'https://www.instagram.com/vincent_de_shrey', linkedin: 'https://www.linkedin.com/in/shreyash-litoria-b2b160229', otherPortfolio: 'https://shreyashlitoria.framer.website', resume: 'Shreyash_Litoria_Resume.pdf' },   // TODO: real URLs ('#' = not linked yet)                       // TODO: real URL of the VR-CPR Training Game
  contact: ['EMAIL: slitoria78@gmail.com', 'RESUME: PDF download', 'INSTAGRAM: @vincent_de_shrey', 'LINKEDIN: /in/shreyash-litoria-b2b160229', 'MY OTHER PORTFOLIO: shreyashlitoria.framer.website'],
  experience: [   // from the resume (wording tidied); newest first
    ['Associate Creative Consultant', 'EY GDS', "Sept '26 \u2013 present", 'Creating layouts and flows for ILTs and SAPs, and working as a UX designer on user flows and storyboard visuals.'],
    ['3D Artist and Design Intern', 'Digital Jalebi Labs', "Jan '26 \u2013 July '26", 'An experimental design studio working on mixed reality games and immersive technologies. Built environments in Blender and optimised them for Unity, and designed user flows and storyboard visuals as a UX designer.'],
    ['System Design Intern', 'J.K. Tyre R&D Center, Raghupati Singhania Centre of Excellence (RPSCoE)', "Sept '25 \u2013 Nov '25", "A systematic study of RPSCoE's employee behaviour and tyre development, observing practices to find issues that could benefit the organisation."],
    ['Motion Graphic and Graphic Design Intern', 'Ambitio', "Apr '25 \u2013 July '25", 'An ed-tech start-up for students planning to study abroad. Created and produced motion graphics for multiple website versions and applications, tailored to different user groups.'],
    ['Freelance Graphic Designer \u2013 Song cover', 'Pallavi Kiragi: Retro Fever', "Mar '25 \u2013 Apr '25", 'Led the design of an album cover with a budding music producer and SFX designer; the artwork launched as the official album art on Spotify, Amazon Music and Apple Music.'],
    ['Graphic Design and 3-D Visualizer Intern', 'Studio Veda', "Nov '24 \u2013 Dec '24", "An interior design studio focused on sustainability. Set up the studio's colours and visual elements."],
    ['Graphic Design Intern', 'Padhai Paisa', "Aug '24 \u2013 Oct '24", 'A gaming platform. Made graphics to lift follower count and social media performance, and worked with the UI/UX team to get the website live.'],
    ['Graphic Design and UX Intern', 'The Design Cart', "May '24 \u2013 Aug '24", 'A design solutions agency. Made graphics for social media that grew followers and improved analytics, and strengthened its online presence with photography and image editing.'],
    ['Freelance Graphic Designer', 'Independent', "Nov '23 \u2013 Jan '24", 'Designed a newspaper supplement, its front cover and the accompanying logo.'],
  ],
  contactRows: [['email', 'EMAIL', 'slitoria78@gmail.com'], ['resume', 'RESUME', 'Download my resume (PDF)'], ['linkedin', 'LINKEDIN', '/in/shreyash-litoria-b2b160229'], ['otherPortfolio', 'MY OTHER PORTFOLIO', 'shreyashlitoria.framer.website'], ['instagram', 'INSTAGRAM', '@vincent_de_shrey']],
  // which console key opens which page
  labels: { a_day_in_my_life: 'UX Projects', spotify: 'Music', pen: 'Digital Illustrations', BLENDER_LOGO001: '3D World', about_me: 'About Me', knob: 'Dial · turn to scroll' },   // tooltip / accessible names (match the page titles)
  keys: { a_day_in_my_life: 'yellow', spotify: 'orange', pen: 'lime', BLENDER_LOGO001: 'mint', about_me: 'about' },
};
// console geometry measured from the GLB
const SCREEN = {
  center: new THREE.Vector3(155.627, 9.335, 54.712),
  u: new THREE.Vector3(0.49703, -0.01263, -0.86764),
  v: new THREE.Vector3(0.10025, 0.99403, 0.04297),
  n: new THREE.Vector3(0.86192, -0.10834, 0.49533),
  uMid: (4.2327 - 1.0109) / 2, vMid: (0.2764 - 3.3022) / 2, w: 5.2436, h: 3.5786,   // measured from the model's display glass
  outline: [[4.233, -3.235], [4.18, -0.378], [4.178, -0.331], [4.172, -0.286], [4.164, -0.242], [4.152, -0.198], [4.138, -0.155], [4.12, -0.114], [4.1, -0.073], [4.077, -0.034], [4.052, 0.003], [4.024, 0.039], [3.993, 0.072], [3.961, 0.104], [3.926, 0.133], [3.889, 0.16], [3.851, 0.184], [3.811, 0.206], [3.769, 0.225], [3.727, 0.241], [3.683, 0.254], [3.639, 0.264], [3.594, 0.271], [3.548, 0.275], [3.501, 0.276], [1.181, 0.246], [-0.364, 0.226], [-0.391, 0.225], [-0.424, 0.223], [-0.457, 0.219], [-0.49, 0.213], [-0.522, 0.205], [-0.545, 0.199], [-0.585, 0.185], [-0.616, 0.173], [-0.646, 0.159], [-0.676, 0.144], [-0.704, 0.127], [-0.732, 0.109], [-0.758, 0.089], [-0.777, 0.074], [-0.809, 0.046], [-0.832, 0.023], [-0.854, -0.002], [-0.869, -0.02], [-0.895, -0.054], [-0.913, -0.081], [-0.933, -0.116], [-0.945, -0.139], [-0.958, -0.169], [-0.971, -0.2], [-0.978, -0.222], [-0.99, -0.262], [-0.996, -0.285], [-1.004, -0.327], [-1.008, -0.359], [-1.011, -0.399], [-1.011, -0.433], [-0.973, -3.302]],   // exact display outline in (u,v) model units
};
const PAGES = {
  about:  { src: 'pages/about.webp'  },
  lime:   { src: 'pages/lime.webp'   },
  mint:   { src: 'pages/mint.webp'   },
  orange: { src: 'pages/orange.webp' },
  yellow: { src: 'pages/yellow.webp', links: [{ id: 'vrcpr', x: 0.048, y: 0.555, w: 0.38, h: 0.045 }] },
  contact:{ src: null },
  experience:{ src: null },
};
const MENU_ACTIVE = { null: 'home', about: 'about', orange: 'orange', lime: 'lime', contact: 'contact', experience: 'experience' };

/* ------------------------------------------------------------------- setup */
const $ = (s) => document.querySelector(s);
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const isMobile = matchMedia('(pointer:coarse)').matches || innerWidth < 700;
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = !isMobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;     // shadow map re-rendered every 2nd frame (see tick): the only casters that move are the floating console and ambient props

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x3a9bc8);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.3;

// key: strong warm sun from the upper-left, slightly toward the camera, lowish angle so shadows read on rocks / keys / floor
const sun = new THREE.DirectionalLight(0xffd9ae, 2.25);                      // warm-neutral key
const CC = new THREE.Vector3(156, 5, 52);
sun.position.copy(CC).add(new THREE.Vector3(44, 46, 50));                   // upper-left of the camera view, slightly toward the viewer
sun.target.position.copy(CC);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);                                          // 2048 (was 4096): softer edges, 4x cheaper, still crisp enough at this frustum
Object.assign(sun.shadow.camera, { left: -64, right: 64, top: 64, bottom: -64, near: 10, far: 300 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06;
scene.add(sun, sun.target);
// ambient: cool sky-blue from above (tints the shadows blue and keeps detail in them), warm bounce from the floor
scene.add(new THREE.HemisphereLight(0x86bdf7, 0xb98557, 0.5));
// rim: soft cool-white from behind and to the right of the camera view; separates the console from the backdrop (no shadows, cheap)
const rim = new THREE.DirectionalLight(0xeaf4ff, 0.85);
rim.position.copy(CC).add(new THREE.Vector3(-30, 34, -75)); rim.target.position.copy(CC);
scene.add(rim, rim.target);
// front fill: very low and cool, so shadow sides keep a little detail
const fill = new THREE.DirectionalLight(0xbcd8ff, 0.14); fill.position.copy(CC).add(new THREE.Vector3(-30, 10, 60)); fill.target.position.copy(CC); scene.add(fill, fill.target);

const camera = new THREE.PerspectiveCamera(23, 1, 0.1, 2000);

/* ------------------------------------------------------------ camera path */
let CAM = null;
const _p = new THREE.Vector3(), _f = new THREE.Vector3(), _u = new THREE.Vector3();
const FOCUS_DIST = 7;   // world units the camera leans in when a page is open (larger = bigger screen)
function portraitK() { const a = innerWidth / innerHeight; return Math.min(1, Math.max(0, (1.3 - a) / 0.8)); }   // 0 desktop .. 1 phone portrait
function focusDist() { const ph = Math.min(1, Math.max(0, (560 - innerWidth) / 140)) * Math.sqrt(portraitK()); return FOCUS_DIST * (1 - 0.58 * ph); }   // narrow phones in portrait: lean in less so the whole open screen fits the width (tablets/desktop unchanged)
function homeLean() { return 15 * Math.sqrt(portraitK()); }                  // phones: start closer so the console fills the width
const MOVE = 0.22;   // fraction of the original dolly that is kept (smaller = calmer camera)
/* Portrait screens (phones, tablets held upright): instead of fixed zoom constants, solve the dolly + shift that fits the whole console
   (or, while a page is open, the screen) inside the viewport for the actual aspect ratio. Desktop / landscape are untouched (weight 0). */
function fitWeight() { const a = innerWidth / innerHeight; return Math.min(1, Math.max(0, (1.05 - a) / 0.3)); }
const _fd = new THREE.Vector3(); let fitBox = null; const fitHome = [], fitScr = [];
for (let i = 0; i < 8; i++) fitHome.push(new THREE.Vector3()); for (let i = 0; i < 4; i++) fitScr.push(new THREE.Vector3());
function fitPoints() {
  if (!fitBox) { consoleRig.updateWorldMatrix(true, true); fitBox = new THREE.Box3().setFromObject(consoleRig); }
  let k = 0; for (const x of [fitBox.min.x, fitBox.max.x]) for (const y of [fitBox.min.y, fitBox.max.y]) for (const z of [fitBox.min.z, fitBox.max.z]) fitHome[k++].set(x, y, z);
  screenMesh.updateWorldMatrix(true, false); k = 0;
  for (const sx_ of [-0.5, 0.5]) for (const sy_ of [-0.5, 0.5]) fitScr[k++].set(sx_ * SCREEN.w, sy_ * SCREEN.h, 0).applyMatrix4(screenMesh.matrixWorld);
}
function fitSolve(p, f, u, right) {
  fitPoints();
  const tY = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2), tX = tY * camera.aspect;
  const solve = (pts, limX, yTarget, limY) => {
    const c = pts.map((P) => { _fd.copy(P).sub(p); return [_fd.dot(right), _fd.dot(u), _fd.dot(f)]; });
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z = 0; for (const [x, y, zz] of c) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z += zz / c.length; }
    const xc = (x0 + x1) / 2, yc = (y0 + y1) / 2; let lean = 1e9;
    for (const [x, y, zz] of c) lean = Math.min(lean, zz - Math.max(Math.abs(x - xc) / (tX * limX), Math.abs(y - yc) / (tY * limY)));
    return { lean, sx: xc, sy: yc - yTarget * tY * (z - lean) };
  };
  // centre and size on the whole console (body + keys + screen), so nothing at the edges is cut off in either state
  const H = solve(fitHome.concat(fitScr), 0.94, 0.0, 0.86);   // whole console (home, and the start of the camera move)
  const S = solve(fitScr, 0.66, 0.25, 0.62), k = A.focus;        // the open screen, centred on itself
  return { lean: H.lean + (S.lean - H.lean) * k, sx: H.sx + (S.sx - H.sx) * k, sy: H.sy + (S.sy - H.sy) * k };
}
function applyCamera(t, parallax) {
  const n = CAM.pos.length - 1, x = Math.min(Math.max(t, 0), 1) * n, i = Math.min(Math.floor(x), n - 1), k = x - i;
  const L = (a) => new THREE.Vector3().fromArray(a[i]).lerp(new THREE.Vector3().fromArray(a[i + 1]), k);
  _p.copy(L(CAM.pos)); _p.lerpVectors(new THREE.Vector3().fromArray(CAM.pos[n]), _p, MOVE); _f.copy(L(CAM.fwd)).normalize(); _u.copy(L(CAM.up)).normalize();
  const right = new THREE.Vector3().crossVectors(_f, _u).normalize();
  let lean = homeLean() + focusDist() * A.focus, lift = 1.0 * A.focus, shX = 0, shY = 0;
  const wFit = fitWeight() * Math.min(1, Math.max(0, (A.t - 0.35) / 0.55));
  if (wFit > 0.001 && consoleRig) { const F = fitSolve(_p, _f, _u, right); lean += (F.lean - lean) * wFit; lift *= 1 - wFit; shX = F.sx * wFit; shY = F.sy * wFit; }
  _p.addScaledVector(_f, lean).addScaledVector(_u, lift).addScaledVector(right, shX).addScaledVector(_u, shY);   // lean in on the screen while a page is open
  camera.position.copy(_p);
  camera.up.copy(_u);
  camera.position.addScaledVector(right, parallax.x * 0.12).addScaledVector(_u, parallax.y * 0.08);
  camera.lookAt(_p.clone().add(_f).addScaledVector(right, parallax.x * 0.12).addScaledVector(_u, parallax.y * 0.08));
}
function resize() {
  const w = innerWidth, h = innerHeight, a = w / h;
  renderer.setSize(w, h, false);
  camera.aspect = a;
  // keep the console framed on tall/mobile screens by widening vertical fov
  const base = CAM ? CAM.vfov : 23;
  camera.fov = a >= 16 / 9 ? base : THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(base) / 2) * (16 / 9) / Math.max(a, 0.5)));
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);

/* ------------------------------------------------------- the screen canvas */
const CW = 2048, CH = Math.round(CW * SCREEN.h / SCREEN.w);
const LW = 1600, U = CW / LW;               // pages are laid out on a 1600-wide grid and rendered at CW for sharpness
const sc = document.createElement('canvas'); sc.width = CW; sc.height = CH;
const sx = sc.getContext('2d');
const screenTex = new THREE.CanvasTexture(sc);
screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = renderer.capabilities.getMaxAnisotropy(); screenTex.generateMipmaps = true; screenTex.minFilter = THREE.LinearMipmapLinearFilter;
const screenMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(SCREEN.w, SCREEN.h),
  new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false, transparent: true }));
{
  const c = SCREEN.center.clone().addScaledVector(SCREEN.u, SCREEN.uMid).addScaledVector(SCREEN.v, SCREEN.vMid).addScaledVector(SCREEN.n, 0.1);
  screenMesh.position.copy(c);
  screenMesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(SCREEN.u, SCREEN.v, SCREEN.n));
}
scene.add(screenMesh);

const imgs = {};
const loadImg = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

// screen state
const S = {
  on: false, boot: 0,                         // boot 0..1 flicker-in
  cur: null, prev: null, slide: 1,            // slide 0..1 (new page rising over previous)
  scroll: 0, scrollT: 0, prevScroll: 0,
  hoverLink: null, dirty: true,
};
function pageHeight(key) {
  const im = imgs[key]; return im ? im.height * (CW / im.width) : CH;
}
function rr(c, x, y, w, h, r) {            // card with rounded top corners ("bevels")
  c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r); c.lineTo(x + w - r, y);
  c.arcTo(x + w, y, x + w, y + r, r); c.lineTo(x + w, y + h); c.closePath(); c.fill();
}
/* Pages are set natively (not as screenshots) so type stays sharp and large enough to read on the console screen. */
const MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';
const PAGE_DEF = {
  about: { bg: '#ffffff', h: 0 },
  lime: { bg: '#a1ff00', h: 1.62 },
  mint: { bg: '#00ffa7', h: 1.28 },
  orange: { bg: '#eb8600', h: 1.28 },
  yellow: { bg: '#f2ff00', h: 1.45 },
  contact: { bg: '#ff9ccf', h: 0.9 },
  experience: { bg: '#b8a9ff', h: 0 },
};
const COPY = {
  intro: 'Hey, I’m Shreyash — a designer, 3D enthusiast, and a curious mind who loves bringing ideas to life. When I’m not designing or experimenting with visuals, you’ll probably find me playing basketball, cooking something new, tending to my plants, or lost in music. I believe the best ideas come from staying curious and creating just for the joy of it.',
  p1: 'I’ve always been fascinated by people. Observing them feels almost instinctive — I notice the little things, make mental notes, and often find myself sketching them out. Maybe it’s my way of understanding people and the stories they carry.',
  p2: 'I’ve always had a soft corner for stories, especially the ones where people find their own way through life. I believe everyone eventually finds a way; sometimes, all they need is that little extra push. I hope to become that push for someone, someday.',
  p3: 'Beyond design, I’m a sneakerhead who’s been collecting sneakers since 9th grade, an animal lover who’s shared life with quite a few furry companions, and a basketball enthusiast. And when life gets a little too loud, you’ll probably find me somewhere in nature, sipping coffee with my favourite playlist playing in the background. That’s my kind of peace.',
};
function wrap(c, text, maxW) {
  const words = text.split(' '), lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}
function buildPage(key) {
  const def = PAGE_DEF[key], X = 100, MAXW = LW - X * 2, R = LW * 0.125, CHL = CH / U;
  const mk = (h) => { const g = document.createElement('canvas'); g.width = CW; g.height = Math.round(h * U); g.getContext('2d').scale(U, U); return g; };
  // pass 1 measures, pass 2 paints
  let g = mk(CHL), c = g.getContext('2d'), y = 0, links = [];
  const paint = (c, H) => {
    c.clearRect(0, 0, LW, H); c.fillStyle = def.bg; rr(c, 0, 0, LW, H, R);
    c.fillStyle = '#000'; c.textBaseline = 'alphabetic'; y = 235; links = [];
    const text = (str, size, weight, gap, opts = {}) => {
      c.font = `${weight} ${size}px ${MONO}`;
      for (const l of wrap(c, str, MAXW)) { c.fillText(l, X, y); y += size * (opts.lh || 1.5); }
      y += gap;
    };
    if (key === 'about') {
      text('Hello there, I’M', 50, 500, 20); y -= 20;
      text('SHREYASH LITORIA', 124, 700, 0, { lh: 1.05 }); y += 10;
      text('A 3D artist and a UX designer', 56, 500, 10);
      c.fillRect(X, y - 24, 40, 5); for (let i = 0; i < 4; i++) c.fillRect(X + 150 + i * 260, y - 24, 190, 5); y += 40;
      text('About me ?', 58, 700, 10);
      text(COPY.intro, 54, 500, 40);
      text('More about me ?', 58, 700, 10);
      text('Tap onto the buttons, do see what do i do and what makes it great!', 54, 500, 0);
    } else if (key === 'yellow') {
      text('WHY I THINK THE WAY I THINK', 70, 700, 50, { lh: 1.25 });
      text(COPY.p1, 52, 500, 36); text(COPY.p2, 52, 500, 36); text(COPY.p3, 52, 500, 70);
      text('FIND MORE OF MY THINKING AND SOLVING WORK :', 56, 700, 24, { lh: 1.3 });
      c.font = `700 60px ${MONO}`; const lw = c.measureText('VR-CPR Training Game').width;
      c.fillText('VR-CPR Training Game', X, y); links.push({ id: 'vrcpr', x: X, y: y - 62, w: lw, h: 80 }); y += 60;
    } else if (key === 'experience') {
      text('EXPERIENCE', 70, 700, 30, { lh: 1.25 });
      CONFIG.experience.forEach(([role, org, dates, sum], i) => {
        if (i) { c.fillRect(X, y - 30, MAXW, 3); y += 18; }
        text(role, 48, 700, 4, { lh: 1.3 }); text(org + '  \u00b7  ' + dates, 32, 500, 10, { lh: 1.35 }); text(sum, 36, 500, 44, { lh: 1.45 });
      });
    } else if (key === 'contact') {
      text('CONTACT DETAILS', 70, 700, 60, { lh: 1.25 });
      const PH = 114, GAP = 18, pill = (x, y0, w, h) => { const r = h / 2; c.beginPath(); c.moveTo(x + r, y0); c.lineTo(x + w - r, y0); c.arc(x + w - r, y0 + r, r, -Math.PI / 2, Math.PI / 2); c.lineTo(x + r, y0 + h); c.arc(x + r, y0 + r, r, Math.PI / 2, Math.PI * 1.5); c.closePath(); };
      c.lineWidth = 4; c.strokeStyle = '#000';
      for (const [id, label, value] of CONFIG.contactRows) {
        pill(X, y, MAXW, PH); c.stroke();
        c.font = `500 24px ${MONO}`; c.fillText(label, X + 56, y + 42); c.font = `700 38px ${MONO}`; c.fillText(value, X + 56, y + 88);
        c.font = `700 46px ${MONO}`; c.fillText('\u2197', X + MAXW - 100, y + 76);
        links.push({ id, x: X, y, w: MAXW, h: PH }); y += PH + GAP;
      }
    } else {
      const title = { lime: 'NOW LETS ADD SOME COLORS', mint: 'ADDING SOME DEPTH WOULD BE NICE TOO', orange: 'THE MUSIC' }[key];
      text(title, 70, 500, 0, { lh: 1.3 });
      if (key !== 'orange') { c.font = `700 70px ${MONO}`; const ls = wrap(c, title, MAXW); y = H - 130 - (ls.length - 1) * 91; text(title, 70, 500, 0, { lh: 1.3 }); }
    }
    return y;
  };
  const end = paint(c, CHL);                      // measure
  const H = def.h ? Math.max(CHL, LW * def.h) : Math.max(CHL, end + 160);
  g = mk(H); c = g.getContext('2d'); paint(c, H);
  imgs[key] = g;
  const ph = H; PAGES[key] = PAGES[key] || {};
  PAGES[key].links = links.map((l) => ({ id: l.id, x: l.x / LW, y: l.y / ph, w: l.w / LW, h: l.h / ph }));
}
function buildPages() { Object.keys(PAGE_DEF).forEach(buildPage); }
function drawPage(key, scroll, yOff) {
  const im = imgs[key]; if (!im) return;
  const s = CW / im.width;
  sx.drawImage(im, 0, yOff - scroll, CW, im.height * s);
  if (key === 'orange') drawPlayer(yOff - scroll, im.height * s);
}
/* ---- "On repeat" player on the Music screen: a real six-track playlist (previous / play / next / seek / like) */
const TRACKS = [
  { title: 'Robbery', artist: 'Juice WRLD', src: 'models/robbery.mp3', dur: 241 },
  { title: 'Lucid Dreams', artist: 'Juice WRLD', src: 'models/lucid-dreams.mp3', dur: 230 },
  { title: 'Innerbloom', artist: 'RÜFÜS DU SOL', src: 'models/innerbloom.mp3', dur: 578 },
  { title: 'Eastside', artist: 'benny blanco, Halsey, Khalid', src: 'models/eastside.mp3', dur: 171 },
  { title: 'Treat You Better', artist: 'Shawn Mendes', src: 'models/treat-you-better.mp3', dur: 188 },
  { title: 'Ride', artist: 'twenty one pilots', src: 'models/ride.mp3', dur: 225 }
];
let trackI = 0; const liked = new Set();
const song = new Audio(TRACKS[0].src); song.preload = 'none'; song.loop = false;
const songLive = () => song.currentTime > 0 || !song.paused;
song.addEventListener('play', () => { S.dirty = true; }); song.addEventListener('pause', () => { S.dirty = true; });
song.addEventListener('loadedmetadata', () => { S.dirty = true; });
song.addEventListener('ended', () => { setTrack(trackI + 1, true); });
function setTrack(i, play) {
  trackI = (i + TRACKS.length) % TRACKS.length; const wasPlaying = play ?? !song.paused;
  song.src = TRACKS[trackI].src; song.currentTime = 0;
  if (wasPlaying) { if (!soundOn) setSound(true); else song.play().catch(() => {}); }
  S.dirty = true;
}
function prevSong() { if (song.currentTime > 3) { song.currentTime = 0; S.dirty = true; } else setTrack(trackI - 1); }
function seekSong(f) { const d = isFinite(song.duration) && song.duration > 0 ? song.duration : TRACKS[trackI].dur; try { song.currentTime = Math.max(0, Math.min(0.999, f)) * d; } catch (e) {} S.dirty = true; }
function toggleSong() { setSound(!(soundOn && !song.paused)); }

const fmtT = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function drawPlayer(y0, H) {
  const W = CW, X = (fx) => fx * W, Y = (fy) => y0 + fy * H, bg = '#eb8600', T = TRACKS[trackI], dur = isFinite(song.duration) && song.duration > 0 ? song.duration : T.dur, p = Math.min(1, song.currentTime / dur);
  // track title + artist (covers the printed "Robbery / Juice WRLD")
  sx.fillStyle = bg; sx.fillRect(X(0.232), Y(0.4955), X(0.66) - X(0.232), Y(0.5485) - Y(0.4955));
  sx.fillStyle = '#000'; sx.textBaseline = 'middle'; sx.textAlign = 'left';
  sx.font = `700 ${Math.round(W * 0.0262)}px ${MONO}`; sx.fillText(T.title, X(0.2368), Y(0.5105));
  sx.font = `400 ${Math.round(W * 0.0215)}px ${MONO}`; sx.fillText(T.artist, X(0.2368), Y(0.5365));
  // like (heart) state
  if (liked.has(trackI)) { const hx = X(0.906), hy = Y(0.4755), r = W * 0.0105; sx.fillStyle = '#000'; sx.beginPath(); sx.moveTo(hx, hy + r * 1.5); sx.bezierCurveTo(hx - r * 2.6, hy - r * .2, hx - r * 1.2, hy - r * 1.8, hx, hy - r * .55); sx.bezierCurveTo(hx + r * 1.2, hy - r * 1.8, hx + r * 2.6, hy - r * .2, hx, hy + r * 1.5); sx.fill(); }
  // progress bar (track + fill)
  const bx = X(0.2368), bw = X(0.6515) - bx, by = Y(0.561), bh = Math.max(6, W * 0.0062);
  sx.fillStyle = bg; sx.fillRect(bx - 4, by - bh, bw + 8, bh * 2);
  sx.fillStyle = '#c97300'; sx.beginPath(); sx.roundRect(bx, by - bh / 2, bw, bh, bh / 2); sx.fill();
  sx.fillStyle = '#000'; sx.beginPath(); sx.roundRect(bx, by - bh / 2, Math.max(bh, bw * p), bh, bh / 2); sx.fill();
  // times
  sx.fillStyle = bg; sx.fillRect(bx - 4, Y(0.5605), bw + 8, Y(0.5985) - Y(0.5605));
  sx.fillStyle = '#000'; sx.font = `${Math.round(W * 0.0155)}px ${MONO}`; sx.textBaseline = 'middle';
  sx.textAlign = 'left'; sx.fillText(fmtT(song.currentTime), bx, Y(0.5835)); sx.textAlign = 'right'; sx.fillText(fmtT(dur), bx + bw, Y(0.5835)); sx.textAlign = 'left'; sx.textBaseline = 'alphabetic';
  // play / pause glyph on the round button
  if (!song.paused) {
    const cx = X(0.8068), cy = Y(0.551), r = W * 0.0379;
    sx.fillStyle = '#000'; sx.beginPath(); sx.arc(cx, cy, r * 0.62, 0, Math.PI * 2); sx.fill();
    sx.fillStyle = bg; const bwid = r * 0.2, bhh = r * 0.62; sx.fillRect(cx - bwid * 1.45, cy - bhh / 2, bwid, bhh); sx.fillRect(cx + bwid * 0.45, cy - bhh / 2, bwid, bhh);
  }
}
function renderScreen() {
  sx.save();
  sx.clearRect(0, 0, CW, CH);
  // clip to the real display outline measured from the model (rounded top corners, square bottom), pulled in a hair so nothing touches the bezel
  { const umin = SCREEN.uMid - SCREEN.w / 2, vmax = SCREEN.vMid + SCREEN.h / 2, cx = CW / 2, cy = CH / 2, k = 0.994;
    sx.beginPath();
    SCREEN.outline.forEach(([u, v], i) => { const x = cx + ((u - umin) / SCREEN.w * CW - cx) * k, y = cy + ((vmax - v) / SCREEN.h * CH - cy) * k; i ? sx.lineTo(x, y) : sx.moveTo(x, y); });
    sx.closePath(); sx.clip(); }
  sx.fillStyle = '#000'; sx.fillRect(0, 0, CW, CH);
  if (S.on) {
    if (S.prev && S.slide < 1) drawPage(S.prev, S.prevScroll, 0);
    if (S.cur) {
      const e = 1 - Math.pow(1 - S.slide, 3);
      const y = S.prev || S.slide < 1 ? CH * (1 - e) : 0;
      if (S.slide < 1) { sx.save(); sx.shadowColor = 'rgba(0,0,0,.45)'; sx.shadowBlur = 50; sx.shadowOffsetY = -12; drawPage(S.cur, S.scroll, y); sx.restore(); }
      else drawPage(S.cur, S.scroll, 0);
      // hover ring around the button under the pointer
      const def = PAGES[S.cur]; if (def && def.links && S.hoverLink) {
        const L = def.links.find((l) => l.id === S.hoverLink), ph = pageHeight(S.cur);
        if (L) { const x = L.x * CW, y = L.y * ph - S.scroll, w = L.w * CW, h = L.h * ph, r = Math.min(w, h) / 2 + 8;
          sx.strokeStyle = '#000'; sx.lineWidth = 7; sx.beginPath(); sx.roundRect(x - 8, y - 8, w + 16, h + 16, r); sx.stroke(); }
      }
    }
    if (S.boot < 1) {                         // CRT-ish power-on flicker
      const f = S.boot, flick = 0.55 + 0.45 * Math.sin(f * 60);
      sx.fillStyle = `rgba(0,0,0,${1 - Math.min(1, f * 1.6) * flick})`; sx.fillRect(0, 0, CW, CH);
      sx.fillStyle = `rgba(255,255,255,${0.35 * (1 - f)})`; const bh = CH * Math.min(1, f * 2.2); sx.fillRect(0, CH / 2 - bh / 2, CW, Math.max(4, bh));
    }
  }
  if (!S.on) drawIdle();
  // glassy reflection streak like the real display
  const gr = sx.createLinearGradient(0, 0, CW, CH);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.55, 'rgba(255,255,255,0.0)'); gr.addColorStop(.72, 'rgba(255,255,255,.07)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  sx.fillStyle = gr; sx.fillRect(0, 0, CW, CH);
  sx.restore();
  screenTex.needsUpdate = true; S.dirty = false;
}


/* console display, context-aware: welcome | hovered / focused section | dial selection | opening transition. Real content only. */
const MONO_F = (w, px) => `${w} ${px}px "JetBrains Mono", ui-monospace, monospace`, MINT = '#8ff3c8', CREAM = '#f4ecdc', DIM = 'rgba(244,236,220,.34)';
function drawIdle() {
  sx.textBaseline = 'alphabetic'; sx.textAlign = 'left';
  const x = 190, hv = hoverKey || focusKey;
  const pend = A.pending !== undefined ? (secByPage[A.pending] || (A.pending === 'about' ? { name: EXTRA.about_me.name, i: -1 } : null)) : null;
  if (pend) {                                                                   // transition into a section
    sx.fillStyle = MINT; sx.font = MONO_F(700, 86); sx.fillText('OPENING\u2026', x, 330);
    sx.fillStyle = CREAM; sx.font = MONO_F(700, 124); pend.name.forEach((l, k) => sx.fillText(l, x, 560 + k * 150));
    const by = 560 + pend.name.length * 150 + 70, w = 1500, p = Math.max(0.04, Math.min(1, A.t));
    sx.strokeStyle = MINT; sx.lineWidth = 6; sx.strokeRect(x, by, w, 34); sx.fillStyle = MINT; sx.fillRect(x + 8, by + 8, (w - 16) * p, 18);
    return;
  }
  const sec = hv && hv !== 'knob' ? (secByKey[hv] || EXTRA[hv]) : null;
  if (sec) {                                                                    // hovered / focused button
    sx.fillStyle = MINT; sx.font = MONO_F(700, 86); sx.fillText(sec.i !== undefined ? `SECTION 0${sec.i + 1} / 04` : 'ABOUT', x, 330);
    sx.fillStyle = CREAM; sx.font = MONO_F(700, 124); sec.name.forEach((l, k) => sx.fillText(l, x, 560 + k * 150));
    const ry = 560 + sec.name.length * 150 - 30;
    sx.fillStyle = MINT; sx.fillRect(x, ry, 150, 10);
    sx.fillStyle = CREAM; sx.font = MONO_F(500, 66); sx.fillText(sec.desc, x, ry + 110);
    sx.fillStyle = MINT; sx.font = MONO_F(500, 88); sx.fillText(hoverKey ? '\u25B8 CLICK TO OPEN' : '\u25B8 PRESS ENTER TO OPEN', x, 1180);
    return;
  }
  if (hv === 'knob' || DIAL.sel >= 0) {                                         // dial: choose a section
    sx.fillStyle = MINT; sx.font = MONO_F(700, 86); sx.fillText('TURN THE DIAL', x, 300);
    SECTIONS.forEach((q, i) => { const on = i === DIAL.sel, y = 480 + i * 130;
      sx.fillStyle = on ? CREAM : DIM; sx.font = MONO_F(700, 100); sx.fillText((on ? '\u25B8 ' : '  ') + q.short, x, y);
      if (on) { sx.fillStyle = MINT; sx.fillRect(x - 36, y - 74, 10, 84); } });
    sx.fillStyle = CREAM; sx.font = MONO_F(500, 62); sx.fillText(DIAL.sel >= 0 ? SECTIONS[DIAL.sel].desc : '', x, 1050);
    sx.fillStyle = MINT; sx.font = MONO_F(500, 80); sx.fillText(DIAL.sel >= 0 ? '\u25B8 PRESS DIAL TO OPEN' : '\u25B8 DRAG THE DIAL TO CHOOSE', x, 1190);
    return;
  }
  sx.fillStyle = MINT; sx.font = MONO_F(700, 86); sx.fillText('SHREYASH LITORIA', x, 330);
  sx.fillStyle = CREAM; sx.font = MONO_F(700, 124); sx.fillText('DESIGNING WORLDS', x, 560); sx.fillText('BEYOND THE REGULAR', x, 710); sx.fillText('BOUNDARIES', x, 860);
  sx.fillStyle = MINT; sx.fillRect(x, 960, 150, 10);
  sx.font = MONO_F(500, 88); sx.fillText('\u25B8 SCROLL TO EXPLORE', x, 1180);
}

/* ------------------------------------------------------------------- audio */
let actx = null, soundOn = false;
function ensureAudio() { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); }
function blip(freq = 520, dur = 0.07, type = 'square', vol = 0.05, slide = 0) {
  if (!soundOn || !actx) return;
  const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
}
const sfx = {
  click: () => { blip(300, 0.05, 'square', 0.05, 0.6); setTimeout(() => blip(180, 0.06, 'triangle', 0.05), 25); },
  hover: () => blip(900, 0.025, 'sine', 0.012),
  boot:  () => { blip(220, 0.25, 'sawtooth', 0.04, 3); setTimeout(() => blip(660, 0.18, 'square', 0.03, 1.5), 120); },
  page:  () => blip(440, 0.1, 'square', 0.04, 1.8),
};
function setSound(on) {                       // one switch for blips + the song (menu button and the Music screen's play button)
  ensureAudio(); soundOn = on;
  $('#ic-on').style.display = soundOn ? '' : 'none'; $('#ic-off').style.display = soundOn ? 'none' : '';
  $('#sound-btn').setAttribute('aria-pressed', soundOn); $('#sound-btn').setAttribute('aria-label', soundOn ? 'Sound on. Press to mute' : 'Sound off. Press to turn on');
  if (soundOn) song.play().catch(() => {}); else song.pause();
  S.dirty = true;
}
$('#sound-btn').addEventListener('click', () => { setSound(!soundOn); sfx.click(); });

/* ------------------------------------------------------------- app state */
const A = { focus: 0, t: 0, tT: 0, pending: undefined, par: { x: 0, y: 0 }, parT: { x: 0, y: 0 } };

function openPage(key) {
  if (key === S.cur && S.on) return;
  S.prev = S.on ? S.cur : null; S.prevScroll = S.scroll;
  S.cur = key; S.scroll = 0; S.scrollT = 0; S.slide = S.prev ? 0 : 1;
  if (!S.on) { S.on = true; S.boot = 0; sfx.boot(); } else sfx.page();
  S.dirty = true; syncMenu(); pushRoute('#/' + (SLUG[key] || 'about'), true); pgSync();
}
function closeScreen() { S.on = false; S.cur = null; S.prev = null; S.slide = 1; S.dirty = true; syncMenu(); pushRoute('#/'); pgSync(); }
function go(key) {                                // key: page id | 'home'
  if (key === 'home') { A.pending = undefined; A.tT = 0; return; }
  A.pending = key; A.tT = 1;
}
function syncMenu() {
  const act = MENU_ACTIVE[S.on ? S.cur : null];
  document.querySelectorAll('#menu button').forEach((b) => b.classList.toggle('active', b.dataset.go === act));
}
const menuBtn = $('#menu-btn'), menu = $('#menu');
menu.inert = true;
const setMenu = (open) => { menu.setAttribute('aria-hidden', !open); menu.inert = !open; menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => { setMenu(menu.getAttribute('aria-hidden') === 'true'); sfx.click(); if (menu.getAttribute('aria-hidden') === 'false') menu.querySelector('button').focus({ preventScroll: true }); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.getAttribute('aria-hidden') === 'false') { setMenu(false); menuBtn.focus(); } else if (e.key === 'Escape' && !galOpen && !caseOpen && (S.on || A.pending !== undefined)) { go('home'); } });
menu.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
  sfx.click(); go(b.dataset.go); if (innerWidth < 900) { setMenu(false); menuBtn.focus(); }
}));


/* ------------------------------------------------------------- accessibility
   The pages are drawn on the canvas, so their text and buttons are mirrored here as real DOM: a skip link, an announcement
   when a page opens, the page text for screen readers, and real buttons for every on-canvas link (case studies, galleries, music). */
const PG_NAME = { about: 'About me', yellow: 'UX projects', lime: 'Digital illustrations', mint: '3D world', orange: 'Music', contact: 'Contact details', experience: 'Experience' };
const PG_TEXT = {
  about: "Hello there, I'm Shreyash Litoria, a 3D artist and a UX designer. A little about me: Hey, I'm Shreyash, a designer and 3D enthusiast who loves bringing ideas to life. Off the clock I'm playing basketball, cooking something new, tending my plants or lost in music. The best ideas come from staying curious and creating for the joy of it.",
  yellow: 'Why I think. I turn observations about people into thoughtful, user experience. I care about the little details, the stories behind them, and making complex things feel simple. Curious by nature. Driven by people. Four case studies are listed in the page controls.',
  lime: 'Now lets add some colors. A collection of illustrations that capture my observations, ideas and everyday stories. Use the page controls to open the gallery.',
  mint: 'Adding some depth would look interesting. A collection of 3D explorations across environments, products, motion and visual stories. Use the page controls to open the 3D works gallery.',
  orange: 'The music I live in. Late-night thoughts, heavy bass, and songs that stay with me. Music keeps me grounded and fuels the things I create. Favourite artists: Juice WRLD, XXXTENTACION, Russ, Lithe. My moods: emo rap, alt R and B, indie, late nights. A six-track player and a link to my Spotify playlist are in the page controls.',
};
const pgEl = $('#pg'), pgH = $('#pg-h'), pgTxt = $('#pg-text'), pgBtns = $('#pg-btns'), liveEl = $('#live');
const say = (msg) => { liveEl.textContent = ''; setTimeout(() => { liveEl.textContent = msg; }, 60); };
const BG_INERT = ['#skip', '#keynav', '#menu-btn', '#sound-btn', '#back', '#hint', '#pg', '#gl'];
function setBgInert(on) { BG_INERT.forEach((s) => { const el = document.querySelector(s); if (el) el.inert = on; }); }
$('#skip').addEventListener('click', (e) => { e.preventDefault(); const b = keynav.querySelector('button'); if (b) b.focus({ preventScroll: true }); });
function openLink(u) { if (!u || u === '#') return; if (u.startsWith('mailto:')) location.href = u; else window.open(u, '_blank', 'noopener'); }
const pgButton = (label, run) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pgb'; b.textContent = label; b.addEventListener('click', () => { ensureAudio(); sfx.click(); run(b); }); return b; };
let pgMusic = null, pgAnnouncedTrack = -1;
function musicSync() {
  if (!pgMusic) return;
  const T = TRACKS[trackI], playing = soundOn && !song.paused, dur = isFinite(song.duration) && song.duration > 0 ? song.duration : T.dur;
  pgMusic.play.textContent = playing ? 'Pause' : 'Play'; pgMusic.play.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + T.title + ' by ' + T.artist);
  pgMusic.like.setAttribute('aria-pressed', liked.has(trackI)); pgMusic.like.textContent = liked.has(trackI) ? '♥ Liked' : '♡ Like';
  if (document.activeElement !== pgMusic.seek) pgMusic.seek.value = String(Math.round(Math.min(1, song.currentTime / dur) * 1000));
  pgMusic.seek.setAttribute('aria-valuetext', fmtT(song.currentTime) + ' of ' + fmtT(dur));
  if (pgAnnouncedTrack !== trackI) { if (pgAnnouncedTrack !== -1) say('Now on: ' + T.title + ' by ' + T.artist); pgAnnouncedTrack = trackI; }
}
['play', 'pause', 'loadedmetadata', 'ended'].forEach((ev) => song.addEventListener(ev, musicSync));
let lastTU = 0; song.addEventListener('timeupdate', () => { const n = performance.now(); if (n - lastTU > 900) { lastTU = n; musicSync(); } });
function pgBuild(key) {
  pgH.textContent = PG_NAME[key] || key; pgTxt.textContent = PG_TEXT[key] || (key === 'contact' ? CONFIG.contact.join('. ') : key === 'experience' ? 'Experience, newest first. ' + CONFIG.experience.map(([r, o, d, s]) => r + ', ' + o + ', ' + d + '. ' + s).join(' ') : ''); pgBtns.replaceChildren(); pgBtns.setAttribute('aria-label', (PG_NAME[key] || key) + ' controls'); pgMusic = null;
  if (key === 'yellow') CASES.forEach((c, i) => pgBtns.append(pgButton('Open case study: ' + c.title, () => openCase(i))));
  else if (key === 'lime') pgBtns.append(pgButton('Open the illustrations gallery', () => openGallery(0, 'illus')));
  else if (key === 'mint') pgBtns.append(pgButton('Open the 3D works gallery', () => openGallery(0, 'works')));
  else if (key === 'contact') CONFIG.contactRows.forEach(([id, label, value]) => pgBtns.append(pgButton(label === 'EMAIL' ? 'Email ' + value : 'Open ' + ({ instagram: 'Instagram', linkedin: 'LinkedIn', otherPortfolio: 'my other portfolio', resume: 'my resume (PDF)' }[id] || label) + ' (new tab)', () => openLink(CONFIG.links[id]))));
  else if (key === 'orange') {
    const prev = pgButton('Previous track', () => { prevSong(); musicSync(); }), play = pgButton('Play', () => { toggleSong(); setTimeout(musicSync, 80); }), next = pgButton('Next track', () => { setTrack(trackI + 1); musicSync(); });
    const like = pgButton('Like', () => { liked.has(trackI) ? liked.delete(trackI) : liked.add(trackI); S.dirty = true; musicSync(); });
    const seek = document.createElement('input'); seek.type = 'range'; seek.min = '0'; seek.max = '1000'; seek.value = '0'; seek.setAttribute('aria-label', 'Seek within the current track');
    seek.addEventListener('input', () => { seekSong(+seek.value / 1000); musicSync(); });
    const list = pgButton('Open my Spotify playlist (new tab)', () => openLink(CONFIG.links.playlist));
    pgBtns.append(prev, play, next, like, seek, list); pgMusic = { prev, play, next, like, seek }; pgAnnouncedTrack = trackI; musicSync();
  }
}
let pgKey = null;
function pgSync() {
  if (S.on && S.cur) {
    if (S.cur === pgKey) return; pgKey = S.cur; pgBuild(S.cur); pgEl.hidden = false;
    say((PG_NAME[S.cur] || S.cur) + ' page opened. ' + (pgTxt.textContent || ''));
    const ae = document.activeElement; if (ae && ae.closest && ae.closest('#keynav')) setTimeout(() => { const f = pgBtns.querySelector('button, input'); if (f) f.focus({ preventScroll: true }); }, 200);
  } else if (pgKey) { pgKey = null; pgEl.hidden = true; pgMusic = null; say('Back at the console.'); }
}

/* ------------------------------------------------------------- input */
function contentMax() { return Math.max(0, pageHeight(S.cur) - CH); }
function scrollBy(dy) {
  // camera first, then content inside the screen; scrolling back up retraces both
  const inScreen = A.t > 0.99 && S.on && S.slide >= 1;
  if (dy > 0) {
    if (A.tT < 1) { A.tT = Math.min(1, A.tT + dy * 0.0009); if (A.tT >= 1 && !S.on && A.pending === undefined) A.pending = 'about'; return; }
    if (inScreen) S.scrollT = Math.min(contentMax(), S.scrollT + dy * 1.6);
  } else if (dy < 0) {
    if (inScreen && S.scrollT > 0) { S.scrollT = Math.max(0, S.scrollT + dy * 1.6); return; }
    if (S.slide >= 1) { A.tT = Math.max(0, A.tT + dy * 0.0009); if (A.tT < 1) A.pending = undefined; }
  }
}
canvas.addEventListener('wheel', (e) => { e.preventDefault(); scrollBy(e.deltaY * (e.deltaMode === 1 ? 16 : 1)); }, { passive: false });
addEventListener('keydown', (e) => {
  if (galOpen) return;
  if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') scrollBy(160);
  if (e.key === 'ArrowUp' || e.key === 'PageUp') scrollBy(-160);
});
let touchY = null;
canvas.addEventListener('touchstart', (e) => { touchY = knobDrag ? null : e.touches[0].clientY; }, { passive: true });
canvas.addEventListener('touchmove', (e) => { if (touchY == null || knobDrag) return; const y = e.touches[0].clientY; scrollBy((touchY - y) * 1.4); touchY = y; }, { passive: true });
canvas.addEventListener('touchend', () => { touchY = null; });

/* ---------------------------------------------------- console navigation model (buttons, dial, screen feedback) */
const SECTIONS = [                                   // the four physical sections, in dial order
  { key: 'a_day_in_my_life', page: 'yellow', name: ['UX PROJECTS'],            short: 'UX PROJECTS',   desc: 'UX & PRODUCT DESIGN WORK' },
  { key: 'spotify',          page: 'orange', name: ['MUSIC'],                  short: 'MUSIC',         desc: 'THE MUSIC I LIVE IN' },
  { key: 'pen',              page: 'lime',   name: ['DIGITAL', 'ILLUSTRATIONS'], short: 'ILLUSTRATIONS', desc: 'DIGITAL ILLUSTRATIONS' },
  { key: 'BLENDER_LOGO001',  page: 'mint',   name: ['3D WORLD'],               short: '3D WORLD',      desc: '3D WORKS & RENDERS' },
];
const EXTRA = { about_me: { page: 'about', name: ['ABOUT ME'], desc: 'A LITTLE ABOUT ME' } };
const secByKey = Object.fromEntries(SECTIONS.map((x, i) => [x.key, { ...x, i }])), secByPage = Object.fromEntries(SECTIONS.map((x, i) => [x.page, { ...x, i }]));
const DIAL = { sel: -1, spinT: 0, STEP: 0.9, acc: 0 };
let lastNav = 0;
function navigate(page) {                            // single entry point for buttons / dial / keyboard; guards double activation
  const t = performance.now(); if (t - lastNav < 450 || A.pending === page) return false; lastNav = t;
  DIAL.sel = -1; S.dirty = true; go(page); return true;
}
function dialStep(dir) {
  DIAL.sel = DIAL.sel < 0 ? (dir > 0 ? 0 : SECTIONS.length - 1) : (DIAL.sel + dir + SECTIONS.length) % SECTIONS.length;
  DIAL.spinT += dir * DIAL.STEP; ensureAudio(); sfx.hover(); S.dirty = true;
}
function dialConfirm() { ensureAudio(); if (DIAL.sel < 0) { dialStep(1); return; } const sec = SECTIONS[DIAL.sel]; keyState[sec.key] && (keyState[sec.key].press = 1); sfx.click(); navigate(sec.page); }

/* ---------------------------------------------------- picking + key anims */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const keyObjs = {}, keyState = {};       // name -> object3d ; state {home:Vector3, off:0, target:0}
let knob = null, knobPivot = null, knobSpin = 0, knobDrag = null;
const PUSH = SCREEN.n.clone().multiplyScalar(-1);
function setNdc(e) { ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); }
function owner(obj) { while (obj) { if (keyObjs[obj.name]) return obj.name; if (obj === knobPivot) return 'knob'; obj = obj.parent; } return null; }
function pick() {
  const targets = [...Object.values(keyObjs), knobPivot, screenMesh].filter(Boolean);
  const hit = ray.intersectObjects(targets, true)[0]; return hit || null;
}
let hoverKey = null;
const KEY_ROUGH = { 'LEGO Light-Aqua': 0.34, 'LEGO Light-Aqua.001': 0.28, 'LEGO Light-Aqua.003': 0.44, 'LEGO Light-Aqua.002': 0.32 };   // not every key equally shiny
function linkAt(h) {                         // which on-screen button (if any) is under this raycast hit
  if (!(S.on && S.cur && PAGES[S.cur]?.links && S.slide >= 1 && h.uv)) return null;
  const ph = pageHeight(S.cur), py = (1 - h.uv.y) * CH + S.scroll, px = h.uv.x * CW, pad = 10;
  const L = PAGES[S.cur].links.find((l) => px >= l.x * CW - pad && px <= (l.x + l.w) * CW + pad && py >= l.y * ph - pad && py <= (l.y + l.h) * ph + pad);
  return L ? L.id : null;
}
canvas.addEventListener('pointermove', (e) => {
  if (!REDUCE) { A.parT.x = (e.clientX / innerWidth - 0.5) * 2; A.parT.y = -(e.clientY / innerHeight - 0.5) * 2; }
  setNdc(e);
  if (knobDrag) {
    if (knobDrag.mode === 'scroll') { const dy = e.clientY - knobDrag.y; knobDrag.y = e.clientY; knobSpin += dy * 0.04; scrollBy(dy * 2.2); return; }
    // select mode: rotate around the dial's own centre; each ~38 degrees = one section
    _tv.copy(knobPivot.position).project(camera); const cx = (_tv.x * 0.5 + 0.5) * innerWidth, cy = (-_tv.y * 0.5 + 0.5) * innerHeight;
    const a = Math.atan2(e.clientY - cy, e.clientX - cx); let d = a - knobDrag.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; knobDrag.a = a;
    if (Math.hypot(e.clientX - knobDrag.x0, e.clientY - knobDrag.y0) > 7) knobDrag.moved = true;
    knobDrag.acc += d; while (knobDrag.acc > 0.66) { knobDrag.acc -= 0.66; dialStep(1); } while (knobDrag.acc < -0.66) { knobDrag.acc += 0.66; dialStep(-1); }
    return;
  }
  const h = pick(); let name = null, linkId = null;
  if (h) {
    if (h.object === screenMesh) {
      linkId = linkAt(h);
    } else name = owner(h.object);
  }
  if (name !== hoverKey) { hoverKey = name; if (name && name !== 'knob') sfx.hover(); }
  if (linkId !== S.hoverLink) { S.hoverLink = linkId; S.dirty = true; }
  document.body.classList.toggle('cursor-pointer', !!(name || linkId));
});
canvas.addEventListener('pointerdown', (e) => {
  setNdc(e); const h = pick(); if (!h) return;
  if (h.object === screenMesh) {
    const id = linkAt(h); if (!id) return; sfx.click();
    if (id === 'exploreIllus') { openGallery(0, 'illus'); return; }
    if (id === 'explore3d') { openGallery(0, 'works'); return; }
    if (id === 'play') { toggleSong(); return; }
    if (id === 'next') { setTrack(trackI + 1); return; }
    if (id === 'prev') { prevSong(); return; }
    if (id === 'heart') { liked.has(trackI) ? liked.delete(trackI) : liked.add(trackI); S.dirty = true; return; }
    if (id === 'seek') { seekSong((h.uv.x - 0.2368) / (0.6515 - 0.2368)); return; }
    if (CASE_IDX[id] !== undefined) { openCase(CASE_IDX[id]); return; }
    if (id === 'close') { openPage('about'); return; }                 // X button: back to the default About screen
    openLink(CONFIG.links[id]);
    return;
  }
  const name = owner(h.object); if (!name) return;
  ensureAudio();
  if (name === 'knob') {
    dialHintDone = true; canvas.setPointerCapture(e.pointerId);
    if (S.on && A.t > 0.9) { knobDrag = { mode: 'scroll', y: e.clientY }; sfx.click(); return; }          // a page is open: the dial scrolls it, as before
    _tv.copy(knobPivot.position).project(camera);
    knobDrag = { mode: 'select', a: Math.atan2(e.clientY - (-_tv.y * 0.5 + 0.5) * innerHeight, e.clientX - (_tv.x * 0.5 + 0.5) * innerWidth), acc: 0, x0: e.clientX, y0: e.clientY, moved: false, t0: performance.now() }; return;
  }
  keyState[name].press = 1; sfx.click(); navigate(CONFIG.keys[name] || 'about');
});
const endDrag = (e) => {
  const d = knobDrag; knobDrag = null;
  if (d && d.mode === 'select' && e.type === 'pointerup' && !d.moved && performance.now() - d.t0 < 500) dialConfirm();      // a click / tap confirms
};
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', () => { A.parT.x = A.parT.y = 0; });


// ---- console model repair: the exported body has fan-shaped shading artefacts around the knob,
// ---- and the display fill has no material (renders as flat grey). Rebuild normals, give the display a glossy black glass look.
function cleanGeo(src, crease) {
  const g = new THREE.BufferGeometry(), P = src.attributes.position, n = P.count, pa = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pa[i * 3] = P.getX(i); pa[i * 3 + 1] = P.getY(i); pa[i * 3 + 2] = P.getZ(i); }
  g.setAttribute('position', new THREE.BufferAttribute(pa, 3));
  if (src.index) g.setIndex(new THREE.BufferAttribute(Uint32Array.from(src.index.array), 1));
  return BGU.toCreasedNormals(BGU.mergeVertices(g, 1e-4), crease);
}
function repairConsole(root) {
  const b = root.getObjectByName('main_body'); if (!b) return;
  for (const m of (b.isMesh ? [b] : b.children)) {
    if (!m.isMesh) continue;
    const nm = m.material && m.material.name;
    if (nm === 'Material.001') { m.geometry = cleanGeo(m.geometry, 0.6); m.material.color.multiplyScalar(1.15); m.material.roughness = 0.5; m.material.envMapIntensity = 0.8; }
    else if (!nm) m.material = new THREE.MeshPhysicalMaterial({ color: 0x020202, roughness: 0.2, metalness: 0, envMapIntensity: 0.12, clearcoat: 0.5, clearcoatRoughness: 0.15 });
  }
}

/* ------------------------------------------------------------------ load */
function setProgress(p) { $('#ld-fill').style.width = p + '%'; $('#ld-pct').textContent = Math.round(p) + '%'; }

/* mobile GPU-memory saver: 2048px material maps are halved to 1024px on phones (the table / rocks cover a few hundred CSS px there) */
function shrinkTex(t, px) {
  const im = t && t.image; if (!im || !im.width || im.width <= px) return;
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * im.height / im.width);
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height);
  if (im.close) try { im.close(); } catch (e) {}
  t.image = c; t.needsUpdate = true;
}
function shrinkMaterialMaps(root, px) {
  const seen = new Set();
  root.traverse((o) => { const m = o.isMesh && o.material; if (!m) return; for (const mm of [].concat(m)) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap']) { const t = mm[k]; if (t && !seen.has(t)) { seen.add(t); shrinkTex(t, px); } } });
}
const jcache = new Map();
const getJSON = (u) => { if (!jcache.has(u)) jcache.set(u, fetch(u).then((r) => r.json())); return jcache.get(u); };       // every model / config file is requested once, and all of them in parallel from the first moment of init()
const b64Loop = (b64) => { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };
async function b64buf(b64) { try { return await (await fetch('data:application/octet-stream;base64,' + b64)).arrayBuffer(); } catch (e) { return b64Loop(b64); } }   // native decoder; JS loop as fallback
async function init() {
  getJSON('models/scene.json'); getJSON('models/table.json'); getJSON('models/rocks.json');
  const pagesP = Promise.all(Object.entries(CONFIG.pageImages).map(async ([k, src]) => [k, await loadImg(src)]));
  const skyP = new THREE.TextureLoader().loadAsync(SKYBOX.src); skyP.catch(() => {});
  CAM = await getJSON('camera.json');
  resize();
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const [gltf] = await Promise.all([
    getJSON('models/scene.json').then((j) => { setProgress(60); return b64buf(j.glb).then((buf) => loader.parseAsync(buf, '')); }),
    document.fonts ? Promise.all([document.fonts.load('400 40px "JetBrains Mono"'), document.fonts.load('500 40px "JetBrains Mono"'), document.fonts.load('700 40px "JetBrains Mono"')]).catch(() => {}) : null,
  ]);
  buildPages(); S.dirty = true;
  canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Interactive 3D retro handheld console. Use the section buttons, menu, or arrow keys to explore Shreyash Litoria\u2019s portfolio.');
  for (const [k, im] of await pagesP) if (im) { imgs[k] = im; PAGES[k] = { links: (CONFIG.pageLinks[k] || []) }; }
  const root = gltf.scene; scene.add(root);
  // export artefacts: lightbulb key carries a stray rotation that flings it off the console
  const bulb = root.getObjectByName('a_day_in_my_life'); if (bulb) bulb.quaternion.identity();
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = true;
    const m = o.material;
    if (m && m.name === 'Clouds_SG') { o.material = new THREE.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 1, emissive: 0x9aa3b0, emissiveIntensity: 0.35 }); o.castShadow = false; }
    if (m && m.name === 'Material') { o.castShadow = false; o.receiveShadow = false; o.visible = false; }   // old flat sky plane: replaced by the sky sphere below
    if (m && m.name === 'rock.001') { m.color = new THREE.Color(0.95, 0.7, 0.38); m.envMapIntensity = 0.3; m.emissive = new THREE.Color(0x3a2a14); m.emissiveIntensity = 0.55; addRockDetail(m); }
    if (m && m.name === 'wood_table') { m.envMapIntensity = 0.2; m.roughness = 1; m.emissive = new THREE.Color(0x2a1b12); m.emissiveIntensity = 1; m.color.setScalar(0.92); }   // lifts the darks / tames streaks: floor supports the console
    if (m && (m.name === 'Sofa3.001' || m.name === 'Cushions3.001')) { m.color.lerp(new THREE.Color(0x9fd0e8), 0.12); }                                  // distant hills: softer contrast (atmospheric perspective)                 // keep the floor matte so it doesn't compete with the console
    if (m && /^LEGO Light-Aqua/.test(m.name)) { m.roughness = KEY_ROUGH[m.name] ?? 0.36; m.envMapIntensity = 0.7; }
    if (m && m.name === 'Material.012') { m.roughness = 0.58; }       // tactile plastic keys, softer hot-spots
    if (m && m.map) m.map.anisotropy = 8;
  });
  // --- new table: replaces the old wooden slab (same top height + footprint, so rocks / grass / stand stay grounded)
  root.updateMatrixWorld(true);
  try {
    let oldTable = null; root.traverse((o) => { if (o.isMesh && o.material && o.material.name === 'wood_table') oldTable = o; });
    const tj = await getJSON('models/table.json');
    const tg = await loader.parseAsync(await b64buf(tj.glb), '');
    if (oldTable) {
      const ob = new THREE.Box3().setFromObject(oldTable), oc = ob.getCenter(new THREE.Vector3()), os = ob.getSize(new THREE.Vector3());
      oldTable.visible = false; oldTable.castShadow = false; oldTable.receiveShadow = false; root.userData.tableTop = ob.max.y;
      const tb = tg.scene, lb = new THREE.Box3().setFromObject(tb), lc = lb.getCenter(new THREE.Vector3());
      const sc = TABLE_FIT.size / Math.max(lb.max.x - lb.min.x, lb.max.z - lb.min.z);       // square plank top: scale to the footprint
      tb.scale.setScalar(sc);
      tb.position.set(TABLE_FIT.cx - lc.x * sc, ob.max.y - lb.max.y * sc, TABLE_FIT.cz - lc.z * sc);   // top surface = old table top
      tb.traverse((o) => {
        if (!o.isMesh) return; o.castShadow = true; o.receiveShadow = true;
        const m = o.material; if (!m) return;
        m.envMapIntensity = 0.3; m.roughness = 1; m.metalness = 0;
        m.color = new THREE.Color(1.5, 1.2, 0.95); m.emissive = new THREE.Color(0x4a2410); m.emissiveIntensity = 0.32;   // lifts the very dark wood so it sits with the warm rocks
        const an = renderer.capabilities.getMaxAnisotropy();
        for (const k of ['map', 'normalMap', 'roughnessMap', 'aoMap']) if (m[k]) { m[k].anisotropy = an; m[k].needsUpdate = true; }
        if (m.normalMap) m.normalScale.set(1.4, 1.4);   // crisper plank grain / bevels at the full 2048 maps
      });
      root.add(tb); root.userData.table = tb;
    }
  } catch (e) { console.warn('table swap failed, keeping original', e); }
  if (isMobile) try { shrinkMaterialMaps(root, 1024); } catch (e) { console.warn('texture shrink skipped', e); }
  // --- painted sky: equirectangular panorama on a camera-following sphere, drawn behind everything
  try {
    const st = await skyP; if (isMobile) shrinkTex(st, 2048); st.colorSpace = THREE.SRGBColorSpace; st.mapping = THREE.UVMapping; st.anisotropy = renderer.capabilities.getMaxAnisotropy(); st.minFilter = THREE.LinearMipmapLinearFilter; st.generateMipmaps = true;
    skyBox = new THREE.Mesh(new THREE.SphereGeometry(900, 64, 32), new THREE.MeshBasicMaterial({ map: st, side: THREE.BackSide, depthWrite: false, depthTest: false, toneMapped: false, fog: false }));
    skyBox.renderOrder = -1000; skyBox.frustumCulled = false; skyBox.rotation.y = SKYBOX.yaw; scene.add(skyBox);
  } catch (e) { console.warn('sky failed', e); }
  await loadRocks(loader, root, root.userData.tableTop ?? -0.48);
  try { addContactAO(root); } catch (e) { console.warn('ao failed', e); }
  repairConsole(root);
  root.updateMatrixWorld(true);
  buildSky(root); buildStars(); buildTrail(); buildLeaves();
  for (const name of Object.keys(CONFIG.keys)) {
    const o = root.getObjectByName(name); if (!o) { console.warn('missing key', name); continue; }
    keyObjs[name] = o; keyState[name] = { home: o.position.clone(), off: 0, press: 0, hv: 0, mats: [] };
    o.traverse((c) => { if (c.isMesh && c.material && /^(LEGO|Material\.012)/.test(c.material.name) && !keyState[name].mats.includes(c.material)) { c.material.emissive = new THREE.Color(0); keyState[name].mats.push(c.material); } });
  }
  // knob: re-pivot so it spins around its own axis
  const k = root.getObjectByName('knob_for_music');
  if (k) {
    const box = new THREE.Box3().setFromObject(k), c = box.getCenter(new THREE.Vector3());
    knobPivot = new THREE.Group(); knobPivot.position.copy(c); root.add(knobPivot); knobPivot.attach(k); knob = k;
  }
  buildConsoleRig(root); screenHomeY = screenMesh.position.y;
  buildContact(root);
  buildKeyNav(root);
  buildDialHint();
  setProgress(100);
  setTimeout(() => $('#loader').classList.add('done'), 350);
  if (location.hash.length > 2) setTimeout(() => applyRoute(location.hash), 600);
  jcache.clear();                                                                       // release the decoded model strings (several MB)
  renderer.setAnimationLoop(tick);
  if (innerWidth >= 900 && innerWidth / innerHeight > 1.2) (window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 2500 }) : (f) => setTimeout(f, 1200))(() => loadPlane(loader));     // airplane accent: wide screens only, fetched after the scene is interactive
  document.addEventListener('visibilitychange', () => { if (document.hidden) document.querySelectorAll('#gal video').forEach((v) => v.pause()); if (document.hidden) renderer.setAnimationLoop(null); else { last = performance.now(); renderer.setAnimationLoop(tick); } });
}






/* ------------------------------------------------------------------ dial hint: slim rotating arrows that show how to turn the dial */
let dialHint = null, dialHintDone = false;
function buildDialHint() {
  if (!knob || !knobPivot) return;
  const n = SCREEN.n, u = SCREEN.u, v = SCREEN.v, b = new THREE.Box3().setFromObject(knob), c = knobPivot.position;
  let tmax = -1e9, umin = 1e9, umax = -1e9, vmin = 1e9, vmax = -1e9;
  for (let i = 0; i < 8; i++) { const p = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z); tmax = Math.max(tmax, p.dot(n)); umin = Math.min(umin, p.dot(u)); umax = Math.max(umax, p.dot(u)); vmin = Math.min(vmin, p.dot(v)); vmax = Math.max(vmax, p.dot(v)); }
  const R = Math.min(umax - umin, vmax - vmin) / 2;
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d');
  g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  const r = 192, span = 1.8;                                                  // two thin arcs with small open arrowheads (anticlockwise = scroll forward)
  for (const a0 of [0.35, 0.35 + Math.PI]) {
    const a1 = a0 - span; g.beginPath(); g.arc(256, 256, r, a0, a1, true); g.stroke();
    const px = 256 + Math.cos(a1) * r, py = 256 + Math.sin(a1) * r, tx = Math.sin(a1), ty = -Math.cos(a1), L = 26;
    for (const sgn of [-1, 1]) { const ang = sgn * 0.55, bx = -(tx * Math.cos(ang) - ty * Math.sin(ang)), by = -(tx * Math.sin(ang) + ty * Math.cos(ang)); g.beginPath(); g.moveTo(px, py); g.lineTo(px + bx * L, py + by * L); g.stroke(); }
  }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  // printed into the dial: same lit material family as the dial face, just a deeper shade of its own green
  let face = null; knob.traverse((o) => { if (o.isMesh && o.material && o.material.name === 'Material.006') face = o.material; });
  const col = face ? face.color.clone().multiplyScalar(0.5) : new THREE.Color(0x0c6a1a);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(R * 2 * 0.98, R * 2 * 0.98), new THREE.MeshStandardMaterial({ map: tex, color: col, transparent: true, opacity: 0.85, roughness: 0.55, metalness: 0, envMapIntensity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.renderOrder = 3; m.raycast = () => {}; m.castShadow = false; m.receiveShadow = false;
  // centre on the actual top face (vertices within a hair of the top), not the whole knob's bounding box
  // orient and place from the dial face's own cap normals (the dial axis need not match the screen normal)
  knob.updateWorldMatrix(true, true);
  const cap = [], nrm = new THREE.Vector3(), _p = new THREE.Vector3(), _n = new THREE.Vector3();
  knob.traverse((o) => { if (!o.isMesh || (face && o.material !== face) || !o.geometry.attributes.normal) return; const pa = o.geometry.attributes.position, na = o.geometry.attributes.normal, nm = new THREE.Matrix3().getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < pa.count; i++) { _n.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); if (_n.dot(n) > 0.8) { cap.push(_p.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld).clone()); nrm.add(_n); } } });
  let axis = n.clone(), ctr = c.clone().addScaledVector(n, tmax - c.dot(n));
  if (cap.length > 8) { axis = nrm.normalize(); ctr = cap.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / cap.length); }
  const ax = u.clone().addScaledVector(axis, -u.dot(axis)).normalize(), ay = new THREE.Vector3().crossVectors(axis, ax);
  m.position.copy(ctr).addScaledVector(axis, 0.035);
  m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ax, ay, axis));
  scene.add(m); knobPivot.attach(m); dialHint = m;                                                // child of the dial: turns with it
}
function updateDialHint(dt) {
  if (!dialHint || REDUCE || dialHintDone || S.on || A.tT > 0.02) return;
  knobSpin += dt * 0.5;                                                          // the dial itself turns slowly on the landing view, showing how to use it
}

/* ------------------------------------------------------------------ key labels, tooltips, keyboard access */
const tip = $('#tip'), keynav = $('#keynav'), keyBtns = {}, keyAnchor = {};
const backBtn = $('#back'); backBtn.inert = true;
backBtn.addEventListener('click', () => { ensureAudio(); sfx.click(); go('home'); canvas.focus && canvas.focus(); });
let focusKey = null;
const _tv = new THREE.Vector3();
function buildKeyNav(root) {
  root.updateMatrixWorld(true);
  for (const name of Object.keys(keyObjs)) {
    keyAnchor[name] = new THREE.Box3().setFromObject(keyObjs[name]).getCenter(new THREE.Vector3());
    const b = document.createElement('button'); b.type = 'button'; b.className = 'keyproxy';
    b.setAttribute('aria-label', 'Open ' + (CONFIG.labels[name] || name));
    b.addEventListener('focus', () => { focusKey = name; });
    b.addEventListener('blur', () => { if (focusKey === name) focusKey = null; });
    b.addEventListener('click', () => { ensureAudio(); keyState[name].press = 1; sfx.click(); navigate(CONFIG.keys[name] || 'about'); });
    keynav.appendChild(b); keyBtns[name] = b;
  }
  if (knobPivot) {                                           // the dial is keyboard-operable too: arrows choose, Enter / Space opens
    const b = document.createElement('button'); b.type = 'button'; b.className = 'keyproxy knobproxy';
    b.setAttribute('aria-label', 'Section dial. Use the arrow keys to choose a section, Enter to open it');
    b.addEventListener('focus', () => { focusKey = 'knob'; S.dirty = true; }); b.addEventListener('blur', () => { if (focusKey === 'knob') focusKey = null; S.dirty = true; });
    b.addEventListener('keydown', (e) => {
      const k = e.key; if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); dialStep(1); } else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); dialStep(-1); }
    });
    b.addEventListener('click', () => dialConfirm());
    keynav.appendChild(b); keyBtns.knob = b; keyAnchor.knob = knobPivot.position;
  }
}
function updateKeyNav() {
  const show = (hoverKey || focusKey) && !document.body.classList.contains('gal-open'), nm = hoverKey || focusKey;
  for (const [name, b] of Object.entries(keyBtns)) {
    _tv.copy(keyAnchor[name]).project(camera);
    const px = (_tv.x * 0.5 + 0.5) * innerWidth, py = (-_tv.y * 0.5 + 0.5) * innerHeight;
    const hs = (b.offsetWidth || 56) / 2; b.style.transform = `translate(${px - hs}px, ${py - hs}px)`; b.dataset.px = px; b.dataset.py = py;
  }
  if (!show) { tip.classList.remove('on'); return; }
  const label = CONFIG.labels[nm] || nm; if (tip.textContent !== label) tip.textContent = label;
  let px, py;
  if (nm === 'knob' && knobPivot) { _tv.copy(knobPivot.position).project(camera); px = (_tv.x * 0.5 + 0.5) * innerWidth; py = (-_tv.y * 0.5 + 0.5) * innerHeight - 56; }
  else { const b = keyBtns[nm]; px = +b.dataset.px; py = +b.dataset.py - 58; }
  const w = tip.offsetWidth || 120; px = Math.max(w / 2 + 10, Math.min(innerWidth - w / 2 - 10, px));
  tip.style.transform = `translate(${px}px, ${py}px) translate(-50%, -100%)`; tip.classList.add('on');
}

/* ------------------------------------------------------------------ contact shadows + soft AO decals */
function softTex(kind) {                       // 'round' | 'rect' : black with a feathered alpha
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.filter = 'blur(9px)'; g.fillStyle = '#000';
  if (kind === 'round') { g.beginPath(); g.arc(64, 64, 38, 0, 7); g.fill(); } else { g.beginPath(); g.roundRect(24, 24, 80, 80, 20); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function buildContact(root) {
  const texR = softTex('round'), texS = softTex('rect');
  const mk = (tex, w, h, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, toneMapped: false, color: 0x1a0f05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.renderOrder = 1; m.raycast = () => {}; return m; };
  // 1. grounded: soft shadow under the mint stand, on the wooden platform
  let stand = null; root.traverse((o) => { if (o.isMesh && o.material && o.material.name === 'Material.010') stand = o; });
  if (stand) {
    const b = new THREE.Box3().setFromObject(stand), c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3());
    const g = mk(texS, sz.x * 1.7, sz.z * 1.7, 0.5); g.rotation.x = -Math.PI / 2; g.position.set(c.x, b.min.y + 0.04, c.z); scene.add(g);
    const g2 = mk(texR, sz.x * 1.15, sz.z * 1.15, 0.35); g2.rotation.x = -Math.PI / 2; g2.position.set(c.x, b.min.y + 0.05, c.z); scene.add(g2);
  }
  // 2. AO halos on the console face around each key and the dial
  const n = SCREEN.n, u = SCREEN.u, v = SCREEN.v;
  const halo = (obj, k, op, round) => {
    const b = new THREE.Box3().setFromObject(obj), c = b.getCenter(new THREE.Vector3()); let tmin = 1e9, tmax = -1e9, umin = 1e9, umax = -1e9, vmin = 1e9, vmax = -1e9;
    for (let i = 0; i < 8; i++) { const p = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z); const dn = p.dot(n), du = p.dot(u), dv = p.dot(v); tmin = Math.min(tmin, dn); tmax = Math.max(tmax, dn); umin = Math.min(umin, du); umax = Math.max(umax, du); vmin = Math.min(vmin, dv); vmax = Math.max(vmax, dv); }
    const w = (umax - umin) * k, h = (vmax - vmin) * k, d = round ? Math.max(w, h) : 0;
    const m = mk(round ? texR : texS, round ? d : w, round ? d : h, op);
    const cen = c.clone().addScaledVector(n, tmin + (tmax - tmin) * 0.3 - c.dot(n));
    m.position.copy(cen); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, v, n)); scene.add(m); return m;
  };
  for (const name of Object.keys(keyObjs)) halo(keyObjs[name], 1.5, 0.42, false);
  if (knob) halo(knob, 1.45, 0.4, true);
}

/* ------------------------------------------------------------------ illustrations gallery (pop-up UI screens) */
const BOX = (x, y, w, h) => ({ x: x - 0.0012, y: y - 0.0008, w: w + 0.0024, h: h + 0.0016 });   // slot rectangles as fractions of the card (a hair oversize so no white edge shows)
const SLOT_TOP = BOX(0.0680, 0.1709, 0.8639, 0.2996), SLOT_BOT = BOX(0.0697, 0.5294, 0.8639, 0.2996);
const GALS = {
  illus: { count: 7, dir: 'pages/illus/', ext: '.webp', label: 'Digital illustrations', item: 'Illustration', slots: {} },
  works: { count: 9, dir: 'pages/works/', ext: '.webp', label: '3D works', item: '3D works screen', slots: {
    6: [{ type: 'video', src: 'videos/stylized', poster: 'videos/stylized.jpg', box: SLOT_BOT, label: 'Stylized night scene animation' }],
    8: [{ type: 'video', src: 'videos/blackhole', poster: 'videos/blackhole.jpg', box: SLOT_TOP, label: 'Black hole animation render' },
        { type: 'video', src: 'videos/donut', poster: 'videos/donut.jpg', box: SLOT_BOT, label: 'Abstract donut animation render' }],
    9: [{ type: 'image', src: 'pages/works/cube.webp', box: SLOT_TOP, label: 'Abstract cube render' }],
  } },
};
let GAL = GALS.illus;
const galEl = $('#gal'), galImg = $('#gal-img'), galNext = $('#gal-next'), galPrev = $('#gal-prev'), galStage = $('#gal-stage'), galSlots = $('#gal-slots');
let galKind = 'illus', galOpen = false, galIdx = 0, galBusy = false, galLast = null;
let galCache = [];
function galPreload(i) { if (i < 0 || i >= GAL.count || galCache[i]) return; const im = new Image(); im.src = GAL.dir + (i + 1) + GAL.ext; galCache[i] = im; }
function galClearSlots() { galSlots.querySelectorAll('video').forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); }); galSlots.textContent = ''; }
let galFirstVid = true;
function galBuildSlots(n) {                      // video / image windows that sit inside the empty boxes of a screen; media loads only while that screen is showing
  galClearSlots(); galFirstVid = true;
  for (const sl of (GAL.slots[n] || [])) {
    const wrap = document.createElement('div'); wrap.className = 'gal-slot'; const b = sl.box;
    Object.assign(wrap.style, { left: b.x * 100 + '%', top: b.y * 100 + '%', width: b.w * 100 + '%', height: b.h * 100 + '%' });
    if (sl.type === 'video') {
      const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = galFirstVid ? 'metadata' : 'none'; v.poster = sl.poster; v.setAttribute('aria-label', sl.label + ' (video)'); v.tabIndex = 0;
      v.src = sl.src + (v.canPlayType('video/mp4; codecs="avc1.4D401F"') ? '.mp4' : '.webm');     // mp4 where supported, webm (VP9) otherwise
      const isFirst = galFirstVid; galFirstVid = false;                                      // thumbnail-first: only the top video autoplays; the others show their poster until activated
      if (REDUCE) v.controls = true; else if (isFirst) { const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); }; v.addEventListener('loadeddata', go, { once: true }); go(); }
      v.addEventListener('play', () => { galSlots.querySelectorAll('video').forEach((o) => { if (o !== v && !o.paused) o.pause(); }); });      // one video at a time
      if ('IntersectionObserver' in window) new IntersectionObserver((en) => { if (!en[0].isIntersecting && !v.paused) v.pause(); }, { threshold: 0.2 }).observe(v);
      const toggle = () => { if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); };
      v.addEventListener('click', (e) => { e.stopPropagation(); if (!REDUCE) toggle(); });
      v.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !REDUCE) { e.preventDefault(); e.stopPropagation(); toggle(); } });
      wrap.appendChild(v);
    } else { const im = new Image(); im.src = sl.src; im.alt = sl.label; im.draggable = false; wrap.appendChild(im); }
    galSlots.appendChild(wrap);
  }
}
function galShow(i, dir) {
  i = Math.max(0, Math.min(GAL.count - 1, i)); galIdx = i; if (galOpen) pushRoute('#/' + (galKind === 'works' ? '3d' : 'illustrations') + '/' + (i + 1), false, true); galPreload(i); galPreload(i + 1); galPreload(i - 1);
  const apply = () => { galImg.src = GAL.dir + (i + 1) + GAL.ext; galImg.alt = GAL.item + ' ' + (i + 1) + ' of ' + GAL.count; galPrev.hidden = i === 0; galNext.hidden = i === GAL.count - 1; galBuildSlots(i + 1); };
  if (!dir) { apply(); return; }
  galBusy = true; galClearSlots(); galStage.style.setProperty('--sx', (dir * -40) + 'px'); galStage.classList.add('out');
  setTimeout(() => { apply(); galStage.style.setProperty('--sx', (dir * 40) + 'px'); galStage.classList.remove('out'); galStage.classList.add('pre'); void galStage.offsetWidth; galStage.classList.remove('pre'); galBusy = false; }, 160);
}
function openGallery(i = 0, kind = 'illus') {
  GAL = GALS[kind] || GALS.illus; galCache = []; galEl.setAttribute('aria-label', GAL.label);
  galLast = document.activeElement; galOpen = true; galEl.classList.add('open'); galEl.setAttribute('aria-hidden', 'false'); galShow(i); document.body.classList.add('gal-open'); setBgInert(true); S.hoverLink = null; galKind = kind; pushRoute('#/' + (kind === 'works' ? '3d' : 'illustrations') + '/' + (i + 1)); setTimeout(() => $('#gal-close').focus({ preventScroll: true }), 60);
}
function closeGallery() { setBgInert(false); if (galOpen) pushRoute('#/' + (galKind === 'works' ? '3d' : 'illustrations')); galClearSlots(); if (galLast && galLast.focus) galLast.focus({ preventScroll: true }); galOpen = false; galEl.classList.remove('open'); galEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('gal-open'); }
const galGo = (d) => { if (!galOpen || galBusy) return; const n = galIdx + d; if (n < 0 || n >= GAL.count) return; sfx.click(); galShow(n, d); };
galNext.addEventListener('click', (e) => { e.stopPropagation(); galGo(1); });
galPrev.addEventListener('click', (e) => { e.stopPropagation(); galGo(-1); });
$('#gal-close').addEventListener('click', (e) => { e.stopPropagation(); sfx.click(); closeGallery(); });
galEl.addEventListener('click', (e) => { if (e.target === galEl) closeGallery(); });
galEl.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); }, { passive: false });
addEventListener('keydown', (e) => {
  if (!galOpen) return;
  if (e.key === 'Escape') closeGallery(); else if (e.key === 'ArrowRight') galGo(1); else if (e.key === 'ArrowLeft') galGo(-1);
});
let galX = null;
galEl.addEventListener('touchstart', (e) => { galX = e.touches[0].clientX; }, { passive: true });
galEl.addEventListener('touchend', (e) => { if (galX == null) return; const dx = e.changedTouches[0].clientX - galX; galX = null; if (Math.abs(dx) > 45) galGo(dx < 0 ? 1 : -1); });

/* ------------------------------------------------------------------ phase 5: UX case studies + routing */
/* Case-study content comes from the owner's PDFs (source: content/cases.json); nothing here is invented. */
const CASES = [{"id":"vr-cpr","title":"VR CPR Training Experience","tag":"VR · EDUCATIONAL TECHNOLOGY","meta":["B.Des 2022–26, JK Lakshmipat University","Tools: Unity, Blender, Figma"],"link":{"label":"OPEN PROTOTYPE VIDEO FOLDER ↗","href":"https://drive.google.com/drive/folders/1j8C4xS2acSKDWe-hdL193atSHt1iYecp?usp=drive_link"},"sections":{"intro":{"p":["An immersive learning experience that turns CPR awareness into interactive, hands-on practice for students through Virtual Reality. It is made for students who find text boring, to make the curriculum more interesting and to make immersion part of the learning.","Why Basic CPR Awareness: in 10th standard, at a state-level sports event, I watched a swimmer collapse near the end of a race and saw chest compressions given for the first time. Later my school introduced the fundamentals of Basic CPR Awareness, which sparked my curiosity about first aid and made me want to make this knowledge more accessible and engaging.","The goal is not to train children as medical professionals. It is to introduce emergency awareness, reduce panic, build confidence and teach basic response behaviour."],"img":[["vr/01","Project cover"]]},"problem":{"p":["Learners are taught first aid and Basic CPR Awareness through traditional classroom methods, but rarely get to experience and practise emergency response in realistic situations. That gap between theory and practice can lead to hesitation, confusion and a lack of confidence at critical moments.","Problem statement: “From Knowing to Doing: Enhancing First-Aid and CPR Preparedness Through Immersive Learning.”","How-might-we questions explored:"],"b":["Transform first-aid learning from passive reading into an active, experiential experience.","Help learners retain emergency response procedures beyond the classroom.","Help learners feel more confident when faced with an emergency.","Reduce panic and hesitation through simulated practice.","Use VR to safely simulate emergencies that are hard to recreate in a classroom."],"img":[["vr/27","Problem statement"],["vr/26","How-might-we questions"]]},"research":{"p":["Secondary research: my slide cites “only 7.0% of respondents demonstrated awareness of basic CPR procedures”, alongside newspaper and journal articles on CPR awareness in India (for example IAP-CPR awareness sessions at AIIMS Bhopal and national CPR training figures).","Curriculum: Basic CPR Awareness is one topic among 20 in the NCERT “Safety and First Aid” chapter (7 pages of text and 1 page of assessment, around 4,500 words and 4 images).","Primary research: interviews on 30 May and 1 June 2026 with a school teacher (Science & Health Education, Grades 8–10, Delhi), Class 8 students (13–15 years, Delhi) and a parent of a Class 7 child (Delhi NCR)."],"q":["“Practical is everything… You need muscle memory, you need to feel the resistance.” — Teacher","“The book doesn't really explain that in a way that makes sense to me, I just do it to get myself pass.” — Student","“If I want to teach my child to swim, I don't give them a book about swimming. They need to get in the water and actually practice.” — Parent"],"b":["Teachers: the textbook lacks practical application and confidence-building; students can pass written tests but lack muscle memory and confidence.","Students: very little retention, textbook fatigue, no hands-on practice, and fear of failure, embarrassment and freezing in a real emergency.","Parents: unsure what their child is actually learning, doubt the child would act in an emergency, and worry about confidence under pressure."],"img":[["vr/05","Secondary research"],["vr/19","Teacher interview"],["vr/20","Student interview"],["vr/21","Parent interview"],["vr/22","Stakeholder mapping"]]},"approach":{"p":["I followed the Double Diamond. Discover: why Basic CPR Awareness, secondary research, competitor analysis and press/web research. Define: user journey, user goals and stakeholder mapping. Develop: problem statement, how-might-we questions, mood board, ideation and UX flow. Deliver: the VR application and user testing.","Competitor analysis compared a CPR and first-aid mobile app (trusted content, mostly 2-D), Lifesaver VR (realistic scenarios, limited experimental simulations), Body Interact (high realism but for medical professionals) and Oxford Medical Simulations (advanced but expensive, professional audience). The opportunity: hands-on immersive learning that is simple enough for school students.","Tools: Nano Banana Pro for mood-board and storyboard images, Claude Max for data sorting and insight refinement, Blender to recreate the vision for Unity, Unity to develop the application, and Figma for file sorting."],"img":[["vr/29","Competitor analysis"],["vr/30","Information architecture"]]},"explore":{"p":["Low-fidelity layouts established an approved layout for all UI screens. A design system followed: Poppins and Inter typography, simple line icons, and colour roles for stability, alerts, success and highlights.","High-fidelity iterations explored identifying the xiphisternal line, a ‘Before we begin’ calibration step, and the compression practice screen where a graph and waves form for a set number of compressions and a white line shows that time is up."],"img":[["vr/31","Low-fidelity layouts"],["vr/32","Design system"],["vr/33","High-fidelity — iteration 1"],["vr/34","Iteration 2"],["vr/35","Iteration 3.2"]]},"outcome":{"p":["The result is a VR application developed in Unity: calibrate the device and mannequin, practise compressions with live graph and wave feedback, and earn a ‘CPR Awareness Badge’ on completion. The prototype video is linked below.","User testing is listed in the method, but no test results are documented, so none are reported here."],"img":[["vr/36","Visualisation of iteration 1"],["vr/37","Visualisation of iteration 3"]]}}},{"id":"jk-tyre","title":"JK Tyre — Total Control, Systems Design","tag":"SYSTEMS DESIGN · TEAM PROJECT","meta":["B.Des Semester 7, Institute of Design, JK Lakshmipat University, Jaipur","Team: Anannay Namdeo, Hemang Bharadwaj, Kedar Mulay, Riddhi Rajawat, Shivesh Vijay, Shreyash Litoria"],"sections":{"intro":{"p":["A design intervention on the systems, structures, processes and cultures at the Raghupati Singhania Centre of Excellence (RPSCoE), Mysore, JK Tyre's Global Technology Centre inaugurated in 2018.","The project studies the social and cultural systems of RPSCoE: mapping people, processes and environments with their dependencies and feedbacks, then proposing concepts for systemic improvement."],"img":[["jk/01","Project cover"],["jk/05","RPSCoE, Mysore"]]},"problem":{"p":["Objective: understand how the centre's people, processes and culture interact, and find leverage points for change.","Scope: our observations centred on HASETRI, the Product Development Centre (PDC) and the HR department, with a focus on the human element and organisational culture. Research was conducted under guided supervision and is limited to the information shared with us."]},"research":{"p":["An 11-day immersion at RPSCoE: observation, conversations and lived experiences. We mapped the organisational structure, the two bodies at work (PDC for tyre design and development; HASETRI for materials and compound research, testing and benchmarking) and the process of developing a new tyre.","Six systemic trends emerged:"],"b":["Employee engagement activities fluctuate and their value is not measured.","The innovation and patent culture has not reached every employee.","Employees follow instructions without seeing the bigger picture, so work becomes mechanical.","Training is well planned, but skills gained are not reflected in career growth.","HASETRI and PDC are deeply intertwined, yet their interactions remain strained.","A legacy-driven culture with rigid SOPs resists new ways of working."],"img":[["jk/06","Immersion"],["jk/09","Organisational structure"],["jk/12","Process of developing a new tyre"],["jk/14","Systemic trend: engagement activities"],["jk/16","Systemic trend: ownership of work"],["jk/18","Systemic trend: HASETRI and PDC"]]},"approach":{"p":["From the trends we defined four areas of opportunity and turned each into ‘how might we’ questions: Motivation & Morale of Employees, The Innovation Culture, Relations between PDC & HASETRI, and Employee Engagement & Participation."],"img":[["jk/21","Areas of opportunity"]]},"explore":{"p":["Seven core concepts, each documented with how it fits the system, artefacts and policy changes, who benefits, impact and risks with mitigations:"],"b":["Purpose-Linked Visibility Mapping System — shows why a task matters, who it depends on and who it affects.","Impact Prototyping Sessions.","Innovation Blueprints integrated into daily workflows — a small ‘innovation section’ in routine documents.","Outcome-Driven Innovation Tracks.","Joint Alignment & Translation Cell (JATC) with Embedded Ambassadors between PDC and HASETRI.","Engagement Intelligence Dashboard — quick pre/post check-ins on engagement activities.","Employee Engagement Activity Schedule — protected quarterly engagement windows.","Supplementary concepts: Collective Story & Resolution Forums, HOD for a Day, and an In-House Well-Being Therapist."],"img":[["jk/24","Concept 1"],["jk/31","Concept 2"],["jk/56","Concept 5 (JATC)"],["jk/65","Concept 6"],["jk/72","Concept 7"]]},"outcome":{"p":["The outcome is a set of system-level concepts plus policy-level recommendations in each of the four areas, for example a Mandatory Context Inclusion Policy, an Experimentation Protocol, a Joint Alignment Governance Policy and a Quarterly Engagement Time Allocation Policy.","This was a proposal-stage study; the document does not report implementation results."],"img":[["jk/84","Policy-level recommendations"]]}}},{"id":"aqi","title":"Managing Dust Allergies with IoT Solutions","tag":"IoT · RESEARCH-LED DESIGN","meta":["Design project: AQI monitoring device + application"],"sections":{"intro":{"p":["An IoT system to help people manage dust allergies at home and in institutions: indoor and outdoor air-quality sensors, automated windows with HEPA filtration, and a companion app.","Context from the research: 69% of Indian homes reported at least one person with dust-related health issues; one study found 80.3% of people tested were allergic to dust mites; and at least 45% of young people with asthma are allergic to house dust mites (as cited in the project)."],"img":[["aqi/01","Project cover"]]},"problem":{"p":["Problem statement: “In our increasingly urbanized and polluted environments, how can we develop a system that seamlessly integrates into homes and institutions to effectively prevent dust and allergens, maintain optimal ventilation, and ensure air quality, all while being low-maintenance, and minimally invasive to daily life and comfort?”","Design gaps identified:"],"b":["Inefficient ventilation system","Cleaning of out-of-bound areas","Comfort vs. prevention dilemma","Social embarrassment","Physical and cognitive exhaustion due to allergy flare-ups"],"img":[["aqi/16","Problem statement"]]},"research":{"p":["Four strands: a literature review (dust allergy, allergens, dust mites, indoor and outdoor pollution, existing IoT solutions), quantitative research (questionnaires and surveys on triggers and reactions), qualitative research (interviews on personal triggers, challenges and emotional and professional impact) and interpretation into insights.","Survey findings: 53% of users tend to have flare-ups early in the morning; 72% agreed that allergy negatively affects their social and professional interactions; wearing masks, taking medication and avoiding triggers were the most common ways of coping."],"q":["“There was some construction work going on outside my office… whenever someone opens any windows for ventilation, I used to start sneezing like anything and couldn't work for the rest of the day.”","“At work — the design workplaces are very dusty and the exposure is pretty much unavoidable.”"],"b":["Sorting rarely used items such as wardrobes or old books disturbs settled dust and triggers immediate reactions.","Many people wish to control how dust enters and accumulates in their homes.","Dust gathers in rarely accessed indoor areas that are not part of regular cleaning.","People feel embarrassed about their allergies in formal conversations, and flare-ups compromise both physical and cognitive tasks."],"img":[["aqi/04","When flare-ups happen"],["aqi/05","Triggering activities"],["aqi/06","Emotional impact"],["aqi/07","Social and professional impact"],["aqi/08","Management strategies"],["aqi/14","Key insights"]]},"approach":{"p":["How-might-we questions included: how might we prevent dust getting in without giving up ventilation, how might we know how many dust particles are in the surroundings, and how might we keep indoor air quality consistently safe without active human intervention.","Ideas were sketched on paper first. The chosen direction: an automated window with a HEPA filter (HEPA filters remove at least 99.97% of particles as small as 0.3 microns, as cited) and indoor and outdoor sensors that monitor AQI and automate the window. The display was designed to resemble an air purifier so it feels familiar."],"img":[["aqi/18","Ideation sketches"],["aqi/19","Idea: automated window with HEPA filter"],["aqi/20","Indoor and outdoor sensor integration"]]},"explore":{"p":["Three scenarios were mapped: indoor healthy / outdoor polluted, indoor polluted / outdoor clean, and both polluted. A window automation circuit was prototyped.","The app uses Poppins with a warm dark palette (Davy's gray, Café noir, Night) and offers real-time indoor and outdoor AQI, auto and manual window control, a daily summary, weekly AQI trends with window open and close times, notifications with suggested tasks, and a two-step sensor set-up."],"img":[["aqi/21","Scenarios"],["aqi/22","Window automation circuit"],["aqi/24","App: real-time monitoring and control"],["aqi/25","App: trends over time"],["aqi/26","App: notifications and tasks"],["aqi/28","App screens"],["aqi/30","App screens: window states"]]},"outcome":{"p":["The result is a concept for a sensor-driven, window-automation system with a companion app, designed so people can keep ventilation without letting allergens in.","The document presents the concept and app design; it does not report test results or measured outcomes."]}}},{"id":"artevia","title":"ARTEVIA.AI","tag":"AI · AR MUSEUM COMPANION","meta":["AI-powered AR museum companion — shown with the Indian Museum as the example setting","Design system typeface: Satoshi"],"sections":{"intro":{"p":["Artevia is an AI agent for museums and places of history: a companion that helps visitors explore artifacts, ask questions and learn in more depth during their visit. The concept blends Augmented Reality with AI so users can explore artifacts deeper.","The experience is presented through the AI guide ‘The Curator’, with onboarding, a personalised home, exploration, artifact details, audio stories, quizzes and an AI chat assistant."],"img":[["artevia/07","UI screens — onboarding"]]},"problem":{"p":["Problem statement: “Museum visitors often rely on limited exhibit descriptions, which may not provide the depth of information required to fully understand the historical, cultural, or artistic significance of an artifact. As a result, visitors seeking a more engaging and personalized learning experience are left without accessible, context-rich information during their museum journey.”","Key goal: “To transform traditional museum visits into immersive, AI-powered learning experiences by providing visitors with personalized, context-rich insights that extend beyond the limitations of static exhibit information.”"],"img":[["artevia/02","Problem statement"],["artevia/03","Key goal"]]},"research":{"p":["Secondary research, drawn from published studies on AI guides and AR in museums. My own primary research (interviews, observation) is still to be added.","Six insights I took from the literature:"],"b":["Ground answers in approved sources. The best-evidenced deployment, a guide at Sanxingdui Museum in China tested on 69,550 real visitor questions, reported 95.6% correct answers and was grounded in a knowledge graph to limit invented answers (scoping review of 28 works, 2025–26).","Accuracy and creativity pull against each other. In a blind expert rating of three frontier models answering children's science-centre questions, more surprising answers tended to score lower on accuracy and clarity (arXiv 2412.05200). Keep facts and storytelling visibly separate.","The AI speaks with the institution's voice, and trust is fragile. The review frames it as “accuracy becomes a question of authority”. Say when the agent is unsure and offer a human fallback.","Evidence that AI guides improve the visit is thin. Only 6 of 28 reviewed works had evaluations strong enough to judge effectiveness; a Stockholm chatbot study with 30 visitors found no significant difference from the museum's app. Claims need testing with real visitors.","Messy input should still work. A GPT-4o gallery-tour prototype handled typos, one-word queries and several languages, but was less predictable on subjective requests and gave no reasons for its picks (Vasic et al., 2024, no user study).","Simple, controllable interfaces win. In field tests of the MuseumEye AR guide (26 visitors in Leeds, 20 in Cairo), the authors recommend familiar gestures, user control of audio, a light app, and AR offered as an option. After redesign, immersion rose from 3.76 to 4.45 out of 5. Samples are small and descriptive."],"img":[["artevia/07","Onboarding: personalisation"]]},"approach":{"p":["The design follows five principles: immersive exploration, AI-driven assistance, clarity and focus, consistency, and accessibility first. A dark theme with strong hierarchy reduces cognitive load, and the purple glow adds depth.","Accessibility decisions documented in the design system: text meets WCAG AA contrast (minimum 4.5:1), touch targets are at least 44×44 px, the type scales with user settings, focus states are visible, and information is never conveyed by colour alone."],"img":[["artevia/04","Design system"]]},"explore":{"p":["The UI screens cover the visitor journey from first launch to review:","Onboarding — a splash introducing spatial audio tours, then interest and persona selection, language choice and ‘Build my tour’.","Explore — a floor map with artifact markers, a ‘My Curation’ feed grouped by gallery, curated picks with a discovery checklist, and artifact detail pages with an overview, details, stories and AI insight.","Artifact tools — an Artifact Explorer (directions, Ask AI, story, AR mode, quiz), audio stories with ‘Curator’s Voice’, and a rating screen with quick labels."],"img":[["artevia/07","Onboarding"],["artevia/05","Explore"],["artevia/06","Home: artifact explorer, rating and Curator's Voice"]]},"outcome":{"p":["The design system defines the colour system (primary purples, neutrals and semantic colours), Satoshi typography, components (buttons, cards, chips, search, AI chat bubble, sheets, bottom navigation), imagery and interaction states, on an 8-pt grid.","The AI chat assistant lets visitors ask about the selected artifact, listen to the full story, take a short quiz (with answer feedback and ‘Ask more to AI’) or ask where it was found.","These are designed UI screens; no user-testing results or measured outcomes are documented, so none are reported."],"img":[["artevia/01","AI-chat assistant"],["artevia/04","Design system"]]}}}];
const CASE_IDX = { vrcpr: 0, jktyre: 1, aqi: 2 };
const CASE_SECTIONS = [['intro', '01 · Project introduction'], ['problem', '02 · Problem & objectives'], ['research', '03 · Research & insights'], ['approach', '04 · Design approach'], ['explore', '05 · Wireframes & explorations'], ['outcome', '06 · Final solution & outcomes']];
const caseEl = $('#case'), caseBody = $('#case-body'), caseCard = caseEl.querySelector('.case-card');
let caseOpen = false, caseI = 0, caseLast = null, ovFrame = 0, shadowTick = 0;
const caseLb = $('#case-lb'), lbImg = caseLb.querySelector('img'); let lbList = [], lbI = 0;
function lbShow(i) { lbI = (i + lbList.length) % lbList.length; lbImg.src = 'pages/ux/' + lbList[lbI][0] + '.webp'; lbImg.alt = lbList[lbI][1]; $('#case-lb-cap').textContent = lbList[lbI][1] + '  ·  ' + (lbI + 1) + ' / ' + lbList.length; }
let lbFrom = null;
function lbOpen(list, i) { lbFrom = document.activeElement; caseCard.inert = true; lbList = list; caseLb.classList.add('open'); caseLb.setAttribute('aria-hidden', 'false'); lbShow(i); $('#case-lb-close').focus({ preventScroll: true }); }
function lbClose() { const wasOpen = caseLb.classList.contains('open'); caseCard.inert = false; if (wasOpen && lbFrom && lbFrom.focus && caseOpen) lbFrom.focus({ preventScroll: true }); caseLb.classList.remove('open'); caseLb.setAttribute('aria-hidden', 'true'); lbImg.removeAttribute('src'); }
$('#case-lb-close').addEventListener('click', lbClose); $('#case-lb-prev').addEventListener('click', () => lbShow(lbI - 1)); $('#case-lb-next').addEventListener('click', () => lbShow(lbI + 1));
caseLb.addEventListener('click', (e) => { if (e.target === caseLb) lbClose(); });
addEventListener('keydown', (e) => { if (!caseLb.classList.contains('open')) return; e.stopImmediatePropagation(); if (e.key === 'Escape') lbClose(); else if (e.key === 'ArrowRight') lbShow(lbI + 1); else if (e.key === 'ArrowLeft') lbShow(lbI - 1); }, true);
function caseRender(i) {
  const c = CASES[i]; caseI = i;
  $('#case-title').textContent = c.title; $('#case-tag').textContent = '01 – UX · ' + c.tag; $('#case-count').textContent = (i + 1) + ' / ' + CASES.length;
  caseBody.textContent = '';
  const el = (t, cls, txt) => { const n = document.createElement(t); if (cls) n.className = cls; if (txt) n.textContent = txt; return n; };
  const meta = el('div', 'case-meta'); for (const m of c.meta || []) meta.append(el('p', '', m)); caseBody.append(meta);
  for (const [k, label] of CASE_SECTIONS) {
    const d = c.sections[k]; if (!d) continue; const sec = el('section', d.tba ? 'tba' : ''); sec.append(el('h3', '', label));
    for (const t of d.p || []) sec.append(el('p', '', t));
    for (const t of d.q || []) sec.append(el('blockquote', '', t));
    if (d.b) { const ul = el('ul'); for (const t of d.b) ul.append(el('li', '', t)); sec.append(ul); }
    if (d.img) { const g = el('div', 'case-figs'); d.img.forEach(([f, cap], j) => { const b = el('button', 'case-fig'); b.type = 'button'; b.setAttribute('aria-label', 'View larger: ' + cap); const im = el('img'); im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.src = 'pages/ux/' + f + '.webp'; b.append(im, el('span', '', cap)); b.addEventListener('click', () => { sfx.click(); lbOpen(d.img, j); }); g.append(b); }); sec.append(g); }
    caseBody.append(sec);
  }
  if (c.link) { const a = document.createElement('a'); a.href = c.link.href; a.target = '_blank'; a.rel = 'noopener'; a.className = 'case-link'; a.textContent = c.link.label; caseBody.append(a); }
  caseBody.scrollTop = 0; $('#case-prev').disabled = i === 0; $('#case-next').disabled = i === CASES.length - 1;
}
function openCase(i) {
  const was = caseOpen; caseLast = document.activeElement; caseRender(i);
  if (!caseOpen) { caseOpen = true; caseEl.classList.add('open'); caseEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('gal-open'); setBgInert(true); S.hoverLink = null; setTimeout(() => $('#case-close').focus({ preventScroll: true }), 60); }
  pushRoute('#/ux/' + CASES[i].id, false, was);
}
function closeCase(silent) {
  if (!caseOpen) return; lbClose(); setBgInert(false); caseOpen = false; caseEl.classList.remove('open'); caseEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('gal-open');
  if (caseLast && caseLast.focus) caseLast.focus({ preventScroll: true }); if (!silent) pushRoute('#/ux');
}
const caseGo = (d) => { const n = caseI + d; if (n < 0 || n >= CASES.length) return; sfx.click(); caseRender(n); pushRoute('#/ux/' + CASES[n].id, false, true); };
$('#case-close').addEventListener('click', (e) => { e.stopPropagation(); sfx.click(); closeCase(); });
$('#case-prev').addEventListener('click', () => caseGo(-1)); $('#case-next').addEventListener('click', () => caseGo(1));
caseEl.addEventListener('click', (e) => { if (e.target === caseEl) closeCase(); });
caseEl.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
addEventListener('keydown', (e) => { if (!caseOpen) return; if (e.key === 'Escape') { e.stopPropagation(); closeCase(); } else if (e.key === 'ArrowRight') caseGo(1); else if (e.key === 'ArrowLeft') caseGo(-1); });
/* routing: #/ux, #/ux/<project>, #/music, #/illustrations[/n], #/3d[/n], #/about ; back / forward step through them */
const SLUG = { yellow: 'ux', orange: 'music', lime: 'illustrations', mint: '3d', about: 'about', contact: 'contact', experience: 'experience' };
const SLUG_KEY = { ux: 'yellow', music: 'orange', illustrations: 'lime', '3d': 'mint', about: 'about', contact: 'contact', experience: 'experience' };
function pushRoute(h, section, replace) {
  try {
    if (location.hash === h || (section && location.hash.startsWith(h + '/'))) return;
    if (h === '#/' && !location.hash) return;
    history[replace ? 'replaceState' : 'pushState'](null, '', h);
  } catch (e) { /* sandboxed frame: routing is optional */ }
}
let routeToken = 0;
function applyRoute(h) {
  const [, sec, arg] = (h || '').replace(/^#/, '').split('/'), tok = ++routeToken;
  if (!sec) { if (galOpen) closeGallery(); closeCase(true); go('home'); return; }
  const key = SLUG_KEY[sec]; if (!key) return;
  if (!(S.cur === key && S.on) && A.pending !== key) go(key);
  const wantCase = sec === 'ux' && arg ? CASES.findIndex((c) => c.id === arg) : -1, wantGal = (sec === 'illustrations' || sec === '3d') && arg ? Math.max(0, (parseInt(arg, 10) || 1) - 1) : -1;
  if (wantCase < 0) closeCase(true);
  if (wantGal < 0 && galOpen) closeGallery();
  if (wantCase < 0 && wantGal < 0) return;
  let tries = 0; const wait = () => {
    if (tok !== routeToken) return;
    if (S.cur === key && S.on && A.t > 0.95) { if (wantCase >= 0) openCase(wantCase); else openGallery(wantGal, sec === '3d' ? 'works' : 'illus'); return; }
    if (tries++ < 80) setTimeout(wait, 300);
  }; wait();
}
addEventListener('popstate', () => applyRoute(location.hash));

/* ------------------------------------------------------------------ sky: balanced clouds, one plane, a few accents */
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const skyClouds = [], skyAcc = [];
const SKY = { C0: new THREE.Vector3(186, 0.7, 76), F: new THREE.Vector3(-0.775, 0, -0.622).normalize(), TH: Math.tan(22.9 * Math.PI / 360), ASP: 16 / 9, PITCH: Math.tan(6.4 * Math.PI / 180) };
SKY.R = new THREE.Vector3().crossVectors(SKY.F, new THREE.Vector3(0, 1, 0)).normalize();
// home-camera NDC (16:9) <-> world, for placing things where they read well in the frame
const skyWorld = (d, nx, ny) => SKY.C0.clone().addScaledVector(SKY.F, d).addScaledVector(SKY.R, nx * d * SKY.TH * SKY.ASP).setY(SKY.C0.y + d * (SKY.PITCH + ny * SKY.TH));
const skyNdc = (p) => { const r = p.clone().sub(SKY.C0), d = r.dot(SKY.F); return { d, x: r.dot(SKY.R) / (d * SKY.TH * SKY.ASP), y: ((p.y - SKY.C0.y) / d - SKY.PITCH) / SKY.TH }; };
// keep-out: behind the console (screen + dial) and behind the menu / audio icons
const keepOut = (x, y, mx, my) => (x > -0.46 - mx && x < 0.42 + mx && y > -0.12 - my) || (Math.abs(x) > 0.74 - mx && y > 0.72 - my);
function buildSky(root) {
  root.updateMatrixWorld(true);
  let seed = (Date.now() & 0xffff) + 11; const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const group = new THREE.Group(); scene.add(group);
  const orig = []; root.traverse((o) => { if (o.isMesh && /^Clouds/.test(o.name)) orig.push(o); });
  const fluffy = orig.filter((o) => o.geometry.attributes.position.count >= 600);
  if (!orig.length) return;
  const near = orig[0].material, far = near.clone(); far.color.set(0xdcebf6); far.emissive.set(0x86a9c4);   // distant clouds: less contrast (atmospheric perspective)
  const placed = [];
  const reg = (m, d, l, y) => {
    const ws = new THREE.Vector3(); m.getWorldScale(ws);
    skyClouds.push({ m, d, l0: l, y0: y, ws, A: (5 + rnd() * 8) * d / 200, w: 2 * Math.PI / (90 + rnd() * 110), ph: rnd() * 6.28, bobA: 0.3 + rnd() * 0.6, bobW: 2 * Math.PI / (14 + rnd() * 14) });
  };
  const tmp = new THREE.Vector3();
  for (const m of orig) {
    m.getWorldPosition(tmp); const q = skyNdc(tmp); group.attach(m); m.castShadow = false; m.receiveShadow = false;
    if (m.geometry.attributes.position.count < 100) { m.visible = false; continue; }          // drop the tiny low-detail lumps; keep the fluffy cloud models
    if (q.d < 90 || Math.abs(q.x) > 1.6) continue;                       // behind / beside the camera: leave alone
    const ws = new THREE.Vector3(); m.getWorldScale(ws); const rx = ws.x * 1.1 / (q.d * SKY.TH * SKY.ASP), ry = ws.x * 0.8 / (q.d * SKY.TH);
    let x = q.x;
    if (keepOut(x, q.y, rx * 0.5, ry * 0.5)) {                            // adjust existing placement: shrink a little and slide it clear of the console / icons
      ws.multiplyScalar(0.8); m.scale.copy(ws);
      x = (x < -0.02 ? -1 : 1) * Math.max(Math.abs(x), 0.5 + rx * 0.9); if (Math.abs(x) < 0.5 + rx) x = Math.sign(x || 1) * (0.5 + rx);
      if (keepOut(x, q.y, rx * 0.5, ry * 0.5)) m.visible = false;
    }
    if (q.d > 200) m.material = far;
    if (m.visible) { const p = skyWorld(q.d, x, q.y); m.position.set(p.x, q.y > 5 ? tmp.y : p.y, p.z); m.updateMatrixWorld(true); placed.push({ x, y: q.y }); reg(m, q.d, (x * q.d * SKY.TH * SKY.ASP), tmp.y); }
  }
  // a handful of extra clouds in the upper corners, well spaced
  let tries = 0, added = 0; const want = 3;
  while (added < want && tries++ < 400) {
    const nx = (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.55), ny = 0.12 + rnd() * 0.78, d = 150 + rnd() * 140;
    const sc = (5 + rnd() * 8), rx = sc * 1.1 / (d * SKY.TH * SKY.ASP), ry = sc * 0.8 / (d * SKY.TH);
    if (keepOut(nx, ny, rx * 0.5, ry * 0.5)) continue;
    if (placed.some((p) => Math.hypot((p.x - nx) / 0.55, (p.y - ny) / 0.4) < 1)) continue;
    const src = fluffy[Math.floor(rnd() * fluffy.length)], m = src.clone(); m.material = d > 200 ? far : near; m.castShadow = m.receiveShadow = false; m.visible = true;
    const sws = new THREE.Vector3(); src.getWorldScale(sws); const q0 = new THREE.Quaternion(); src.getWorldQuaternion(q0);
    m.quaternion.copy(q0).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28));
    m.scale.copy(sws).multiplyScalar(sc / Math.max(sws.x, 0.001)); m.scale.y *= 0.85 + rnd() * 0.3;
    const p = skyWorld(d, nx, ny); m.position.copy(p); group.add(m); m.updateMatrixWorld(true);
    placed.push({ x: nx, y: ny }); reg(m, d, nx * d * SKY.TH * SKY.ASP, p.y); added++;
  }
  // tall screens (phones / tablets in portrait) see a lot more sky above the desktop frame: give that upper sky its own clouds (off-screen on desktop)
  { let t2 = 0, n2 = 0; const tall = [];
    while (n2 < 4 && t2++ < 600) {
      const nx = (rnd() * 2 - 1) * 0.7, ny = 1.2 + rnd() * 1.8, d = 190 + rnd() * 100;
      if (tall.some((p) => Math.hypot((p.x - nx) / 0.6, (p.y - ny) / 0.5) < 1)) continue;
      const sc = 7 + rnd() * 4, src = fluffy[Math.floor(rnd() * fluffy.length)], m = src.clone(); m.material = d > 200 ? far : near; m.castShadow = m.receiveShadow = false; m.visible = true;
      const sws = new THREE.Vector3(); src.getWorldScale(sws); const q0 = new THREE.Quaternion(); src.getWorldQuaternion(q0);
      m.quaternion.copy(q0).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28));
      m.scale.copy(sws).multiplyScalar(sc / Math.max(sws.x, 0.001)); m.scale.y *= 0.85 + rnd() * 0.3;
      const p = skyWorld(d, nx, ny); m.position.copy(p); group.add(m); m.updateMatrixWorld(true); tall.push({ x: nx, y: ny }); reg(m, d, nx * d * SKY.TH * SKY.ASP, p.y); n2++;
    } }
  // three tiny floating accents, generously spaced
  const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0, emissive: c, emissiveIntensity: 0.12 });
  const acc = (mesh, nx, ny, d, spin) => { mesh.position.copy(skyWorld(d, nx, ny)); mesh.castShadow = false; scene.add(mesh); skyAcc.push({ m: mesh, y0: mesh.position.y, ph: rnd() * 6.28, w: 2 * Math.PI / (7 + rnd() * 4), A: 0.28, spin }); };
  acc(new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 14), mat(0xf29bb8)), -0.52, 0.64, 150, 0);
  acc(new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.24, 12, 28), mat(0x8fe0c9)), -0.7, 0.85, 150, 0.15);
  { const sh = new THREE.Shape(), r1 = 1.5, r2 = 0.34; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? r2 : r1; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2 }); geo.center();
    const st = new THREE.Mesh(geo, mat(0xffd95a)); st.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(SKY.R, new THREE.Vector3(0, 1, 0), SKY.F.clone().negate())); acc(st, 0.6, 0.8, 150, 0); st.userData.sparkle = true; }
  buildShoot();
}
/* a small stylised airplane that glides gently to and fro (one leg every 4-5 s), turning nose-to-camera at each end */
let sPlane = null, sTrail = null;
const PLANE = { d: 255, xa: 0.45, xb: 0.75, y: 0.5, size: 17, th0: 0.42, pass: [6, 10], gap: [2, 7], over: 1.3 };
const _pf = new THREE.Vector3(), _pu = new THREE.Vector3(0, 1, 0);
async function loadPlane(loader) {
  try {
    const j = await getJSON('models/plane.json');
    const gltf = await loader.parseAsync(await b64buf(j.glb), ''), model = gltf.scene, drop = [];
    model.traverse((o) => {
      if (!o.isMesh) return; o.castShadow = false; o.receiveShadow = false;
      if (/^wind/.test(o.name)) { drop.push(o); return; }                                  // faint wing-tip streaks: not needed
      const m = o.material; m.envMapIntensity = 0.5; if (m.map) m.map.anisotropy = 8;
      if (m.name === 'lambert1') { m.roughness = 0.7; m.emissive = new THREE.Color(0x3a2208); m.emissiveIntensity = 0.45; }   // lifts the shadow side so it reads against the sky
      else { m.depthWrite = false; }                                                      // propeller blur discs
    });
    drop.forEach((o) => o.parent.remove(o));
    const box = new THREE.Box3().setFromObject(model), ctr = box.getCenter(new THREE.Vector3()), span = box.max.x - box.min.x;
    const holder = new THREE.Group(); model.position.sub(ctr); holder.add(model); holder.scale.setScalar(PLANE.size / span);
    const root = new THREE.Group(); root.add(holder); root.visible = false; scene.add(root);   // root: position + heading, holder: scale, nose points +z
    sPlane = root; sPlane.userData = { dir: 1, p: 0, dur: 4.5, th: PLANE.th0, bank: 0 };
  } catch (e) { console.warn('airplane failed', e); }
}
const ease = (p) => p * p * (3 - 2 * p);
function updatePlane(tt, dt) {
  if (!sPlane) return;
  const S = sPlane.userData, wide = innerWidth >= 900 && innerWidth / innerHeight > 1.2;
  if (!wide) { sPlane.visible = false; return; }
  if (REDUCE) { sPlane.visible = true; sPlane.position.copy(skyWorld(PLANE.d, 0.6, 0.5)); return; }
  const rnd = (a, b) => a + Math.random() * (b - a);
  if (!S.fly) {                                  // idle off-screen, then launch a pass with a fresh random direction / height / speed
    sPlane.visible = false; S.wait = (S.wait ?? rnd(1, 3)) - dt;
    if (S.wait > 0) return;
    S.fly = true; S.p = 0; S.dir = Math.random() < 0.5 ? 1 : -1; S.dur = rnd(PLANE.pass[0], PLANE.pass[1]);
    S.y0 = rnd(0.12, 0.82); S.y1 = S.y0 + rnd(-0.16, 0.16); S.wA = rnd(0.01, 0.035); S.wF = rnd(1.2, 3.2); S.wP = rnd(0, 6.28); S.ph = rnd(0, 6.28);
    S.th = S.dir > 0 ? PLANE.th0 : Math.PI - PLANE.th0; S.bank = 0; S.wait = null;
  }
  S.p += dt / S.dur; if (S.p >= 1) { S.fly = false; S.wait = rnd(PLANE.gap[0], PLANE.gap[1]); sPlane.visible = false; return; }
  sPlane.visible = true;
  const u = S.p + 0.06 * Math.sin(S.p * 6.28 + S.ph), k = S.dir > 0 ? u : 1 - u, nx = -PLANE.over + (2 * PLANE.over) * k;   // full width, edge to edge
  const ny = S.y0 + (S.y1 - S.y0) * S.p + Math.sin(S.p * S.wF * 6.28 + S.wP) * S.wA, slope = (S.y1 - S.y0) * 0.9 + Math.cos(S.p * S.wF * 6.28 + S.wP) * S.wA * S.wF * 3;
  const th = (S.dir > 0 ? 1 : -1) * Math.atan(slope) * 0.5, thT = S.dir > 0 ? PLANE.th0 - th * 0.6 : Math.PI - PLANE.th0 - th * 0.6;
  S.bank += (-Math.max(-0.4, Math.min(0.4, slope * 1.6)) * (S.dir > 0 ? 1 : -1) - S.bank) * (1 - Math.exp(-dt * 3)); S.th = thT;
  sPlane.position.copy(skyWorld(PLANE.d, nx, ny));
  _pf.copy(SKY.R).multiplyScalar(Math.cos(S.th)).addScaledVector(SKY.F, -Math.sin(S.th));
  sPlane.up.copy(_pu); sPlane.lookAt(sPlane.position.clone().add(_pf)); sPlane.rotateZ(S.bank);
}

/* ------------------------------------------------------------------ shooting stars: rare, random streaks in the open upper corners of the sky */
let shoot = null;
const SHOOT = { d: 340, gapMin: 7, gapMax: 22 };
function buildShoot() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 32; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, 'rgba(190,235,255,0)'); gr.addColorStop(0.5, 'rgba(235,248,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,1)');
  x.fillStyle = gr; x.beginPath(); x.moveTo(0, 16); x.lineTo(500, 9); x.lineTo(500, 23); x.closePath(); x.fill();
  const hg = x.createRadialGradient(498, 16, 0, 498, 16, 15); hg.addColorStop(0, 'rgba(255,255,255,1)'); hg.addColorStop(0.3, 'rgba(255,246,205,.9)'); hg.addColorStop(1, 'rgba(255,248,215,0)');
  x.fillStyle = hg; x.beginPath(); x.arc(498, 16, 15, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.PlaneGeometry(1, 1); g.translate(-0.5, 0, 0);                    // head sits at the origin, tail trails behind (-x)
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  m.visible = false; m.renderOrder = 2; scene.add(m);
  shoot = { m, base: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(SKY.R, new THREE.Vector3(0, 1, 0), SKY.F.clone().negate())), on: false, next: 3 + Math.random() * 4, p: 0, dur: 1, a: [0, 0], b: [0, 0], len: 0.3, ang: 0 };
}
function launchShoot(t) {
  for (let k = 0; k < 40; k++) {                                                   // random path that stays clear of the console, menu and rocks
    const side = Math.random() < 0.5 ? -1 : 1, sx = side * (0.6 + Math.random() * 0.4), sy = 0.52 + Math.random() * 0.45;
    const fall = (0.12 + Math.random() * 0.45) * Math.PI, ang = side > 0 ? -fall : -Math.PI + fall;   // falls down and outward
    const L = 0.28 + Math.random() * 0.3, ex = sx + Math.cos(ang) * L, ey = sy + Math.sin(ang) * L;
    let ok = ey > 0.45 && Math.abs(ex) < 1.2;
    for (let i = 0; i <= 8 && ok; i++) { const q = i / 8, px = sx + (ex - sx) * q, py = sy + (ey - sy) * q; if (Math.abs(px) < 0.56 || Math.hypot((Math.abs(px) - 0.9) / 0.13, (py - 0.83) / 0.15) < 1) ok = false; }
    if (!ok) continue;
    Object.assign(shoot, { on: true, p: 0, dur: 0.75 + Math.random() * 0.7, a: [sx, sy], b: [ex, ey], len: 0.2 + Math.random() * 0.18, ang: Math.atan2(ey - sy, (ex - sx) * SKY.ASP) });
    return;
  }
}
function updateShoot(t, dt, wide) {
  if (!shoot) return;
  if (!wide || REDUCE) { shoot.m.visible = false; shoot.on = false; return; }
  if (!shoot.on) { shoot.m.visible = false; if (t > shoot.next) launchShoot(t); if (!shoot.on) shoot.next = t + 1; return; }
  shoot.p += dt / shoot.dur; if (shoot.p >= 1) { shoot.on = false; shoot.m.visible = false; shoot.next = t + SHOOT.gapMin + Math.random() * (SHOOT.gapMax - SHOOT.gapMin); return; }
  const p = shoot.p, e = 1 - Math.pow(1 - p, 1.6), nx = shoot.a[0] + (shoot.b[0] - shoot.a[0]) * e, ny = shoot.a[1] + (shoot.b[1] - shoot.a[1]) * e;
  const grow = Math.min(1, p / 0.18, (1 - p) / 0.4), w = SHOOT.d * SKY.TH * 2;       // world size of one full NDC unit vertically
  shoot.m.visible = true; shoot.m.position.copy(skyWorld(SHOOT.d, nx, ny));
  shoot.m.quaternion.copy(shoot.base).multiply(_sq.setFromAxisAngle(_sz, shoot.ang));
  shoot.m.scale.set(shoot.len * w * (0.25 + 0.75 * grow), (2.2 + 1.2 * grow) * SHOOT.d / 270, 1);
  shoot.m.material.opacity = Math.min(1, grow * 1.4) * 0.95;
}
const _sq = new THREE.Quaternion(), _sz = new THREE.Vector3(0, 0, 1);

/* ------------------------------------------------------------------ pinpoint stars: tiny twinkling dots scattered over the whole sky (behind clouds, rocks and the console) */
let starField = null;
function buildStars() {
  let seed = 7; const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const N = 3000, pos = new Float32Array(N * 3), size = new Float32Array(N), ph = new Float32Array(N), sp = new Float32Array(N), col = new Float32Array(N * 3), br = new Float32Array(N);
  const tints = [[1, 1, 1], [1, 1, 1], [1, 0.97, 0.85], [0.85, 0.95, 1]];
  for (let i = 0; i < N; i++) {
    const y = -0.04 + Math.pow(rnd(), 1.7) * 1.0, a = rnd() * Math.PI * 2, r = Math.sqrt(Math.max(0, 1 - y * y)), R = 800;      // upper hemisphere, a touch denser toward the top
    pos[i * 3] = Math.cos(a) * r * R; pos[i * 3 + 1] = y * R; pos[i * 3 + 2] = Math.sin(a) * r * R;
    const big = rnd(); size[i] = big > 0.92 ? 3.6 + rnd() * 1.0 : big > 0.55 ? 2.6 + rnd() * 0.7 : 1.8 + rnd() * 0.6;
    ph[i] = rnd() * 6.283; sp[i] = 0.5 + rnd() * 1.9; br[i] = 0.75 + rnd() * 0.25;
    const c = tints[Math.floor(rnd() * tints.length)]; col.set(c, i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSize', new THREE.BufferAttribute(size, 1)); g.setAttribute('aPh', new THREE.BufferAttribute(ph, 1));
  g.setAttribute('aSp', new THREE.BufferAttribute(sp, 1)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 3)); g.setAttribute('aBr', new THREE.BufferAttribute(br, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, px: { value: Math.min(devicePixelRatio || 1, 2) }, still: { value: REDUCE ? 1 : 0 } },
    vertexShader: 'attribute float aSize,aPh,aSp,aBr; attribute vec3 aCol; uniform float t,px,still; varying float vA; varying vec3 vC;\nvoid main(){ float tw = still > .5 ? .8 : .5 + .5 * sin(t * aSp + aPh) * sin(t * aSp * .53 + aPh * 1.7); vA = aBr * (.35 + .65 * tw); vC = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = aSize * px * (.75 + .25 * tw); }',
    fragmentShader: 'varying float vA; varying vec3 vC;\nvoid main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .15, d); gl_FragColor = vec4(vC, a * vA); }',
    transparent: true, depthWrite: false, depthTest: true, toneMapped: false, fog: false
  });
  starField = new THREE.Points(g, m); starField.frustumCulled = false; starField.renderOrder = -500; scene.add(starField);
}

/* ------------------------------------------------------------------ rock detail: fine sandstone grain, strata and relief layered over the painted rock texture (world-space, so it never stretches) */
function addRockDetail(m) {
  const px = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); px.needsUpdate = true;
  m.bumpMap = px; m.bumpScale = 0; m.normalScale = new THREE.Vector2(0.75, 0.75);              // bumpMap (neutral) only pulls in the bump helper; stronger baked normals too
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRkP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRkP = (modelMatrix * vec4(transformed, 1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vRkP;
float rkH(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rkN(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(rkH(i), rkH(i + vec3(1,0,0)), f.x), mix(rkH(i + vec3(0,1,0)), rkH(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(rkH(i + vec3(0,0,1)), rkH(i + vec3(1,0,1)), f.x), mix(rkH(i + vec3(0,1,1)), rkH(i + vec3(1,1,1)), f.x), f.y), f.z); }
float rkF(vec3 p){ return rkN(p * .35) * .5 + rkN(p * .9) * .28 + rkN(p * 2.3) * .14 + rkN(p * 5.5) * .08; }`)
    .replace('#include <color_fragment>', `#include <color_fragment>
{ float lo = rkN(vRkP * .06), g = rkF(vRkP + 7.3), fine = rkN(vRkP * 7.5), pit = smoothstep(.72, .88, rkN(vRkP * 6.2 + 11.));
  float strata = sin(vRkP.y * .85 + lo * 6.) * .5 + .5; strata = smoothstep(.82, 1., strata) * .1;
  vec3 warm = vec3(1.07, .95, .8), ochre = vec3(.84, .68, .5);
  diffuseColor.rgb *= mix(ochre, warm, smoothstep(.25, .75, lo * .7 + g * .5));            // broad warm / ochre patches
  diffuseColor.rgb *= .88 + .24 * g;                                                        // medium mottling
  diffuseColor.rgb *= .94 + .12 * fine;                                                     // fine sandy grain
  diffuseColor.rgb *= 1. - strata - pit * .1; }                                            // faint layering + tiny pits`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ float h = rkF(vRkP * 1.35) * 1.7 + rkN(vRkP * 9.) * .35;
  normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(h), dFdy(h)) * .55, faceDirection); }`);
  };
  m.customProgramCacheKey = () => 'rockdetail2'; m.needsUpdate = true;
}

/* ------------------------------------------------------------------ rocks: stylised rock pack replaces the old boulder mesh; pieces are baked to sit flat on the table and arranged around the console */
const ROCK_SET = [   // n = piece number in the pack, x/z = world position, s = scale, r = yaw (rad)
  { n: 3,  x: 112, z: 46, s: 11, r: 0.55 }, { n: 9,  x: 98,  z: 40, s: 7,  r: 0.9 },  { n: 4,  x: 106, z: 30, s: 6,  r: 0.2 },  { n: 11, x: 99, z: 52, s: 10, r: 0.3 },  { n: 1,  x: 126, z: 50, s: 11, r: 0.8 },  { n: 7, x: 132, z: 49, s: 12, r: 2.1 },
  { n: 4,  x: 160, z: 31, s: 7,  r: 3.6 },  { n: 5,  x: 173, z: 38, s: 8,  r: 1.2 },  { n: 2,  x: 147, z: 29, s: 11, r: 0.4 },  { n: 8,  x: 168, z: 25, s: 8,  r: 2.4 },  { n: 10, x: 142, z: 44, s: 10, r: 0.0 },  { n: 6, x: 156, z: 42, s: 11, r: 1.7 },  { n: 3, x: 183, z: 30, s: 8, r: 2.6 }
];
const ROCK_LOOK = { color: [1.15, 0.96, 0.72], emissive: 0x3a2a14, emissiveIntensity: 0.5, rough: 0.85 };
async function loadRocks(loader, root, tableTop) {
  try {
    const j = await getJSON('models/rocks.json');
    const gl = await loader.parseAsync(await b64buf(j.glb), ''); gl.scene.updateMatrixWorld(true);
    const parts = {}, mats = {}; let mat = null;
    gl.scene.traverse((o) => { if (!o.isMesh) return; const k = parseInt((o.name.match(/Rocks_(\d+)/) || [])[1]); if (!k) return; const g = o.geometry.clone().applyMatrix4(o.matrixWorld); g.computeBoundingBox(); const b = g.boundingBox, c = b.getCenter(new THREE.Vector3()); g.translate(-c.x, -b.min.y, -c.z); parts[k] = g; mat = o.material; });
    mat.color = new THREE.Color(...ROCK_LOOK.color); mat.roughness = ROCK_LOOK.rough; mat.metalness = 0; mat.envMapIntensity = 0.3; mat.emissive = new THREE.Color(ROCK_LOOK.emissive); mat.emissiveIntensity = ROCK_LOOK.emissiveIntensity; mat.side = THREE.FrontSide;
    if (mat.map) { mat.map.anisotropy = 8; }
    if (isMobile && mat.map) shrinkTex(mat.map, 1024);
    root.traverse((o) => { if (o.isMesh && o.material && o.material.name === 'rock.001') { o.visible = false; o.castShadow = false; o.receiveShadow = false; } });
    const light = mat.clone(); light.color = new THREE.Color(1.75, 1.5, 1.2); light.emissiveIntensity = 1.0; light.onBeforeCompile = mat.onBeforeCompile;   // the pack's darker pieces: lifted to sit with the rest
    const grp = new THREE.Group(); grp.name = 'rockSet';
    for (const r of ROCK_SET) { const g = parts[r.n]; if (!g) continue; const m = new THREE.Mesh(g, (r.n === 7 || r.n === 6) ? light : mat); m.position.set(r.x, tableTop - 0.02, r.z); m.rotation.y = r.r; m.scale.setScalar(r.s); m.castShadow = true; m.receiveShadow = true; grp.add(m); }
    scene.add(grp);
  } catch (e) { console.warn('rocks failed, keeping originals', e); }
}

/* soft contact-shadow blobs on the table top: grounds the console and every rock (ambient occlusion look) */
function addContactAO(root) {
  const top = root.userData.tableTop ?? -0.48;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(38,26,44,0.62)'); gr.addColorStop(0.5, 'rgba(38,26,44,0.3)'); gr.addColorStop(1, 'rgba(20,12,30,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false });
  const grp = new THREE.Group(); grp.name = 'contactAO';
  const blob = (cx, cz, w, d, rot, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.rotation.set(-Math.PI / 2, 0, rot || 0); m.scale.set(w, d, 1); m.position.set(cx, top + 0.04, cz); m.renderOrder = 2; grp.add(m); };
  const bx = new THREE.Box3(), c = new THREE.Vector3(), sz = new THREE.Vector3();
  const rocks = scene.getObjectByName('rockSet');
  if (rocks) rocks.children.forEach((m) => { bx.setFromObject(m); bx.getCenter(c); bx.getSize(sz); blob(c.x, c.z, sz.x * 1.55 + 1.2, sz.z * 1.55 + 1.2); });
  // console body: union of visible meshes standing on the table near its centre
  const cb = new THREE.Box3(); root.traverse((o) => { if (!o.isMesh || !o.visible || o.material?.name === 'wood_table') return; bx.setFromObject(o); bx.getCenter(c); if (Math.abs(c.x - CC.x) < 14 && Math.abs(c.z - CC.z) < 14 && bx.min.y < top + 3 && bx.max.y < top + 40) cb.union(bx); });
  if (!cb.isEmpty()) { cb.getCenter(c); cb.getSize(sz); blob(c.x + 0.6, c.z + 0.8, sz.x * 1.5, sz.z * 1.9); }
  [[137, 24.5, 13, 9], [157, 24, 16, 9]].forEach(([x, z, w, d]) => blob(x, z, w, d));   // grass tufts on the far edge of the table
  scene.add(grp);
}
const gauss = () => Math.random() + Math.random() + Math.random() - 1.5;
function updateSky(t, dt) {
  const wide = innerWidth >= 900 && innerWidth / innerHeight > 1.2;                       // tablet / phone: fewer accents, no plane
  skyAcc.forEach((a, i) => { a.m.visible = i === 0 || wide; });
  updatePlane(t, dt); updateTrail(dt); updateLeaves(t, dt, wide);
  if (REDUCE) return;
  for (const c of skyClouds) {                                                          // random wandering: each cloud drifts on its own noisy path, never repeating
    const R = c.rw || (c.rw = { l: 0, lv: 0, d: 0, dv: 0, y: 0, yv: 0, r: 0, rv: 0, next: 2 + Math.random() * 10 });
    if (t > R.next) { R.lv += (Math.random() - 0.5) * c.A * 0.55; R.dv += (Math.random() - 0.5) * c.A * 0.18; R.yv += (Math.random() - 0.5) * c.bobA * 0.6; R.rv += (Math.random() - 0.5) * 0.05; R.next = t + 4 + Math.random() * 14; }   // random gusts
    const stepRW = (p, v, lim, ks, damp, sig) => { v += (-ks * p - damp * v) * dt + gauss() * sig * Math.sqrt(dt); p += v * dt; if (p > lim) { p = lim; v *= -0.3; } else if (p < -lim) { p = -lim; v *= -0.3; } return [p, v]; };
    [R.l, R.lv] = stepRW(R.l, R.lv, c.A * 1.25, 0.05, 0.45, c.A * 0.09);
    [R.d, R.dv] = stepRW(R.d, R.dv, c.A * 0.45, 0.06, 0.5, c.A * 0.03);
    [R.y, R.yv] = stepRW(R.y, R.yv, c.bobA * 1.8, 0.12, 0.6, c.bobA * 0.14);
    const pr = R.r; [R.r, R.rv] = stepRW(R.r, R.rv, 0.3, 0.1, 0.5, 0.012); c.m.rotateY(R.r - pr);
    const l = c.l0 + R.l, dd = c.d + R.d;
    c.m.position.set(SKY.C0.x + SKY.F.x * dd + SKY.R.x * l, c.y0 + R.y, SKY.C0.z + SKY.F.z * dd + SKY.R.z * l);
  }
  for (const a of skyAcc) { a.m.position.y = a.y0 + Math.sin(t * a.w + a.ph) * a.A; if (a.spin) a.m.rotation.z += a.spin * dt; if (a.m.userData.sparkle) a.m.scale.setScalar(1 + Math.sin(t * 1.6 + a.ph) * 0.06); }
  updateShoot(t, dt, wide);
}

/* ------------------------------------------------------------------ phase 4: contrail, drifting leaves, console idle life */
const trail = { pool: [], i: 0, acc: 0, tex: null };
function buildTrail() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.5, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); trail.tex = new THREE.CanvasTexture(c); trail.tex.colorSpace = THREE.SRGBColorSpace;
  for (let i = 0; i < 26; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: trail.tex, transparent: true, depthWrite: false, opacity: 0, fog: false, toneMapped: false }));
    sp.visible = false; sp.renderOrder = 1; sp.userData.age = 9; scene.add(sp); trail.pool.push(sp);
  }
}
function updateTrail(dt) {
  if (!trail.pool.length) return;
  const LIFE = 1.9;
  if (sPlane && sPlane.visible && !REDUCE) {
    trail.acc += dt;
    while (trail.acc > 0.07) {
      trail.acc -= 0.07; const sp = trail.pool[trail.i++ % trail.pool.length];
      sp.position.copy(sPlane.position).addScaledVector(_pf, -PLANE.size * 0.38); sp.userData.age = 0; sp.visible = true;
    }
  }
  for (const sp of trail.pool) {
    if (sp.userData.age >= LIFE) { sp.visible = false; continue; }
    const k = (sp.userData.age += dt) / LIFE;
    sp.material.opacity = 0.42 * Math.min(1, k * 8) * (1 - k) * (1 - k * 0.3); sp.scale.setScalar(2.4 + 4.2 * k);
  }
}
const leaves = [];
function buildLeaves() {
  const sh = new THREE.Shape(); sh.moveTo(0, -1); sh.bezierCurveTo(0.75, -0.45, 0.7, 0.55, 0, 1.25); sh.bezierCurveTo(-0.7, 0.55, -0.75, -0.45, 0, -1);
  const geo = new THREE.ShapeGeometry(sh, 10);
  for (let i = 0; i < 5; i++) {
    const col = [0x8fd39a, 0x7fc48a, 0xa8dc8f][i % 3];
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.16, roughness: 0.7, side: THREE.DoubleSide }));
    m.castShadow = m.receiveShadow = false; m.visible = false; scene.add(m);
    leaves.push({ m, p: i / 5, dur: 55 + Math.random() * 30, side: i % 2 ? 1 : -1, nx: 0, ph: Math.random() * 6.28, d: 120 + Math.random() * 40, sz: 0.7 + Math.random() * 0.5, tw: Math.random() * 6.28 });
  }
}
function updateLeaves(t, dt, wide) {
  for (const L of leaves) {
    if (!wide || REDUCE) { L.m.visible = false; continue; }
    L.p += dt / L.dur; if (L.p >= 1) { L.p = 0; L.side = Math.random() < 0.5 ? -1 : 1; L.nx = 0; L.d = 120 + Math.random() * 40; L.ph = Math.random() * 6.28; }
    const k = L.p, ny = 0.95 - k * 0.8, nx = L.side * (0.8 + 0.12 * Math.sin(k * 5 + L.ph) - k * 0.1);   // slow fall along the open side margins
    const fade = Math.min(1, k / 0.08, (1 - k) / 0.12);
    L.m.visible = fade > 0.01; L.m.position.copy(skyWorld(L.d, nx, ny)); L.m.scale.setScalar(L.sz * fade);
    L.m.rotation.set(Math.sin(t * 0.6 + L.tw) * 0.9, t * 0.35 + L.tw, Math.sin(t * 0.45 + L.ph) * 0.8);
  }
}
/* console idle: one rig carries the whole console body; it floats a hair and the screen glow breathes slowly */
let consoleRig = null;
function buildConsoleRig(root) {
  const keep = new Set([...Object.values(keyObjs), knobPivot].filter(Boolean));
  root.traverse((o) => { if (o.name === 'main_body' || o.name === 'Cube002' || o.name === 'about_me') keep.add(o); });
  consoleRig = new THREE.Group(); consoleRig.name = 'consoleRig'; root.add(consoleRig); root.updateMatrixWorld(true);
  for (const o of keep) if (o.parent === root) consoleRig.attach(o);
  for (const [n, st] of Object.entries(keyState)) st.home.copy(keyObjs[n].position);
}
function updateConsoleIdle(t, dt) {
  const calm = REDUCE ? 0 : 1 - Math.min(1, Math.max(A.focus * 1.5, A.tT > 0.02 ? 1 : 0, (S.on ? 1 : 0)));   // stills itself while a page is open or the camera moves
  consoleIdle.k += (calm - consoleIdle.k) * (1 - Math.exp(-dt * 2.5));
  const dy = (Math.sin(t * 0.9) * 0.035 + Math.sin(t * 0.37 + 1.3) * 0.015) * consoleIdle.k;
  if (consoleRig) consoleRig.position.y = dy;
  screenMesh.position.y = screenHomeY + dy;
  const glow = 1 - 0.035 * (0.5 + 0.5 * Math.sin(t * 1.25)) * consoleIdle.k - 0.015 * Math.sin(t * 3.1 + 0.7) * consoleIdle.k;
  screenMesh.material.color.setScalar(glow);
}
const consoleIdle = { k: 0 }; let screenHomeY = 0;
/* dial: underdamped spring so it clicks onto each section with a tiny mechanical overshoot */
let knobVel = 0;
const BIAS = { yellow: [-0.35, 0.12], orange: [0.3, 0.1], lime: [-0.22, -0.1], mint: [0.35, -0.1], about: [0, 0.14] };
A.bias = { x: 0, y: 0 };
const _par = { x: 0, y: 0 };

/* ------------------------------------------------------------------ loop */
let last = performance.now();
const _q = new THREE.Quaternion();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  // camera
  A.t += (A.tT - A.t) * (1 - Math.exp(-dt * 5)); if (Math.abs(A.tT - A.t) < 1e-4) A.t = A.tT;
  A.par.x += (A.parT.x - A.par.x) * (1 - Math.exp(-dt * 3)); A.par.y += (A.parT.y - A.par.y) * (1 - Math.exp(-dt * 3));
  A.focus += (((S.on && S.cur) ? 1 : 0) - A.focus) * (1 - Math.exp(-dt * 3));
  { const b = (!REDUCE && S.on && S.cur && BIAS[S.cur]) ? BIAS[S.cur] : [0, 0], k = 1 - Math.exp(-dt * 1.6); A.bias.x += (b[0] * A.focus - A.bias.x) * k; A.bias.y += (b[1] * A.focus - A.bias.y) * k; }
  const fw = fitWeight();   // portrait screens: no per-page sideways nudge, the fit below centres the whole console instead
  _par.x = A.par.x + A.bias.x * (1 - fw); _par.y = A.par.y + A.bias.y * (1 - fw);
  applyCamera(A.t, _par);
  $('#hint').classList.toggle('gone', A.t > 0.04 || A.tT > 0.04);
  // screen logic
  if (A.pending !== undefined && A.t > 0.97) { openPage(A.pending); A.pending = undefined; }
  if (A.t < 0.8 && S.on) closeScreen();
  if (S.on && S.boot < 1) { S.boot = Math.min(1, S.boot + dt / 0.7); S.dirty = true; }
  if (S.slide < 1) { S.slide = Math.min(1, S.slide + dt / 0.65); S.dirty = true; }
  if (Math.abs(S.scrollT - S.scroll) > 0.3) { S.scroll += (S.scrollT - S.scroll) * (1 - Math.exp(-dt * 12)); S.dirty = true; }
  if (S.on && !S.cur && A.t > 0.99) openPage('about');
  if (S.cur === 'orange' && !song.paused) S.dirty = true;     // live progress bar
  { const hs = (hoverKey || focusKey || '') + '|' + (A.pending === undefined ? '' : A.pending); if (hs !== S._hs) { S._hs = hs; S.dirty = true; } if (!S.on && A.pending !== undefined) S.dirty = true; }
  if (S.dirty) renderScreen();
  // keys: hover/press travel along the inward normal
  for (const [name, o] of Object.entries(keyObjs)) {
    const st = keyState[name], hot = (hoverKey === name || focusKey === name) && st.press <= 0;
    const target = st.press > 0 ? 0.36 : hot ? -0.07 : 0;                       // hover: small lift out; press: short push in
    st.off += (target - st.off) * (1 - Math.exp(-dt * (REDUCE ? 60 : 16))); st.press = Math.max(0, st.press - dt * 5);
    st.hv += ((hot ? 1 : 0) - st.hv) * (1 - Math.exp(-dt * 14));
    o.position.copy(st.home).addScaledVector(PUSH, st.off);
    for (const m of st.mats) m.emissive.copy(m.color).multiplyScalar(0.22 * st.hv);
  }
  updateKeyNav();
  updateDialHint(dt);
  updateSky(now / 1000, dt); updateConsoleIdle(now / 1000, dt);
  if (knobPivot) {
    if (!(knobDrag && knobDrag.mode === 'scroll') && !(S.on && A.t > 0.9)) { if (REDUCE) { knobSpin = DIAL.spinT; knobVel = 0; } else { knobVel += ((DIAL.spinT - knobSpin) * 150 - knobVel * 15) * dt; knobSpin += knobVel * dt; if (Math.abs(DIAL.spinT - knobSpin) < 1e-4 && Math.abs(knobVel) < 1e-3) { knobSpin = DIAL.spinT; knobVel = 0; } } }   // detent rotation: eases onto the chosen section
    knobPivot.quaternion.setFromAxisAngle(SCREEN.n, knobSpin);
  }
  { const inScr = S.on && A.t > 0.9 && !galOpen && !caseOpen; if (inScr !== S._in) { S._in = inScr; backBtn.inert = !inScr; document.body.classList.toggle('in-screen', inScr); } }
  if (skyBox) skyBox.position.copy(camera.position);
  if (starField) { starField.position.copy(camera.position); starField.material.uniforms.t.value = now / 1000; }
  if (!((caseOpen || galOpen) && (ovFrame++ & 1))) { if (!(shadowTick++ & 1)) renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); }          // a case study / gallery covers the scene: render it at half rate
}

init().catch((e) => { console.error(e); $('.ld-title').textContent = 'COULD NOT LOAD'; window.__fallback && window.__fallback(); });
window.__app = { info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geoms: renderer.info.memory.geometries, tex: renderer.info.memory.textures, progs: renderer.info.programs.length }), music: { next: () => setTrack(trackI + 1), prev: prevSong, toggle: toggleSong, seek: seekSong, heart: () => { liked.has(trackI) ? liked.delete(trackI) : liked.add(trackI); S.dirty = true; }, state: () => ({ i: trackI, t: song.currentTime, paused: song.paused, src: song.src.split('/').pop(), dur: song.duration }) }, fx: () => ({ leaves: leaves.filter((L) => L.m.visible).length, trail: trail.pool.filter((q) => q.visible).length, rigY: consoleRig ? consoleRig.position.y : null, planeVis: !!(sPlane && sPlane.visible), shootVis: !!(shoot && shoot.m.visible), clouds: skyClouds.length }), DIAL, updatePlane, song, toggleSong, A, S, go, openPage, openGallery, scene, camera, plane: () => sPlane, shoot: () => shoot, launchShoot, skyBox: () => skyBox, setT: (t) => { A.t = A.tT = t; } };
