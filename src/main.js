import * as THREE from "three";
import { createCamera } from "./camera.js";
import { plane } from "./Plane.js";

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

// Camera
const { camera, controls } = createCamera(renderer);

// Ambient Light
scene.add(new THREE.AmbientLight(0xffffff, 0.2));

// Directional Light
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 5);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
scene.add(dirLight);

// Light marker (unlit)
const lightMarker = new THREE.Mesh(
  new THREE.SphereGeometry(0.2, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xffffff })
);
lightMarker.position.copy(dirLight.position);
scene.add(lightMarker);

// Ground
const ground = new THREE.Mesh(
  new THREE.BoxGeometry(20, 20, 0.1),
  new THREE.MeshStandardMaterial({ color: 0x555555 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Plane model
const p51 = new plane();
p51.mesh.position.set(0, 1.2, 0);
scene.add(p51.mesh);

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Keyboard movement
const clock = new THREE.Clock();
const keysDown = new Set();
const moveSpeed = 5;

window.addEventListener("keydown", (event) => {
  keysDown.add(event.code);
});

window.addEventListener("keyup", (event) => {
  keysDown.delete(event.code);
});

function updateKeyboardMovement(delta) {
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.normalize();

  const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const move = new THREE.Vector3();

  if (keysDown.has("KeyW")) move.add(forward);
  if (keysDown.has("KeyS")) move.sub(forward);
  if (keysDown.has("KeyD")) move.add(right);
  if (keysDown.has("KeyA")) move.sub(right);
  if (keysDown.has("ShiftLeft") || keysDown.has("ShiftRight")) move.add(up);
  if (keysDown.has("ControlLeft") || keysDown.has("ControlRight")) move.sub(up);

  if (move.lengthSq() === 0) return;

  move.normalize().multiplyScalar(moveSpeed * delta);
  camera.position.add(move);
  controls.target.add(move);
}

// Loop
function animate() {
  requestAnimationFrame(animate);
  updateKeyboardMovement(clock.getDelta());
  controls.update();
  renderer.render(scene, camera);
}
animate();
