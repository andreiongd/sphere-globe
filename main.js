// by Andreion de Castro for Hex Creative Studios Inc.

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// tweak these figures to your liking
const SETTINGS = {
  spinSpeed: 0.005,          // radians per frame (globe base spin)
  lights: {
    ambient: 6.0,            // ambient light, the stronger the more visible the globe
    hemisphere: 8.0,        // the stronger, the more visible the globe. 
    sunLeft: 3.0,            // warm left point light
    blueLeft: 15.0,          // blue left point light
    whiteLeft: 3.0,          // white fill left
    spotLeft: 12.0,          // white spot light on the left
    spotBlue: 12.0,          // blue spot light on the left  
    spotBlueC: 16.0,         // blue spot light center
    spotRight: 3.0,          // white spot light on the right  
    sunRight: 6.0,           // warm right point light
    blueRight: 8.0,          // blue right point light
    whiteRight: 1.0,         // white fill right
    sunFront: 0.1            // very faint front light
  }
};


window.SETTINGS = SETTINGS;

// ---------- DOM ----------
const container = document.getElementById('three-container');

let w = window.innerWidth;
let h = window.innerHeight;

// ---------- SCENE ----------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

// ---------- RENDERER ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(w, h);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.physicallyCorrectLights = true;
container.appendChild(renderer.domElement);

// ---------- CAMERA ----------
const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
camera.position.set(0, 0.0, 2.9);
camera.lookAt(0, 0, 0);

// ---------- CONTROLS ----------
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom = false;
controls.enablePan = false;
controls.enableRotate = false; // rotate the globe instead
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// ---------- LIGHTS ----------
const amb = new THREE.AmbientLight(0x878787, SETTINGS.lights.ambient);
scene.add(amb);

const hemi = new THREE.HemisphereLight(0x0b1d3a, 0x6a3308, SETTINGS.lights.hemisphere);
scene.add(hemi);

const sunLeft = new THREE.PointLight(0xffb347, SETTINGS.lights.sunLeft, 0, 0.5);
sunLeft.position.set(-3.0, 8.0, -2.2); scene.add(sunLeft);

const blueLeft = new THREE.PointLight(0x345c9c, SETTINGS.lights.blueLeft, 0, 0.5);
blueLeft.position.set(-3.0, 2.0, -1.2); scene.add(blueLeft);

const whiteLeft = new THREE.PointLight(0xffffff, SETTINGS.lights.whiteLeft, 0, 0.5);
whiteLeft.position.set(-10.0, 8.0, -15.0); scene.add(whiteLeft);

const spotLeft = new THREE.SpotLight(0xffffff, SETTINGS.lights.spotLeft, 3.5, Math.PI / 30, 1.0, 0.5);
spotLeft.position.set(-2, 3.0, 1.6);
spotLeft.target.position.set(0, 0, 0);
scene.add(spotLeft, spotLeft.target);

const spotBlue = new THREE.SpotLight(0x345c9c, SETTINGS.lights.spotBlue, 5.5, Math.PI / 10, 1.0, 0.5);
spotBlue.position.set(-2, 1, 1.5);
spotBlue.target.position.set(0, 0, 0);
scene.add(spotBlue, spotBlue.target);

const spotBlueC = new THREE.SpotLight(0x345c9c, SETTINGS.lights.spotBlueC, 3.5, Math.PI / 20, 1.0, 0.5);
spotBlueC.position.set(0, 2.5, 1.5);
spotBlueC.target.position.set(0, 0, 0);
scene.add(spotBlueC, spotBlueC.target);

// const helper = new THREE.SpotLightHelper(spotBlue); scene.add(helper);

const spotRight = new THREE.SpotLight(0xffffff, SETTINGS.lights.spotRight, 3.5, Math.PI / 15, 1.0, 0.5);
spotRight.position.set(2, 0.5, 2.2);
spotRight.target.position.set(0, 0, 0);
scene.add(spotRight, spotRight.target);

const sunRight = new THREE.PointLight(0xffb347, SETTINGS.lights.sunRight, 0, 0.5);
sunRight.position.set(3.0, 2.0, -.2); scene.add(sunRight);

const blueRight = new THREE.PointLight(0x345c9c, SETTINGS.lights.blueRight, 0, 0.5);
blueRight.position.set(3.0, 2.0, -0.5); scene.add(blueRight);

const whiteRight = new THREE.PointLight(0xffffff, SETTINGS.lights.whiteRight, 0, 0.5);
whiteRight.position.set(10.0, 8.0, -15.0); scene.add(whiteRight);

const sunFront = new THREE.PointLight(0xffffff, SETTINGS.lights.sunFront, 0, 0.5);
sunFront.position.set(0.0, 2.0, 10.5); scene.add(sunFront);

