import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { FLAVORS, type FlavorId } from "@/lib/data";
import { createFrappuccino } from "@/lib/cupFactory";

function loadLogo() {
  return new Promise<THREE.Texture>((resolve, reject) => {
    new THREE.TextureLoader().load(
      "/siren.png",
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 8;
        texture.needsUpdate = true;
        resolve(texture);
      },
      undefined,
      reject,
    );
  });
}

export async function bakeAll(): Promise<Record<string, string>> {
  if (typeof document === "undefined") return {};
  const logo = await loadLogo();
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(1.5);
  renderer.setSize(560, 740, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.AmbientLight("#fff8f0", 0.7));
  scene.add(new THREE.HemisphereLight("#e7fff6", "#3a2418", 0.55));

  const camera = new THREE.PerspectiveCamera(28, 560 / 740, 0.1, 100);
  const shots: Record<string, string> = {};

  try {
    for (const id of Object.keys(FLAVORS) as FlavorId[]) {
      const cup = createFrappuccino(id, logo, "high");
      cup.pivot.rotation.set(0.08, 0.42, -0.14);
      scene.add(cup.pivot);
      const key = new THREE.PointLight("#fff4e6", 90, 0, 2);
      key.position.set(2.2, 2.4, 3);
      const rim = new THREE.PointLight("#d7fff2", 60, 0, 2);
      rim.position.set(-2.4, 1.2, -1.6);
      const top = new THREE.PointLight("#ffffff", 36, 0, 2);
      top.position.set(0.2, 3.2, 1.2);
      scene.add(key, rim, top);
      const distance = (cup.height / 2) / Math.tan((28 * Math.PI) / 360) * 1.12;
      camera.position.set(0.2, 0.05, distance);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      shots[id] = renderer.domElement.toDataURL("image/png");
      scene.remove(cup.pivot, key, rim, top);
      cup.dispose();
    }
  } finally {
    logo.dispose();
    scene.environment?.dispose();
    pmrem.dispose();
    renderer.dispose();
  }

  return shots;
}
