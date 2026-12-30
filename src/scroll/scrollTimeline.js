import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cameraPath, lookPath } from './cameraPath.js'
import { chapters } from './chapters.js'
gsap.registerPlugin(ScrollTrigger)
export function initScroll(camera, onProgress) {
  const state = { progress: 0 }
  const apply = () => {
    const p = state.progress
    camera.position.copy(cameraPath.getPointAt(p))
    camera.lookAt(lookPath.getPointAt(p))
    document.getElementById('progress-bar').style.width = `${p * 100}%`
    const idx = Math.min(chapters.length - 1, Math.floor(p * chapters.length))
    document.getElementById('chapter-kicker').textContent = `Bab ${idx + 1} dari ${chapters.length}`
    document.getElementById('chapter-title').textContent = chapters[idx].title
    document.getElementById('chapter-text').textContent = chapters[idx].text
    onProgress?.(p, idx)
  }
  gsap.to(state, { progress: 1, ease: 'none', onUpdate: apply,
    scrollTrigger: { trigger: '#chapters', start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
  apply()
  return state
}
