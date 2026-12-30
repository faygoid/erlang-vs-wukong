import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const MODELS = [
  { name: 'erlang', url: '/models/erlang.glb', position: [-2.2, 0, 0], rotationY: 0.55 },
  { name: 'wukong', url: '/models/wukong.glb', position: [2.2, 0, 0], rotationY: -0.55 },
  { name: 'xiaotian', url: '/models/xiaotian.glb', position: [-3.1, 0, 0.8], rotationY: 0.8 },
];
const IMPACTS = [0.38, 0.46, 0.54]; // bab duel senjata
const PARTICLE_COUNT = 240;

function missingLabel(name) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(12,14,20,0.82)'; ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#d8c49a'; ctx.lineWidth = 4; ctx.strokeRect(4, 4, 504, 120);
  ctx.fillStyle = '#f3ead8'; ctx.font = '600 34px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('model belum tersedia', 256, 48);
  ctx.font = '24px system-ui, sans-serif'; ctx.fillStyle = '#cbbd9d';
  ctx.fillText(name, 256, 88);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(2.4, 0.6, 1);
  sprite.name = `${name}-model-belum-tersedia`;
  return sprite;
}

function makeParticles() {
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const velocities = new Float32Array(PARTICLE_COUNT * 3);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({ color: 0xffd27a, size: 0.055, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return { points, positions, velocities, life: 0 };
}

export function createCharacters({ scene, progressRef, onStatus, renderer, ktx2TranscoderPath } = {}) {
  const group = new THREE.Group();
  group.name = 'characters';
  scene?.add(group);
  const loader = new GLTFLoader();
  // Meshopt/KTX2 sesuai budget brief bila decoder tersedia di scaffold.
  import('three/examples/jsm/libs/meshopt_decoder.module.js').then(({ MeshoptDecoder }) => loader.setMeshoptDecoder(MeshoptDecoder)).catch(() => {});
  if (renderer && ktx2TranscoderPath) {
    import('three/examples/jsm/loaders/KTX2Loader.js').then(({ KTX2Loader }) => {
      const ktx2 = new KTX2Loader().setTranscoderPath(ktx2TranscoderPath).detectSupport(renderer);
      loader.setKTX2Loader(ktx2);
    }).catch(() => {});
  }
  const mixers = [];
  const loaded = [];
  const particles = makeParticles();
  particles.points.position.set(0, 1.65, 0);
  group.add(particles.points);
  let disposed = false;
  let lastProgress = progressRef?.current ?? 0;

  MODELS.forEach((model) => {
    const holder = new THREE.Group();
    holder.name = model.name;
    holder.position.set(...model.position);
    holder.rotation.y = model.rotationY;
    group.add(holder);
    loader.load(model.url, (gltf) => {
      if (disposed) return;
      holder.add(gltf.scene);
      let triangles = 0;
      gltf.scene.traverse((object) => {
        const geometry = object.geometry;
        if (geometry) triangles += (geometry.index ? geometry.index.count : geometry.attributes.position?.count || 0) / 3;
        object.castShadow = false; object.receiveShadow = false;
      });
      if (triangles > 40000) onStatus?.({ name: model.name, available: true, warning: 'melebihi budget 40 ribu triangle', triangles });
      loaded.push(model.name);
      if (gltf.animations?.length) {
        const mixer = new THREE.AnimationMixer(gltf.scene);
        gltf.animations.forEach((clip) => {
          const action = mixer.clipAction(clip);
          action.play(); action.paused = true;
        });
        mixers.push({ mixer, clips: gltf.animations });
      }
      onStatus?.({ name: model.name, available: true });
    }, undefined, () => {
      if (disposed) return;
      const label = missingLabel(model.name);
      label.position.y = 1.4;
      holder.add(label);
      onStatus?.({ name: model.name, available: false, label: 'model belum tersedia' });
    });
  });

  function burst(strength = 1) {
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const i3 = i * 3;
      particles.positions[i3] = 0; particles.positions[i3 + 1] = 0; particles.positions[i3 + 2] = 0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = (0.8 + Math.random() * 2.4) * strength;
      particles.velocities[i3] = Math.sin(phi) * Math.cos(theta) * speed;
      particles.velocities[i3 + 1] = Math.cos(phi) * speed;
      particles.velocities[i3 + 2] = Math.sin(phi) * Math.sin(theta) * speed;
    }
    particles.life = 1;
    particles.points.geometry.attributes.position.needsUpdate = true;
  }

  function update(delta = 0) {
    const progress = THREE.MathUtils.clamp(progressRef?.current ?? 0, 0, 1);
    mixers.forEach(({ mixer, clips }) => {
      const duration = Math.max(...clips.map((clip) => clip.duration), 0.001);
      mixer.setTime(progress * duration);
    });
    IMPACTS.forEach((impact) => {
      if ((lastProgress < impact && progress >= impact) || (lastProgress > impact && progress <= impact)) burst(1);
    });
    lastProgress = progress;
    if (particles.life > 0) {
      particles.life = Math.max(0, particles.life - delta * 1.8);
      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        const i3 = i * 3;
        particles.positions[i3] += particles.velocities[i3] * delta;
        particles.positions[i3 + 1] += particles.velocities[i3 + 1] * delta;
        particles.positions[i3 + 2] += particles.velocities[i3 + 2] * delta;
        particles.velocities[i3 + 1] -= 2.2 * delta;
      }
      particles.points.material.opacity = particles.life;
      particles.points.geometry.attributes.position.needsUpdate = true;
    }
  }

  function dispose() {
    disposed = true;
    mixers.forEach(({ mixer }) => mixer.stopAllAction());
    group.traverse((object) => {
      object.geometry?.dispose?.();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => { material?.map?.dispose?.(); material?.dispose?.(); });
    });
    group.removeFromParent();
  }

  return { group, update, burst, dispose, loaded };
}
