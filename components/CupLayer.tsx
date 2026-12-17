"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createBeanMesh, createFrappuccino, type BuiltCup, type CupDetail } from "@/lib/cupFactory";
import type { FlavorId } from "@/lib/data";
import { useFlavor } from "@/lib/state";

gsap.registerPlugin(ScrollTrigger);

type Track = {
  w: number;
  h: number;
  d: string;
  visible: string;
  ax: number;
  ay: number;
  ang: number;
};

const EMPTY_TRACK: Track = { w: 10, h: 10, d: "M0 0 L10 10", visible: "", ax: 0, ay: 0, ang: 0 };

export default function CupLayer() {
  const { flavor } = useFlavor();
  const progressRef = useRef(0);
  const reduceRef = useRef(false);
  const readyRef = useRef(false);
  const [mount, setMount] = useState<HTMLElement | null>(null);
  const [track, setTrack] = useState<Track>(EMPTY_TRACK);
  const [detail, setDetail] = useState<CupDetail>("high");

  useEffect(() => {
    setMount(document.getElementById("journey"));
    setDetail(window.innerWidth < 800 ? "low" : "high");
  }, []);

  useEffect(() => {
    if (!mount) return;
    const journey = document.getElementById("journey");
    if (!journey) return;

    const measure = () => {
      const hero = document.getElementById("cup-anchor-hero");
      const quality = document.getElementById("cup-anchor-quality");
      const path = document.getElementById("motion-path") as SVGPathElement | null;
      if (!hero || !quality || !path) return;
      const jr = journey.getBoundingClientRect();
      const center = (el: HTMLElement) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left - jr.left + rect.width / 2,
          y: rect.top - jr.top + rect.height / 2,
        };
      };
      const start = center(hero);
      const end = center(quality);
      const c1x = start.x - jr.width * 0.05;
      const c1y = start.y + (end.y - start.y) * 0.34;
      const c2x = end.x + jr.width * 0.18;
      const c2y = start.y + (end.y - start.y) * 0.68;
      const d = `M ${start.x} ${start.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${end.x} ${end.y}`;
      path.setAttribute("d", d);
      const length = Math.max(path.getTotalLength(), 1);
      let visible = "";
      for (let i = 0; i <= 28; i += 1) {
        const t = 0.55 + (0.34 * i) / 28;
        const point = path.getPointAtLength(length * t);
        visible += `${i === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)} `;
      }
      const head = path.getPointAtLength(length * 0.55);
      const next = path.getPointAtLength(length * 0.59);
      const ang = (Math.atan2(next.y - head.y, next.x - head.x) * 180) / Math.PI;
      readyRef.current = true;
      setTrack({ w: Math.max(jr.width, 1), h: Math.max(jr.height, 1), d, visible, ax: head.x, ay: head.y, ang });
    };

    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    measure();

    const proxy = { p: 0 };
    const tween = reduceRef.current
      ? null
      : gsap.to(proxy, {
          p: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#journey",
            start: "top top",
            endTrigger: "#cup-anchor-quality",
            end: "center 46%",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            progressRef.current = proxy.p;
          },
        });

    const observer = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    observer.observe(journey);
    void document.fonts?.ready.then(() => {
      measure();
      ScrollTrigger.refresh();
    });

    return () => {
      observer.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [mount]);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-30" aria-hidden>
        <Canvas
          dpr={Math.min(window.devicePixelRatio || 1, detail === "low" ? 1.15 : 1.6)}
          camera={{ position: [0, 0, 8], fov: 30, near: 0.1, far: 40 }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          frameloop="always"
          style={{ pointerEvents: "none" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.12;
            gl.domElement.style.pointerEvents = "none";
          }}
        >
          <Studio />
          <ScrollCup flavor={flavor} detail={detail} progressRef={progressRef} reduceRef={reduceRef} readyRef={readyRef} />
        </Canvas>
      </div>
      {mount &&
        createPortal(
          <svg
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full overflow-visible"
            viewBox={`0 0 ${track.w} ${track.h}`}
            preserveAspectRatio="none"
            aria-hidden
          >
            <path id="motion-path" d={track.d} fill="none" stroke="none" />
            <path d={track.visible} fill="none" stroke="white" strokeWidth="1.7" strokeDasharray="1.5 10" strokeLinecap="round" />
            {track.visible && (
              <g transform={`translate(${track.ax} ${track.ay}) rotate(${track.ang})`}>
                <path d="M-12 -7 L2 0 L-12 7" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </svg>,
          mount,
        )}
    </>
  );
}

function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    return () => {
      environment.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);
  return (
    <>
      <ambientLight intensity={0.72} color="#fff8f2" />
      <hemisphereLight args={["#e9fff8", "#4a2e1c", 0.5]} />
    </>
  );
}

