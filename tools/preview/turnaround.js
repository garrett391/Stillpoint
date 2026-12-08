// Dev-only: character turnaround render for checking the model.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ClimberModel } from '../../src/render/character.js';

const look = new URLSearchParams(location.search).get('look') || 'a';
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color('#e9e4dc');
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.4;
scene.add(new THREE.HemisphereLight('#f4f1ea', '#b9a78e', 1.1));
const sun = new THREE.DirectionalLight('#fff2de', 2.2);
sun.position.set(-3, 6, 5);
scene.add(sun);
const m = new ClimberModel(look);
scene.add(m.group);
const S = m.S;
const pose = {
  pelvis: new THREE.Vector3(0, 0.93 * S, 0), pelvisUp: new THREE.Vector3(0, 1, 0), chestUp: new THREE.Vector3(0, 1, 0),
  back: new THREE.Vector3(0, 0, 1), twist: 0, breath: 0, look: new THREE.Vector3(0, 1.55 * S, -3),
  hands: [-1, 1].map((s) => ({ p: new THREE.Vector3(s * 0.3 * S, 0.8 * S, 0.02), n: new THREE.Vector3(0, 0, 1), attached: false })),
  feet: [-1, 1].map((s) => ({ toe: new THREE.Vector3(s * 0.11 * S, 0.0, -0.15 * S), ankle: new THREE.Vector3(s * 0.11 * S, 0.07, 0.01), n: new THREE.Vector3(0, 0, 1), attached: true })),
  kneePole: new THREE.Vector3(0, 0, -1), elbowPole: new THREE.Vector3(0.5, 0, 0.5),
};
for (let i = 0; i < 30; i++) m.update(pose, 0.05);
const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
const views = [[0, -1], [1, 0], [0, 1], [-1, 0], [0.7, -0.7]];
const W = innerWidth / views.length, H = innerHeight;
renderer.setScissorTest(true);
views.forEach(([x, z], i) => {
  cam.aspect = W / H; cam.updateProjectionMatrix();
  const close = i === 4;
  cam.position.set(x * (close ? 1.2 : 4.4), close ? 1.5 : 0.95, z * (close ? 1.2 : 4.4));
  cam.lookAt(0, close ? 1.45 * S : 0.88, 0);
  renderer.setViewport(i * W, 0, W, H);
  renderer.setScissor(i * W, 0, W, H);
  renderer.render(scene, cam);
});
window.done = true;
