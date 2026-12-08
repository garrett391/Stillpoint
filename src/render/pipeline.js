// How a frame gets to the screen.
//
// The look we want is architectural visualisation: a room lit by its own
// daylight rather than by game lights. So most of the light comes from an
// environment map captured from the scene itself (bright glazing, warm wood
// bounce), a soft directional "sun" adds shape and gentle shadows, and
// ground-truth ambient occlusion seats every object onto its surface.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// AO must ignore things that have no surface (dust, chalk, hint rings).
class QuietAOPass extends GTAOPass {
  _overrideVisibility() {
    super._overrideVisibility();
    const cache = this._visibilityCache;
    this.scene.traverse((o) => {
      if (o.userData.noAO && o.visible) { o.visible = false; cache.push(o); }
    });
  }
}

export class Pipeline {
  constructor(renderer, scene, camera, { quality = 'high' } = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.quality = quality;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Neutral tone mapping leaves the palette alone (the holds are the only
    // saturated things in the frame) and rolls highlights off softly.
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.composer = null;
    this.ao = null;
    this._size = new THREE.Vector2();
    this.setQuality(quality);
  }

  setQuality(q) {
    this.quality = q;
    if (q === 'high' && !this.composer) {
      try { this._build(); } catch (e) { console.warn('post-processing unavailable', e); this.composer = null; this.quality = 'low'; }
    }
  }

  _build() {
    const r = this.renderer;
    const size = r.getDrawingBufferSize(this._size);
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    const composer = new EffectComposer(r, rt);
    composer.setPixelRatio(1);
    composer.setSize(size.x, size.y);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const ao = new QuietAOPass(this.scene, this.camera, size.x, size.y);
    ao.blendIntensity = 0.9;
    ao.updateGtaoMaterial({ radius: 0.34, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 12, distanceFallOff: 1, screenSpaceRadius: false });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 2, rings: 2, samples: 12 });
    composer.addPass(ao);
    composer.addPass(new OutputPass());
    this.composer = composer;
    this.ao = ao;
  }

  resize() {
    if (!this.composer) return;
    const size = this.renderer.getDrawingBufferSize(this._size);
    this.composer.setSize(size.x, size.y);
  }

  render() {
    if (this.quality === 'high' && this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }
}

// Capture the environment's own light into a prefiltered cube map. `hide` is
// a list of objects that should not appear in reflections (the climber, fx).
export function captureEnvironment(renderer, scene, position, { hide = [], near = 0.2, far = 6000, size = 256, passes = 2 } = {}) {
  const prevVis = hide.map((o) => o.visible);
  hide.forEach((o) => { o.visible = false; });
  const prevEnv = scene.environment, prevFog = scene.fog;
  scene.fog = null;
  const target = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: false });
  const cam = new THREE.CubeCamera(near, far, target);
  cam.position.copy(position);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const prevTM = renderer.toneMapping;
  renderer.toneMapping = THREE.NoToneMapping;
  let env = null;
  for (let i = 0; i < passes; i++) {
    cam.update(renderer, scene);
    const next = pmrem.fromCubemap(target.texture).texture;
    if (env) env.dispose();
    env = next;
    scene.environment = env; // second pass sees the first bounce
  }
  renderer.toneMapping = prevTM;
  scene.environment = prevEnv;
  scene.fog = prevFog;
  hide.forEach((o, i) => { o.visible = prevVis[i]; });
  target.dispose();
  pmrem.dispose();
  return env;
}