function ScrollCup({
  flavor,
  detail,
  progressRef,
  reduceRef,
  readyRef,
}: {
  flavor: FlavorId;
  detail: CupDetail;
  progressRef: MutableRefObject<number>;
  reduceRef: MutableRefObject<boolean>;
  readyRef: MutableRefObject<boolean>;
}) {
  const pivot = useRef<THREE.Group>(null);
  const [logo, setLogo] = useState<THREE.Texture | null>(null);
  const heightRef = useRef(3.2);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load("/siren.png", (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      setLogo(texture);
    });
  }, []);

  const cup = useMemo(() => (logo ? createFrappuccino(flavor, logo, detail) : null), [logo, flavor, detail]);
  const previous = useRef<BuiltCup | null>(null);

  useEffect(() => {
    if (cup) heightRef.current = cup.height;
    if (previous.current && previous.current !== cup) previous.current.dispose();
    previous.current = cup;
  }, [cup]);

  useEffect(() => () => previous.current?.dispose(), []);

  const beans = useMemo(
    () =>
      [
        { pos: [1.55, 0.4, 0.35] as [number, number, number], scale: 0.28, speed: 1.5 },
        { pos: [-1.6, 0.75, 0.1] as [number, number, number], scale: 0.22, speed: 1.2 },
        { pos: [1.15, -0.9, 0.65] as [number, number, number], scale: 0.18, speed: 1.8 },
        { pos: [-1.15, -0.4, -0.5] as [number, number, number], scale: 0.24, speed: 1.1 },
        { pos: [0.4, 1.55, -0.65] as [number, number, number], scale: 0.15, speed: 2 },
      ].map((spec) => {
        const object = createBeanMesh();
        object.scale.setScalar(spec.scale);
        return { ...spec, object };
      }),
    [],
  );

  useFrame((state, delta) => {
    const group = pivot.current;
    const path = document.getElementById("motion-path") as SVGPathElement | null;
    const hero = document.getElementById("cup-anchor-hero");
    const quality = document.getElementById("cup-anchor-quality");
    if (!group || !path || !hero || !quality || !readyRef.current) return;
    const length = path.getTotalLength();
    if (length < 2) return;
    const progress = reduceRef.current ? 0 : progressRef.current;
    const point = path.getPointAtLength(THREE.MathUtils.clamp(progress, 0, 1) * length);
    const matrix = path.getScreenCTM();
    if (!matrix) return;
    const screen = new DOMPoint(point.x, point.y).matrixTransform(matrix);
    const width = window.innerWidth;
    const height = window.innerHeight;
    const camera = state.camera as THREE.PerspectiveCamera;
    const visibleH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const visibleW = visibleH * (width / Math.max(height, 1));
    const bob = Math.sin(state.clock.elapsedTime * 1.25) * height * 0.004;
    group.position.x = (screen.x / width - 0.5) * visibleW;
    group.position.y = -((screen.y + bob) / height - 0.5) * visibleH;
    group.position.z = 0;

    const heroBox = hero.getBoundingClientRect();
    const qualityBox = quality.getBoundingClientRect();
    const target = heroBox.height + (qualityBox.height - heroBox.height) * progress;
    const scale = (target / height) * visibleH / Math.max(heightRef.current, 0.1);
    group.scale.setScalar(THREE.MathUtils.clamp(scale, 0.05, 2.5));

    const tilt = 1 - progress;
    const time = state.clock.elapsedTime;
    group.rotation.y = 0.18 + tilt * 0.5 + Math.sin(time * 0.45) * 0.05;
    group.rotation.z = -0.05 - tilt * 0.26;
    group.rotation.x = tilt * 0.16 + Math.sin(time * 0.7) * 0.015;

    const liquid = group.getObjectByName("liquid");
    if (liquid) liquid.rotation.y += delta * 0.18;

    const visible = screen.y > -160 && screen.y < height + 160;
    state.gl.domElement.style.opacity = visible ? "1" : "0";
  });

  return (
    <group ref={pivot}>
      <pointLight position={[2.4, 2.6, 3.2]} intensity={70} color="#fff4e6" decay={2} />
      <pointLight position={[-2.6, 1.2, -1.7]} intensity={42} color="#d9fff3" decay={2} />
      <pointLight position={[0.4, 2.2, 2.4]} intensity={16} color="#fff1df" decay={2} />
      {cup && <primitive object={cup.pivot} />}
      {beans.map((bean, index) => (
        <Float key={index} speed={bean.speed} rotationIntensity={1.1} floatIntensity={0.55} position={bean.pos}>
          <primitive object={bean.object} />
        </Float>
      ))}
    </group>
  );
}
