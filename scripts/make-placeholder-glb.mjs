// Generates the placeholder scene public/models/me.glb (run: npm run model).
// It follows the same naming contract a real me.glb must have (see README):
//   camera + clip "CameraAction", empties focus-0 … focus-N (+ focus-works), meshes named "eye*".
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs'
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'

// Read the anchor list from src/data/focusPoints.ts so the glb always matches the timeline.
const fp = readFileSync(new URL('../src/data/focusPoints.ts', import.meta.url), 'utf8')
const FOCUS_POINTS = [...fp.match(/FOCUS_POINTS = \[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1])
const FRAMES_PER_NODE = Number(fp.match(/FRAMES_PER_NODE = (\d+)/)[1])

// GLTFExporter (binary) relies on the browser FileReader.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf
      this.onloadend?.()
    })
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = `data:${blob.type};base64,${Buffer.from(buf).toString('base64')}`
      this.onloadend?.()
    })
  }
}

const FPS = 24
const WORKS_FRAMES = 100
const M = FOCUS_POINTS.length

const mat = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...opts })
const C = {
  paper: '#f4f2ee',
  ink: '#16161a',
  red: '#ff3b3b',
  pink: '#ff9cc6',
  blue: '#3b30ff',
  yellow: '#ffe55c',
  mint: '#a6f0ea',
  steel: '#9aa0a8',
}

const root = new THREE.Group()
root.name = 'placeholder'

function mesh(name, geo, material, parent = root, pos = [0, 0, 0], rot = [0, 0, 0]) {
  const m = new THREE.Mesh(geo, material)
  m.name = name
  m.position.set(...pos)
  m.rotation.set(...rot)
  parent.add(m)
  return m
}
function group(name, pos, parent = root) {
  const g = new THREE.Group()
  g.name = name
  g.position.set(...pos)
  parent.add(g)
  return g
}
function empty(name, pos) {
  const o = new THREE.Object3D()
  o.name = name
  o.position.set(...pos)
  root.add(o)
  return o
}

// Ground plinth
mesh('plinth', new THREE.CylinderGeometry(3.2, 3.4, 0.2, 48), mat('#2a2a30', { roughness: 0.9 }), root, [0, -0.1, 0])

// Mannequin (stand-in for the real character)
const figure = group('mannequin', [0, 0, 0])
mesh('body', new THREE.CapsuleGeometry(0.42, 0.9, 8, 24), mat(C.paper), figure, [0, 0.9, 0])
mesh('neck', new THREE.CylinderGeometry(0.12, 0.14, 0.2, 16), mat(C.paper), figure, [0, 1.62, 0])
const head = mesh('head', new THREE.SphereGeometry(0.36, 32, 24), mat(C.paper), figure, [0, 1.98, 0])
for (const [side, x] of [['L', -0.13], ['R', 0.13]]) {
  const eye = mesh(`eye-${side}`, new THREE.SphereGeometry(0.075, 24, 16), mat('#ffffff', { roughness: 0.2 }), head, [x, 0.04, 0.3])
  mesh(`pupil-${side}`, new THREE.SphereGeometry(0.038, 16, 12), mat(C.ink, { roughness: 0.2 }), eye, [0, 0, 0.055])
}
mesh('cap', new THREE.SphereGeometry(0.37, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2.6), mat(C.red), head, [0, 0.03, 0])

