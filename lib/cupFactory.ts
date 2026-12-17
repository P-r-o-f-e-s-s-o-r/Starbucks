import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { FlavorId } from "@/lib/data";
import { FLAVORS } from "@/lib/data";

export type CupDetail = "high" | "low";

export type BuiltCup = {
  pivot: THREE.Group;
  height: number;
  dispose: () => void;
};

function swirlTexture(bands: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createLinearGradient(0, 0, 0, 512);
  bands.forEach((color, index) => gradient.addColorStop(index / (bands.length - 1), color));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);
  ctx.globalCompositeOperation = "overlay";
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 236, 214, 0.55)" : "rgba(42, 18, 8, 0.4)";
    ctx.lineWidth = 14 + (i % 3) * 9;
    const base = 28 + i * 54;
    ctx.moveTo(0, base);
    for (let x = 0; x <= 512; x += 12) {
      ctx.lineTo(x, base + Math.sin(x * 0.02 + i * 1.3) * 28);
    }
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
  const gloss = ctx.createLinearGradient(0, 0, 512, 0);
  gloss.addColorStop(0, "rgba(255,255,255,0.0)");
  gloss.addColorStop(0.22, "rgba(255,255,255,0.18)");
  gloss.addColorStop(0.4, "rgba(255,255,255,0)");
  ctx.fillStyle = gloss;
  ctx.fillRect(0, 0, 512, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

function strawTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#007a45";
  ctx.fillRect(0, 0, 64, 256);
  ctx.fillStyle = "#1aa864";
  ctx.fillRect(0, 0, 12, 256);
  ctx.fillStyle = "rgba(255,255,255,0.38)";
  ctx.fillRect(14, 0, 5, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function condensationTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  for (let i = 0; i < 220; i += 1) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const radius = Math.random() * 2.4 + 0.4;
    ctx.fillStyle = `rgba(255,255,255,${0.18 + Math.random() * 0.55})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function shadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  gradient.addColorStop(0, "rgba(0,0,0,0.4)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function createFrappuccino(
  flavorId: FlavorId,
  logo: THREE.Texture | null,
  detail: CupDetail,
): BuiltCup {
  const flavor = FLAVORS[flavorId];
  const seg = detail === "high" ? 72 : 40;
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const geo = <T extends THREE.BufferGeometry>(value: T) => {
    geos.push(value);
    return value;
  };
  const mat = <T extends THREE.Material>(value: T) => {
    mats.push(value);
    return value;
  };

  const content = new THREE.Group();
  const glassMat = mat(
    new THREE.MeshPhysicalMaterial({
      color: "#f4fffb",
      roughness: 0.04,
      metalness: 0,
      transparent: true,
      opacity: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.4,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );

  const cup = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.98, 0.66, 2.05, seg, 1, true)), glassMat);
  cup.renderOrder = 2;
  content.add(cup);

  const base = new THREE.Mesh(geo(new THREE.CircleGeometry(0.64, seg)), glassMat);
  base.rotation.x = -Math.PI / 2;
  base.position.y = -1.02;
  base.renderOrder = 2;
  content.add(base);

  const shine = new THREE.Mesh(
    geo(new THREE.CylinderGeometry(1.005, 0.685, 1.82, seg, 1, true, Math.PI * 1.12, 0.22)),
    mat(
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    ),
  );
  shine.renderOrder = 3;
  content.add(shine);

  const dropsMap = condensationTexture();
  if (dropsMap) {
    const drops = new THREE.Mesh(
      geo(new THREE.CylinderGeometry(1.012, 0.69, 1.7, seg, 1, true)),
      mat(
        new THREE.MeshBasicMaterial({
          map: dropsMap,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        }),
      ),
    );
    drops.position.y = -0.08;
    drops.renderOrder = 3;
    content.add(drops);
  }

  const swirl = swirlTexture(flavor.bands);
  const liquid = new THREE.Mesh(
    geo(new THREE.CylinderGeometry(0.86, 0.6, 1.42, seg)),
    mat(
      new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        map: swirl ?? undefined,
        roughness: 0.32,
        metalness: 0.04,
        clearcoat: 0.4,
        clearcoatRoughness: 0.28,
        sheen: 0.8,
        sheenColor: new THREE.Color("#f3d7b4"),
        sheenRoughness: 0.5,
        envMapIntensity: 0.7,
      }),
    ),
  );
  liquid.name = "liquid";
  liquid.position.y = -0.22;
  content.add(liquid);

  const surface = new THREE.Mesh(
    geo(new THREE.CircleGeometry(0.8, 48)),
    mat(
      new THREE.MeshPhysicalMaterial({
        color: flavor.surface,
        roughness: 0.12,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
    ),
  );
  surface.rotation.x = -Math.PI / 2;
  surface.position.y = 0.49;
  content.add(surface);

  const foam = new THREE.Mesh(
    geo(new THREE.TorusGeometry(0.74, 0.04, 12, 40)),
    mat(new THREE.MeshStandardMaterial({ color: "#f4efe6", roughness: 0.85 })),
  );
  foam.rotation.x = Math.PI / 2;
  foam.position.y = 0.5;
  content.add(foam);

  const iceMat = mat(
    new THREE.MeshPhysicalMaterial({
      color: "#e7f4ff",
      roughness: 0.08,
      metalness: 0,
      transmission: 0.85,
      thickness: 0.45,
      transparent: true,
      opacity: 0.92,
      ior: 1.31,
      clearcoat: 1,
      envMapIntensity: 1,
    }),
  );
  const ices: Array<{ p: [number, number, number]; r: [number, number, number]; s: [number, number, number] }> = [
    { p: [0.22, 0.4, 0.1], r: [0.4, 0.3, 0.5], s: [0.3, 0.22, 0.24] },
    { p: [-0.2, 0.36, -0.06], r: [0.2, 0.9, 0.2], s: [0.24, 0.18, 0.2] },
    { p: [0.02, 0.52, -0.16], r: [0.7, 0.2, 0.4], s: [0.2, 0.16, 0.18] },
    { p: [-0.02, 0.3, 0.2], r: [0.15, 0.5, 0.9], s: [0.22, 0.14, 0.16] },
  ];
  ices.forEach((ice) => {
    const mesh = new THREE.Mesh(geo(new RoundedBoxGeometry(ice.s[0], ice.s[1], ice.s[2], 2, 0.04)), iceMat);
    mesh.position.set(ice.p[0], ice.p[1], ice.p[2]);
    mesh.rotation.set(ice.r[0], ice.r[1], ice.r[2]);
    content.add(mesh);
  });

  const creamGeo = geo(new THREE.SphereGeometry(0.58, detail === "high" ? 48 : 28, detail === "high" ? 32 : 18));
  const position = creamGeo.attributes.position;
  const vertex = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 1) {
    vertex.fromBufferAttribute(position, i);
    if (vertex.y < -0.08) {
      position.setXYZ(i, vertex.x * 0.92, -0.1, vertex.z * 0.92);
      continue;
    }
    const noise =
      Math.sin(vertex.x * 7.2) * Math.cos(vertex.z * 6.4) * 0.11 + Math.sin(vertex.x * 3.1 + vertex.z * 2.2) * 0.06;
    const scale = 1 + noise;
    position.setXYZ(i, vertex.x * scale, vertex.y * (1 + noise * 0.35) + 0.02, vertex.z * scale);
  }
  creamGeo.computeVertexNormals();
  const cream = new THREE.Mesh(
    creamGeo,
    mat(
      new THREE.MeshPhysicalMaterial({
        color: "#f3e6d4",
        roughness: 0.9,
        metalness: 0,
        sheen: 0.7,
        sheenColor: new THREE.Color("#ffffff"),
        clearcoat: 0.12,
      }),
    ),
  );
  cream.position.y = 0.72;
  content.add(cream);
  [
    [0.12, 1.12, 0.28, 0.14],
    [-0.12, 1.06, 0.26, 0.12],
    [0.0, 1.2, 0.22, 0.13],
  ].forEach(([x, y, z, radius]) => {
    const dollop = new THREE.Mesh(geo(new THREE.SphereGeometry(radius, 16, 12)), cream.material);
    dollop.position.set(x, y, z);
    dollop.scale.set(1.05, 0.7, 1);
    content.add(dollop);
  });

  const drizzleMat = mat(
    new THREE.MeshStandardMaterial({
      color: flavor.drizzle,
      roughness: 0.4,
      metalness: 0.04,
      emissive: flavor.drizzle,
      emissiveIntensity: 0.35,
    }),
  );
  const drips = [
    [new THREE.Vector3(0.0, 1.22, 0.34), new THREE.Vector3(0.08, 0.98, 0.52), new THREE.Vector3(0.02, 0.7, 0.58)],
    [new THREE.Vector3(-0.14, 1.16, 0.3), new THREE.Vector3(-0.22, 0.92, 0.48), new THREE.Vector3(-0.1, 0.66, 0.54)],
    [new THREE.Vector3(0.16, 1.14, 0.28), new THREE.Vector3(0.24, 0.9, 0.46), new THREE.Vector3(0.12, 0.64, 0.52)],
  ];
  drips.forEach((points) => {
    content.add(
      new THREE.Mesh(geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 24, 0.055, 8, false)), drizzleMat),
    );
  });

  const strawMap = strawTexture();
  const straw = new THREE.Mesh(
    geo(new THREE.CylinderGeometry(0.055, 0.05, 1.55, 20)),
    mat(
      new THREE.MeshPhysicalMaterial({
        color: "#008248",
        map: strawMap ?? undefined,
        roughness: 0.32,
        metalness: 0.02,
        clearcoat: 0.7,
        clearcoatRoughness: 0.2,
      }),
    ),
  );
  straw.position.set(0.16, 1.62, 0.06);
  straw.rotation.z = -0.32;
  straw.rotation.x = 0.08;
  content.add(straw);

  if (logo) {
    const logoMat = mat(
      new THREE.MeshStandardMaterial({
        map: logo,
        transparent: true,
        roughness: 0.4,
        metalness: 0.04,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        side: THREE.FrontSide,
      }),
    );
    const badge = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.9, 0.82, 0.64, 48, 1, true, -0.5, 1)), logoMat);
    badge.position.y = 0.08;
    badge.renderOrder = 4;
    content.add(badge);
  }

  const pivot = new THREE.Group();
  pivot.add(content);
  const box = new THREE.Box3().setFromObject(content);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  content.position.sub(center);

  const shadowMap = shadowTexture();
  if (shadowMap) {
    const shadow = new THREE.Sprite(
      mat(
        new THREE.SpriteMaterial({
          map: shadowMap,
          transparent: true,
          depthWrite: false,
          opacity: 0.38,
        }),
      ),
    );
    shadow.position.y = -size.y / 2 + 0.02;
    shadow.scale.set(size.y * 0.48, size.y * 0.14, 1);
    pivot.add(shadow);
  }

  return {
    pivot,
    height: size.y,
    dispose() {
      geos.forEach((item) => item.dispose());
      mats.forEach((item) => {
        const mapped = item as THREE.MeshStandardMaterial;
        if (mapped.map && mapped.map !== logo) mapped.map.dispose();
        item.dispose();
      });
    },
  };
}

export function createBeanMesh() {
  const geometry = new THREE.SphereGeometry(1, 28, 18);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const crease = Math.exp(-x * x * 14) * 0.45;
    position.setXYZ(i, x * 1.45, y * 0.58, z * 0.42 * (1 - crease));
  }
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({
    color: "#3a2414",
    roughness: 0.48,
    metalness: 0.12,
  });
  const bean = new THREE.Mesh(geometry, material);
  const slit = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.1, 0.08),
    new THREE.MeshStandardMaterial({ color: "#140905", roughness: 0.9 }),
  );
  const group = new THREE.Group();
  group.add(bean, slit);
  return group;
}
