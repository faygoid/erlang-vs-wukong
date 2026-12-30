import * as THREE from 'three'
import { chapters } from './scroll/chapters.js'
import { initScroll } from './scroll/scrollTimeline.js'
// Dunia (src/world) dan karakter GLB (src/characters) dimuat agen lain.
// DILARANG karakter primitive: karakter wajib .glb via GLTFLoader.
const main = document.getElementById('chapters')
chapters.forEach(() => { const s = document.createElement('section'); s.className = 'chapter'; main.appendChild(s) })
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('scene'), antialias: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
const scene = new THREE.Scene()
scene.fog = new THREE.Fog(0x1a2340, 30, 120)
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 300)
function resize(){ renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix() }
addEventListener('resize', resize); resize()
initScroll(camera)
renderer.setAnimationLoop(() => renderer.render(scene, camera))
