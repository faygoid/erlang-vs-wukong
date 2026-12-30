import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export function createWorld(scene, progressRef) {
  const group = new THREE.Group();
  scene.add(group);
  scene.fog = new THREE.Fog(0xbfd9e8, 12, 42);

  const terrain = new THREE.Mesh(
    new THREE.CircleGeometry(16, 48),
    new THREE.MeshStandardMaterial({ color: 0x4a6b4f, roughness: 1 })
  );
  terrain.rotation.x = -Math.PI / 2;
  terrain.position.y = -1.4;
  group.add(terrain);

  const loader = new GLTFLoader();
  const props = [
    ["models/gunung.glb", -4, 0, -7, 1],
    ["models/kuil.glb", 3.5, -1.2, -5, 1],
    ["models/batu.glb", 1.5, -1.3, -3, 1]
  ];
  props.forEach(([url, x, y, z, s]) => {
    loader.load(url, (gltf) => {
      gltf.scene.position.set(x, y, z);
      gltf.scene.scale.setScalar(s);
      group.add(gltf.scene);
    }, undefined, () => {});
  });

  const cloudGeo = new THREE.SphereGeometry(0.7, 12, 8);
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, roughness: 1 });
  const clouds = new THREE.InstancedMesh(cloudGeo, cloudMat, 40);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 40; i++) {
    dummy.position.set((Math.random() - 0.5) * 24, 3 + Math.random() * 4, -6 - Math.random() * 10);
    dummy.scale.set(1.6, 0.55, 1);
    dummy.updateMatrix();
    clouds.setMatrixAt(i, dummy.matrix);
  }
  group.add(clouds);

  const chapters = [0xbfd9e8, 0xf2c98a, 0x8a5a6b, 0x2b2f4a, 0xd9e6d0].map((c) => new THREE.Color(c));
  const color = new THREE.Color();

  function update() {
    const p = THREE.MathUtils.clamp(progressRef?.current ?? progressRef?.value ?? 0, 0, 1);
    const idx = Math.min(chapters.length - 2, Math.floor(p * (chapters.length - 1)));
    const t = p * (chapters.length - 1) - idx;
    color.copy(chapters[idx]).lerp(chapters[idx + 1], t);
    scene.background = color;
    scene.fog.color.copy(color);
    clouds.position.x = Math.sin(p * Math.PI * 2) * 1.2;
  }
  update();
  return { group, update };
}
