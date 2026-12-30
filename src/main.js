import * as THREE from 'three'
import { chapters } from './scroll/chapters.js'
import { initScroll } from './scroll/scrollTimeline.js'
import { createWorld } from './world/world.js'
import { createCharacters } from './characters/characters.js'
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
scene.add(new THREE.HemisphereLight(0xffffff,0x334455,1.2))
const sun=new THREE.DirectionalLight(0xffe0b3,2); sun.position.set(10,20,10); scene.add(sun)
const progressRef={current:0}
const world=createWorld(scene, progressRef)
const chars=createCharacters({scene, progressRef, renderer})
initScroll(camera, (p)=>{progressRef.current=p; world.update(); chars.update()})
renderer.setAnimationLoop(() => renderer.render(scene, camera))
