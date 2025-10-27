import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// Scene
const scene = new THREE.Scene()

// Fog (morning mist)
const fogColor = '#b9e5ff'
scene.fog = new THREE.Fog(fogColor, 10, 50)

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('.webgl')
})
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor(fogColor)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100)
camera.position.set(10, 5, 10)
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
scene.add(ambientLight)

const sunLight = new THREE.DirectionalLight(0xfff2c2, 1.0)
sunLight.position.set(10, 15, 10)
sunLight.castShadow = true
sunLight.shadow.mapSize.width = 1024
sunLight.shadow.mapSize.height = 1024
sunLight.shadow.camera.far = 50
scene.add(sunLight)

// Ground (Grass)
const groundGeometry = new THREE.PlaneGeometry(60, 60)
const groundMaterial = new THREE.MeshStandardMaterial({ color: '#6dbf4b' })
const ground = new THREE.Mesh(groundGeometry, groundMaterial)
ground.rotation.x = -Math.PI * 0.5
ground.receiveShadow = true
scene.add(ground)

// Trees
const treeTrunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 2)
const treeTrunkMaterial = new THREE.MeshStandardMaterial({ color: '#8b5a2b' })
const treeLeavesGeometry = new THREE.SphereGeometry(1, 16, 16)
const treeLeavesMaterial = new THREE.MeshStandardMaterial({ color: '#2e8b57' })

for (let i = 0; i < 10; i++) {
  const trunk = new THREE.Mesh(treeTrunkGeometry, treeTrunkMaterial)
  const leaves = new THREE.Mesh(treeLeavesGeometry, treeLeavesMaterial)
  const x = (Math.random() - 0.5) * 40
  const z = (Math.random() - 0.5) * 40
  trunk.position.set(x, 1, z)
  trunk.castShadow = true
  leaves.position.set(x, 2.5, z)
  leaves.castShadow = true
  scene.add(trunk, leaves)
}

// Flowers
const flowerGeometry = new THREE.SphereGeometry(0.1, 8, 8)
const flowerColors = [0xff69b4, 0xffd700, 0x87cefa, 0xff8c00]
for (let i = 0; i < 50; i++) {
  const color = flowerColors[Math.floor(Math.random() * flowerColors.length)]
  const flowerMaterial = new THREE.MeshStandardMaterial({ color })
  const flower = new THREE.Mesh(flowerGeometry, flowerMaterial)
  flower.position.set((Math.random() - 0.5) * 40, 0.05, (Math.random() - 0.5) * 40)
  flower.castShadow = true
  scene.add(flower)
}

// Bushes
const bushGeometry = new THREE.SphereGeometry(0.5, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({ color: '#4CAF50' })
for (let i = 0; i < 10; i++) {
  const bush = new THREE.Mesh(bushGeometry, bushMaterial)
  bush.position.set((Math.random() - 0.5) * 40, 0.3, (Math.random() - 0.5) * 40)
  bush.castShadow = true
  scene.add(bush)
}

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// Animation loop
function animate() {
  controls.update()
  renderer.render(scene, camera)
  requestAnimationFrame(animate)
}
animate()
