// The turnable drilled ball: the app's own ball scene (exported per layout into data/layouts.js) rebuilt with three.js.
// Drag to turn it. It never takes the page's scroll. Without WebGL the still image in the markup stays.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// the app's label sprite (textSprite in x-ing-pro-shop-lab.html), so the labels read the same
function label(text, color) {
  const c = document.createElement('canvas'), m = c.getContext('2d'); m.font = '600 34px system-ui, sans-serif';
  const w = Math.max(256, Math.ceil(m.measureText(text).width + 24)); c.width = w; c.height = 64;
  const g = c.getContext('2d'); g.font = '600 34px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.65)'; g.strokeText(text, w / 2, 32); g.fillStyle = color; g.fillText(text, w / 2, 32);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true })); s.renderOrder = 10; return s;
}

function dispose(o) { o.traverse(n => { n.geometry?.dispose?.(); const ms = n.material ? [].concat(n.material) : []; ms.forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); }); }

export function mountBall(host, { still = false } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv = renderer.domElement; cv.className = 'ball3d__canvas';
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'The drilled ball in 3D. Drag to turn it.');
  host.appendChild(cv);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  const controls = new OrbitControls(camera, cv);
  Object.assign(controls, { enableDamping: true, enablePan: false, enableZoom: false, autoRotate: !still, autoRotateSpeed: 0.8 });
  controls.addEventListener('start', () => { controls.autoRotate = false; host.classList.add('is-grabbed'); });
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a3340, 1.1));
  const d1 = new THREE.DirectionalLight(0xffffff, 2.0); d1.position.set(6, 9, 12); scene.add(d1);
  const d2 = new THREE.DirectionalLight(0x9fc3ff, 0.6); d2.position.set(-8, -4, 6); scene.add(d2);
  const group = new THREE.Group(); scene.add(group);
  let spin = 0, visible = true;

  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(host); resize();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
  const tick = () => {
    if (visible) {
      if (spin > 0) { const s = Math.min(spin, 0.12 + spin * 0.08); group.rotation.y += s; spin -= s; }
      controls.update(); renderer.render(scene, camera);
    }
    requestAnimationFrame(tick);
  };

  function show(ball, { animate = true } = {}) {
    dispose(group); group.clear();
    const c = ball.cover;
    group.add(new THREE.Mesh(new THREE.SphereGeometry(c.r, 96, 64), new THREE.MeshPhysicalMaterial({
      color: c.color, roughness: c.rough, clearcoat: c.clearcoat, clearcoatRoughness: c.rough < 0.3 ? 0.1 : 0.6, iridescence: c.irid, iridescenceIOR: 1.5, sheen: c.sheen })));
    for (const h of ball.rims) {   // a hole: its opening, dark, and the app's thin rim
      const q = new THREE.Quaternion(...h.q), out = new THREE.Vector3(...h.p).normalize();
      const hole = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.95 }));
      hole.quaternion.copy(q); hole.scale.set(h.s[0], h.s[1], 1); hole.position.copy(out.clone().multiplyScalar(c.r + 0.003)); group.add(hole);
      const rim = new THREE.Mesh(new THREE.RingGeometry(1, 1 + 0.06 / h.s[0], 48), new THREE.MeshBasicMaterial({ color: 0x9aa3ad, side: THREE.DoubleSide }));
      rim.quaternion.copy(q); rim.scale.set(h.s[0], h.s[1], 1); rim.position.set(...h.p); group.add(rim);
    }
    for (const m of ball.markers) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(m.r, 20, 14), new THREE.MeshStandardMaterial({ color: m.c, emissive: m.c, emissiveIntensity: 0.35 }));
      s.position.set(...m.p); group.add(s);
    }
    for (const l of ball.lines) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(l.pts, 3));
      const mat = l.dashed ? new THREE.LineDashedMaterial({ color: l.c, dashSize: 0.25, gapSize: 0.18, transparent: l.op < 1, opacity: l.op })
        : new THREE.LineBasicMaterial({ color: l.c, transparent: l.op < 1, opacity: l.op });
      const line = l.seg ? new THREE.LineSegments(g, mat) : new THREE.Line(g, mat); if (l.dashed) line.computeLineDistances(); group.add(line);
    }
    for (const t of ball.labels) { if (!t.t) continue; const s = label(t.t, t.c || '#ffffff'); s.position.set(...t.p); s.scale.set(t.s[0], t.s[1], 1); group.add(s); }
    if (!show.placed) { camera.position.set(...ball.camera); controls.update(); show.placed = true; }
    if (animate && !still) spin = Math.PI * 2;
  }
  tick();
  return { show, canvas: cv };
}