// Props, one per timeline scene (computer, camera, campus, building, next/globe)
const props = []
// 1 — laptop
{
  const g = group('prop-laptop', [-1.9, 0.9, 0.6])
  mesh('laptop-base', new THREE.BoxGeometry(0.8, 0.04, 0.55), mat(C.steel, { metalness: 0.6 }), g)
  mesh('laptop-screen', new THREE.BoxGeometry(0.8, 0.52, 0.03), mat(C.ink), g, [0, 0.26, -0.27], [-0.25, 0, 0])
  mesh('laptop-glow', new THREE.PlaneGeometry(0.72, 0.44), mat(C.mint, { emissive: C.mint, emissiveIntensity: 0.9 }), g, [0, 0.265, -0.25], [-0.25, 0, 0])
  g.rotation.y = 0.5
  props.push(g)
}
// 2 — film camera on a tripod
{
  const g = group('prop-camera', [1.9, 0, 0.8])
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    mesh(`tripod-${i}`, new THREE.CylinderGeometry(0.02, 0.02, 1.25, 8), mat(C.ink), g, [Math.cos(a) * 0.22, 0.58, Math.sin(a) * 0.22], [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35])
  }
  mesh('cam-body', new THREE.BoxGeometry(0.42, 0.3, 0.55), mat(C.ink), g, [0, 1.3, 0])
  mesh('cam-lens', new THREE.CylinderGeometry(0.11, 0.13, 0.3, 24), mat(C.steel, { metalness: 0.7 }), g, [0, 1.3, 0.4], [Math.PI / 2, 0, 0])
  mesh('cam-rec', new THREE.SphereGeometry(0.03, 12, 8), mat(C.red, { emissive: C.red, emissiveIntensity: 2 }), g, [0.15, 1.47, 0.2])
  g.rotation.y = -0.7
  props.push(g)
}
// 3 — books + graduation cap (college)
{
  const g = group('prop-college', [-1.6, 0, -1.4])
  const cols = [C.blue, C.yellow, C.pink]
  cols.forEach((c, i) => mesh(`book-${i}`, new THREE.BoxGeometry(0.7 - i * 0.06, 0.14, 0.5), mat(c), g, [0, 0.07 + i * 0.14, 0], [0, i * 0.18, 0]))
  mesh('gradcap-top', new THREE.BoxGeometry(0.5, 0.03, 0.5), mat(C.ink), g, [0, 0.62, 0], [0, 0.6, 0])
  mesh('gradcap-base', new THREE.CylinderGeometry(0.17, 0.19, 0.14, 24), mat(C.ink), g, [0, 0.53, 0])
  props.push(g)
}
// 4 — building blocks / rocket (building while studying)
{
  const g = group('prop-build', [1.6, 0, -1.4])
  mesh('block-a', new THREE.BoxGeometry(0.4, 0.4, 0.4), mat(C.mint), g, [-0.25, 0.2, 0])
  mesh('block-b', new THREE.BoxGeometry(0.4, 0.4, 0.4), mat(C.pink), g, [0.2, 0.2, 0.1], [0, 0.4, 0])
  mesh('block-c', new THREE.BoxGeometry(0.4, 0.4, 0.4), mat(C.yellow), g, [0, 0.6, 0.05], [0, -0.3, 0])
  mesh('rocket', new THREE.ConeGeometry(0.12, 0.45, 24), mat(C.red), g, [0, 1.03, 0.05])
  props.push(g)
}
// 5 — globe (next: new markets)
{
  const g = group('prop-globe', [0, 2.9, -1.6])
  mesh('globe', new THREE.IcosahedronGeometry(0.42, 2), mat(C.blue, { flatShading: true }), g)
  mesh('globe-ring', new THREE.TorusGeometry(0.6, 0.015, 8, 64), mat(C.yellow, { metalness: 0.4 }), g, [0, 0, 0], [1.2, 0.3, 0])
  props.push(g)
}

// Focus anchors
const focus0 = empty('focus-0', [0, 1.75, 0])
const anchors = FOCUS_POINTS.map((name, i) => {
  const p = new THREE.Vector3()
  props[i % props.length].getWorldPosition(p)
  p.y += i === 4 ? 0 : 0.6
  if (i === 0) p.y = 1.0
  return empty(name, p.toArray())
})
const focusWorks = empty('focus-works', [0, 1.4, 0])

// Camera path: hero → each anchor → works (wide pull back)
const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 200)
camera.name = 'Camera'
root.add(camera)

const keys = [] // [frame, cameraPos, target]
keys.push([0, new THREE.Vector3(1.6, 2.1, 7.2), focus0.position.clone()])
anchors.forEach((a, i) => {
  const t = a.position.clone()
  const dir = new THREE.Vector3(t.x, 0, t.z + 2.4).normalize()
  const pos = t.clone().add(dir.multiplyScalar(4.6)).add(new THREE.Vector3(0, 0.9, 0))
  keys.push([(i + 1) * FRAMES_PER_NODE, pos, t])
})
const totalFrames = M * FRAMES_PER_NODE + WORKS_FRAMES
keys.push([totalFrames, new THREE.Vector3(-3.2, 3.6, 9.5), focusWorks.position.clone()])

const posCurve = new THREE.CatmullRomCurve3(keys.map((k) => k[1]), false, 'centripetal')
const tgtCurve = new THREE.CatmullRomCurve3(keys.map((k) => k[2]), false, 'centripetal')
const times = []
const posVals = []
const quatVals = []
const helper = new THREE.Object3D()
const STEP = 2
for (let f = 0; f <= totalFrames; f += STEP) {
  // map frame → curve parameter piecewise-linearly between keys
  let s = 0
  for (let k = 0; k < keys.length - 1; k++) {
    if (f <= keys[k + 1][0]) {
      const lt = (f - keys[k][0]) / (keys[k + 1][0] - keys[k][0])
      s = (k + THREE.MathUtils.smootherstep(lt, 0, 1)) / (keys.length - 1)
      break
    }
  }
  const p = posCurve.getPoint(s)
  const t = tgtCurve.getPoint(s)
  helper.position.copy(p)
  helper.lookAt(t)
  // Object3D.lookAt for non-cameras points +Z at the target; cameras look down -Z
  helper.rotateY(Math.PI)
  times.push(f / FPS)
  posVals.push(...p.toArray())
  quatVals.push(...helper.quaternion.toArray())
}
const clip = new THREE.AnimationClip('CameraAction', totalFrames / FPS, [
  new THREE.VectorKeyframeTrack('Camera.position', times, posVals),
  new THREE.QuaternionKeyframeTrack('Camera.quaternion', times, quatVals),
])

const exporter = new GLTFExporter()
const glb = await exporter.parseAsync(root, { binary: true, animations: [clip] })
mkdirSync(new URL('../public/models/', import.meta.url), { recursive: true })
const out = new URL('../public/models/me.glb', import.meta.url)
writeFileSync(out, Buffer.from(glb))
console.log(`wrote ${out.pathname} (${glb.byteLength} bytes, ${totalFrames} frames)`)