// ---------- APPLY SETTINGS ----------
function applySettings() {
  // lights
  amb.intensity        = SETTINGS.lights.ambient;
  hemi.intensity       = SETTINGS.lights.hemisphere;

  sunLeft.intensity    = SETTINGS.lights.sunLeft;
  blueLeft.intensity   = SETTINGS.lights.blueLeft;
  whiteLeft.intensity  = SETTINGS.lights.whiteLeft;

  spotLeft.intensity   = SETTINGS.lights.spotLeft;
  spotBlue.intensity   = SETTINGS.lights.spotBlue;
  spotBlueC.intensity  = SETTINGS.lights.spotBlueC;

  spotRight.intensity  = SETTINGS.lights.spotRight;

  sunRight.intensity   = SETTINGS.lights.sunRight;
  blueRight.intensity  = SETTINGS.lights.blueRight;
  whiteRight.intensity = SETTINGS.lights.whiteRight;

  sunFront.intensity   = SETTINGS.lights.sunFront;

}
window.applySettings = applySettings;

// ---------- LIGHT MOTION (Y bob) ----------
const clock = new THREE.Clock();
const baseY = {
  sunLeft:  sunLeft.position.y,
  blueLeft: blueLeft.position.y,
  sunRight: sunRight.position.y,
  blueRight: blueRight.position.y
};
const lightMotion = {
  sunLeft:  { amp: 3.5, speed: 1.00, phase: Math.PI * 2 },
  blueLeft: { amp: 3.0, speed: 1.00, phase: Math.PI * 2 },
  sunRight: { amp: 3.5, speed: 1.00, phase: Math.PI * 2 },
  blueRight:{ amp: 3.0, speed: 1.00, phase: Math.PI * 2 },
};
function oscY(base, { amp, speed, phase }, t) {
  return base + Math.sin(t * speed + phase) * amp;
}

// ---------- EARTH ----------
const textureLoader = new THREE.TextureLoader();
const sphereGeometry = new THREE.SphereGeometry(1.0, 64, 64);
const earthGroup = new THREE.Group(); scene.add(earthGroup);
let globe;

textureLoader.load(
  './textures/map10.png',
  (tex) => {
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    tex.minFilter = THREE.LinearMipMapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;

    globe = new THREE.Mesh(
      sphereGeometry,
      new THREE.MeshStandardMaterial({ map: tex, metalness: 0.1, roughness: 0.9 })
    );
    earthGroup.add(globe);
  },
  undefined,
  () => {
    globe = new THREE.Mesh(
      sphereGeometry,
      new THREE.MeshStandardMaterial({ color: 0x444444, roughness: .9, metalness: 0.1 })
    );
    earthGroup.add(globe);
  }
);

// ---------- DRAG / INERTIA ----------
let isDragging = false;
let lastX = 0, lastY = 0;
let velX = 0, velY = 0;
const damp = 0.92;
const rotSpeed = 0.005;

function onPointerDown(e) {
  isDragging = true;
  const { x, y } = getXY(e);
  lastX = x; lastY = y;
}
function onPointerMove(e) {
  if (!isDragging || !globe) return;
  const { x, y } = getXY(e);
  const dx = x - lastX;
  const dy = y - lastY;
  lastX = x; lastY = y;
  velX = dx * rotSpeed;
  velY = dy * rotSpeed;
  earthGroup.rotation.y += velX;
  earthGroup.rotation.x += velY;
  clampTilt();
}
function onPointerUp(){ isDragging = false; }
function getXY(e){ return e.touches && e.touches.length ? { x:e.touches[0].clientX, y:e.touches[0].clientY } : { x:e.clientX, y:e.clientY }; }
function clampTilt(){
  const maxTilt = Math.PI * 0.45;
  earthGroup.rotation.x = Math.max(-maxTilt, Math.min(maxTilt, earthGroup.rotation.x));
}
renderer.domElement.addEventListener('mousedown', onPointerDown, { passive: true });
renderer.domElement.addEventListener('mousemove', onPointerMove, { passive: true });
window.addEventListener('mouseup', onPointerUp, { passive: true });
renderer.domElement.addEventListener('touchstart', onPointerDown, { passive: true });
renderer.domElement.addEventListener('touchmove', onPointerMove, { passive: true });
window.addEventListener('touchend', onPointerUp, { passive: true });

// ---------- RESPONSIVE ----------
function resizeGlobeForMobile() {
  camera.fov = 50;
  camera.position.set(0, 0.5, 1.6);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => {
  w = window.innerWidth; h = window.innerHeight;
  if (window.innerWidth <= 600) resizeGlobeForMobile();
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
});

// ---------- ANIMATE ----------
function animate() {
  requestAnimationFrame(animate);

  // Globe base spin from SETTINGS
  earthGroup.rotation.y += SETTINGS.spinSpeed;

  // Light bob
  const t = clock.getElapsedTime();
  sunLeft.position.y   = oscY(baseY.sunLeft,  lightMotion.sunLeft,  t);
  blueLeft.position.y  = oscY(baseY.blueLeft, lightMotion.blueLeft, t);
  sunRight.position.y  = oscY(baseY.sunRight, lightMotion.sunRight, t);
  blueRight.position.y = oscY(baseY.blueRight,lightMotion.blueRight,t);

  if (!isDragging) {
    earthGroup.rotation.y += velX;
    earthGroup.rotation.x += velY;
    velX *= damp; velY *= damp;
    clampTilt();
  }

  controls.update();
  renderer.render(scene, camera);
}

applySettings(); // initialize from SETTINGS
animate();
