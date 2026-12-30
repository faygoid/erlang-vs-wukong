import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Terrain Gunung Huaguo, awan, kabut, langit per bab scroll 0-1.
// Budget: instancing awan, satu terrain, tanpa shadow besar, DPR diatur Canvas.
export default function World({ progressRef }) {
  const sky = useRef();
  const fogColor = useMemo(() => new THREE.Color(), []);
  const chapters = useMemo(() => [
    new THREE.Color("#bfd9e8"), new THREE.Color("#f2c98a"),
    new THREE.Color("#8a5a6b"), new THREE.Color("#2b2f4a"),
    new THREE.Color("#d9e6d0")
  ], []);

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(progressRef?.current ?? 0, 0, 1);
    const idx = Math.min(chapters.length - 2, Math.floor(p * (chapters.length - 1)));
    const t = p * (chapters.length - 1) - idx;
    fogColor.copy(chapters[idx]).lerp(chapters[idx + 1], t);
    if (sky.current) sky.current.material.color.copy(fogColor);
    state.scene.fog = state.scene.fog || new THREE.Fog(fogColor.getHex(), 12, 42);
    state.scene.fog.color.copy(fogColor);
  });

  return (
    <group>
      <mesh ref={sky} position={[0, 8, -18]}>
        <planeGeometry args={[60, 30]} />
        <meshBasicMaterial color="#bfd9e8" fog={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, -1.4, 0]}>
        <circleGeometry args={[16, 48]} />
        <meshStandardMaterial color="#4a6b4f" roughness={1} />
      </mesh>
      <mesh position={[-4, 1.2, -7]}>
        <coneGeometry args={[5, 6, 7]} />
        <meshStandardMaterial color="#5d7a5a" roughness={1} flatShading />
      </mesh>
      <mesh position={[5, 0.8, -8]}>
        <coneGeometry args={[4, 5, 7]} />
        <meshStandardMaterial color="#6b8a66" roughness={1} flatShading />
      </mesh>
      {/* Loader aset kuil/gunung Kimberly: pasang GLTF di sini setelah tersedia */}
    </group>
  );
}
