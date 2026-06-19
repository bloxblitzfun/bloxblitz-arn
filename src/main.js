// bloxblitz-arena — game client entry (skeleton).
//
// The production client is vanilla Three.js with no build step. This skeleton
// mirrors its bones: an isometric orthographic camera over a contoured voxel
// grid, rendered with InstancedMesh, plus the hooks where the RTS systems plug
// in (input, A* pathfinding, fog of war, HUD).
import * as THREE from 'three';

const TILE = 1;
const MAP = 80; // 80x80 voxel battlefield (see BLUEPRINT)

// ---- Renderer ----------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f1a);

// ---- Isometric orthographic camera ------------------------------------------
function makeCamera() {
  const aspect = window.innerWidth / window.innerHeight;
  const d = 28;
  const cam = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 1000);
  cam.position.set(MAP, MAP, MAP); // classic RTS iso angle
  cam.lookAt(MAP / 2, 0, MAP / 2);
  return cam;
}
let camera = makeCamera();

// ---- Lighting ----------------------------------------------------------------
scene.add(new THREE.HemisphereLight(0xffffff, 0x223044, 0.9));
const sun = new THREE.DirectionalLight(0xffffff, 0.8);
sun.position.set(40, 80, 20);
scene.add(sun);

// ---- Voxel terrain (InstancedMesh) ------------------------------------------
// One standardized cube pipeline drives every block, unit, and building.
function buildTerrain() {
  const geo = new THREE.BoxGeometry(TILE, TILE, TILE);
  const mat = new THREE.MeshStandardMaterial({ color: 0x2f6d3a });
  const mesh = new THREE.InstancedMesh(geo, mat, MAP * MAP);
  const m = new THREE.Matrix4();
  let i = 0;
  for (let x = 0; x < MAP; x++) {
    for (let z = 0; z < MAP; z++) {
      // 4 elevation tiers from a cheap height function (placeholder for the
      // real contoured generator).
      const h = Math.floor((Math.sin(x * 0.2) + Math.cos(z * 0.2) + 2) * 1.0);
      m.makeTranslation(x, h * 0.5, z);
      mesh.setMatrixAt(i++, m);
    }
  }
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}
scene.add(buildTerrain());

// ---- System hooks (wired by the full client) --------------------------------
// import { AStar } from './systems/pathfinding.js'
// import { FogOfWar } from './systems/fog.js'
// import { Hud } from './ui/hud.js'
// import { BloxBlitzClient } from '@bloxblitz/gateway'  // economy + profile sync

// ---- Resize + render loop ----------------------------------------------------
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera = makeCamera();
});

function tick() {
  requestAnimationFrame(tick);
  // updateUnits(); updateFog(); updateHud();
  renderer.render(scene, camera);
}
tick();
