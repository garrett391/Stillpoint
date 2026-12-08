// Character turnaround: front, side, back, three-quarter and a close-up, plus
// a climbing pose. Build: npm run preview, then open tools/preview/turnaround.html
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ClimberModel } from '../../src/render/character.js';

const look = new URLSearchParams(location.search).get('look') || 'a';
const mode = new URLSearchParams(location.search).get('pose') || 'stand';
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(1);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color('#e6e0d8');
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.75;
const sun = new THREE.DirectionalLight('#fff3e2', 2.2);
sun.position.set(-3, 6, mode === 'stand' ? -4 : 5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 5;
Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 2.4, bottom: -0.4 });
scene.add(sun);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: '#e6e0d8', roughness: 1 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
scene.add(floor);
const m = new ClimberModel(look);
scene.add(m.group);
const S = m.S;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const stand = {
  pelvis: V(0, 0.945 * S, 0), pelvisUp: V(0, 1, 0), chestUp: V(0, 1, 0.02).normalize(),
  back: V(0, 0, 1), twist: 0, breath: 0, look: V(0, 1.56 * S, -3),
  hands: [-1, 1].map((s) => ({ p: V(s * 0.27 * S, 0.8 * S, 0.0), n: V(0, 0, 1), attached: false })),
  feet: [-1, 1].map((s) => ({ toe: V(s * 0.115 * S, 0.0, -0.17 * S), ankle: V(s * 0.1 * S, 0.062 * S, 0.005), n: V(0, 0, 1), attached: true })),
  kneePole: V(0.12, 0, -1), elbowPole: V(0.5, 0, 0.6),
};
const climb = {
  pelvis: V(0.05, 1.02, 0.24), pelvisUp: V(-0.08, 1, 0.05).normalize(), chestUp: V(-0.12, 1, 0.12).normalize(),
  back: V(0, 0, 1), twist: 0.1, breath: 0, look: V(0.3, 2.3, 0), wallZ: () => 0,
  hands: [{ p: V(-0.22, 1.72, 0.07), n: V(0, 0, 1), attached: true }, { p: V(0.32, 2.12, 0.07), n: V(0, 0, 1), attached: true }],
  feet: [{ toe: V(-0.3, 0.42, 0.04), ankle: V(-0.36, 0.48, 0.16), n: V(0, 0, 1), attached: true }, { toe: V(0.28, 0.86, 0.04), ankle: V(0.35, 0.92, 0.16), n: V(0, 0, 1), attached: true }],
};
const pose = mode === 'stand' ? stand : climb;
for (let i = 0; i < 40; i++) m.update(pose, 0.05);
const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
const cy = mode === 'stand' ? 0.9 : 1.25;
const views = mode === 'stand'
  ? [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-0.7, -0.7, 0], [0.5, -0.86, 1], [0, -1, 1], [0.3, 0.95, 2]]
  : [[0, 1, 0], [0.75, 0.66, 0], [-0.9, 0.44, 0], [0.2, 0.98, 3], [0.5, 0.86, 2]];
const W = innerWidth / views.length, H = innerHeight;
renderer.setScissorTest(true);
views.forEach(([x, z, close], i) => {
  cam.aspect = W / H; cam.updateProjectionMatrix();
  const d = close ? (close === 2 ? 1.25 : close === 3 ? 1.1 : 0.72) : 5.2;
  const ty = close === 1 ? 1.5 * S : close === 2 ? (mode === 'stand' ? 0.98 * S : 1.0) : close === 3 ? 1.9 : cy;
  cam.position.set(x * d, ty + (close ? 0.05 : 0.1), z * d + (mode === 'stand' ? 0 : 0.2));
  cam.lookAt(close === 3 ? 0.1 : 0, ty, mode === 'stand' ? 0 : 0.15);
  renderer.setViewport(i * W, 0, W, H);
  renderer.setScissor(i * W, 0, W, H);
  renderer.render(scene, cam);
});
window.done = true;
