// Small visual touches: chalk puffs, the rope/strap, quiet hint rings.
import * as THREE from 'three';
import { softDisc } from './textures.js';

export class ChalkFX {
  constructor(parent) {
    this.tex = softDisc(0);
    this.pool = [];
    for (let i = 0; i < 48; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, color: '#f6f3ee', transparent: true, opacity: 0, depthWrite: false }));
      s.visible = false;
      parent.add(s);
      this.pool.push({ s, v: new THREE.Vector3(), life: 0, max: 1, size: 0.05 });
    }
    this.i = 0;
  }
  emit(pos, n = 5, power = 1, normal) {
    for (let k = 0; k < n; k++) {
      const p = this.pool[this.i++ % this.pool.length];
      p.s.visible = true;
      p.s.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * 0.04, (Math.random() - 0.3) * 0.04, (Math.random() - 0.5) * 0.04));
      p.v.set((Math.random() - 0.5) * 0.18, 0.05 + Math.random() * 0.12, (Math.random() * 0.12) + 0.02).multiplyScalar(power);
      if (normal) p.v.addScaledVector(normal, 0.08 * power);
      p.life = 0;
      p.max = 0.9 + Math.random() * 0.8;
      p.size = (0.035 + Math.random() * 0.05) * (0.7 + power * 0.3);
    }
  }
  update(dt) {
    for (const p of this.pool) {
      if (!p.s.visible) continue;
      p.life += dt;
      const k = p.life / p.max;
      if (k >= 1) { p.s.visible = false; continue; }
      p.v.multiplyScalar(1 - dt * 1.8);
      p.v.y += dt * 0.02;
      p.s.position.addScaledVector(p.v, dt);
      const sc = p.size * (1 + k * 2.2);
      p.s.scale.set(sc, sc, sc);
      p.s.material.opacity = (1 - k) * (1 - k) * 0.55;
    }
  }
}

// A rope or webbing strand between two points (a stretched cylinder/box).
export class Strand {
  constructor(parent, { color = '#8f8878', radius = 0.0055, flat = false } = {}) {
    const geo = flat ? new THREE.BoxGeometry(0.024, 1, 0.003) : new THREE.CylinderGeometry(radius, radius, 1, 6, 1, true);
    geo.translate(0, 0.5, 0);
    this.mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    parent.add(this.mesh);
    this._d = new THREE.Vector3();
  }
  set(a, b) {
    const d = this._d.subVectors(b, a);
    const l = d.length();
    this.mesh.position.copy(a);
    this.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    this.mesh.scale.set(1, Math.max(0.001, l), 1);
  }
  dispose() {
    this.mesh.parent?.remove(this.mesh);
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}

// Reach hints: a hairline ring on the wall around a hold. They fade in and
// out instead of appearing, and never pulse.
export class Rings {
  constructor(parent) {
    this.group = new THREE.Group();
    parent.add(this.group);
    this.geo = new THREE.RingGeometry(0.945, 1, 56);
    this.items = new Map(); // hold id -> { mesh, a, target }
    this._z = new THREE.Vector3(0, 0, 1);
    this._n = new THREE.Vector3();
  }
  clear() {
    for (const it of this.items.values()) this.group.remove(it.mesh);
    this.items.clear();
  }
  // wanted: Map(holdId -> { opacity, color?, scale? })
  update(holds, wanted, dt) {
    for (const [id, w] of wanted) {
      let it = this.items.get(id);
      if (!it) {
        const mesh = new THREE.Mesh(this.geo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
        mesh.renderOrder = 5;
        const h = holds[id];
        const n = this._n.set(h.n.x, h.n.y, h.n.z).normalize();
        mesh.quaternion.setFromUnitVectors(this._z, n);
        mesh.position.set(h.x, h.y, h.z).addScaledVector(n, 0.006);
        this.group.add(mesh);
        it = { mesh, a: 0, s: w.scale || 1, base: h.size * 0.62 + 0.05 };
        this.items.set(id, it);
      }
      it.target = w.opacity;
      it.mesh.material.color.set(w.color || '#fbf9f4');
      it.ts = w.scale || 1;
    }
    const k = 1 - Math.exp(-dt / 0.16);
    for (const [id, it] of this.items) {
      if (!wanted.has(id)) it.target = 0;
      it.a += (it.target - it.a) * k;
      it.s += (it.ts - it.s) * k;
      if (it.target === 0 && it.a < 0.01) { this.group.remove(it.mesh); it.mesh.material.dispose(); this.items.delete(id); continue; }
      it.mesh.material.opacity = it.a;
      const r = it.base * it.s;
      it.mesh.scale.set(r, r, r);
    }
  }
}
