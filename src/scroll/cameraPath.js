import * as THREE from 'three'
export const cameraPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 8, 42), new THREE.Vector3(14, 6, 28),
  new THREE.Vector3(0, 4, 16), new THREE.Vector3(-16, 10, 6),
  new THREE.Vector3(10, 14, -8), new THREE.Vector3(0, 6, -22),
  new THREE.Vector3(0, 10, -38),
])
export const lookPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 4, 0), new THREE.Vector3(0, 4, -4),
  new THREE.Vector3(0, 3, -8), new THREE.Vector3(0, 6, -14),
  new THREE.Vector3(0, 4, -20), new THREE.Vector3(0, 3, -30),
  new THREE.Vector3(0, 4, -44),
])
