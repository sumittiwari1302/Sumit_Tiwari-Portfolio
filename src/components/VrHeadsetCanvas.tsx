"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface VrHeadsetCanvasProps {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function createRoundedVisorShape(w: number, h: number, r: number, noseCutout = false) {
  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  if (noseCutout) {
    shape.lineTo(-0.24, -h);
    shape.quadraticCurveTo(0, -h + 0.21, 0.24, -h);
  }
  shape.lineTo(w - r, -h);
  shape.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(w, h - r);
  shape.absarc(w - r, h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-w + r, h);
  shape.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-w, -h + r);
  shape.absarc(-w + r, -h + r, r, Math.PI, (3 * Math.PI) / 2, false);
  return shape;
}

function bendPanoramic(geo: THREE.BufferGeometry, radiusX: number, radiusY: number) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const curveX = (radiusX - Math.cos(x / radiusX) * radiusX) * 0.85;
    const curveY = (radiusY - Math.cos(y / radiusY) * radiusY) * 0.28;
    pos.setZ(i, z - curveX - curveY);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function WhiteVrHeadsetMesh({ scrollRef, pointerRef }: VrHeadsetCanvasProps) {
  const rootRef = useRef<THREE.Group>(null);

  const outerFrameGeo = useMemo(() => {
    const shape = createRoundedVisorShape(1.12, 0.49, 0.3, true);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelSegments: 14,
      steps: 1,
      bevelSize: 0.09,
      bevelThickness: 0.11,
      curveSegments: 24,
    });
    geo.center();
    return bendPanoramic(geo, 2.05, 2.6);
  }, []);

  const frontGlassGeo = useMemo(() => {
    const shape = createRoundedVisorShape(1.03, 0.43, 0.25, true);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelSegments: 10,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.06,
      curveSegments: 24,
    });
    geo.center();
    return bendPanoramic(geo, 1.98, 2.5);
  }, []);

  const cushionGeo = useMemo(() => {
    const shape = createRoundedVisorShape(1.0, 0.42, 0.24, true);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 10,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.065,
      curveSegments: 20,
    });
    geo.center();
    return bendPanoramic(geo, 2.2, 2.8);
  }, []);

  // Sculpted Overhead Crown Tension Strap (completes authentic Quest/Vision VR silhouette)
  const topStrapGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.34, 0.25),
      new THREE.Vector3(0, 0.72, -0.18),
      new THREE.Vector3(0, 0.68, -0.78),
      new THREE.Vector3(0, 0.14, -1.2),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.048, 10, false);
  }, []);

  const flatStrapGeo = useMemo(() => {
    const outerRadiusX = 1.15;
    const outerRadiusZ = 1.24;
    const innerRadiusX = 1.09;
    const innerRadiusZ = 1.18;
    const band = new THREE.Shape();
    const steps = 48;

    for (let i = 0; i <= steps; i++) {
      const theta = -0.14 + (i / steps) * (Math.PI + 0.28);
      const x = Math.cos(theta) * outerRadiusX;
      const y = -Math.sin(theta) * outerRadiusZ;
      if (i === 0) band.moveTo(x, y);
      else band.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const theta = -0.14 + (i / steps) * (Math.PI + 0.28);
      const x = Math.cos(theta) * innerRadiusX;
      const y = -Math.sin(theta) * innerRadiusZ;
      band.lineTo(x, y);
    }
    band.closePath();

    const geo = new THREE.ExtrudeGeometry(band, {
      depth: 0.25,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.015,
      bevelThickness: 0.015,
    });
    geo.rotateX(Math.PI / 2);
    geo.translate(0, 0.125, 0.08);
    return geo;
  }, []);

  useFrame((state, delta) => {
    const p = scrollRef.current;
    const ptr = pointerRef.current;
    const t = state.clock.getElapsedTime();
    if (!rootRef.current) return;

    const spinT = Math.max(0, Math.min(1, (p - 0.42) / 0.36));
    const zoomT = Math.max(0, Math.min(1, (p - 0.76) / 0.21));

    const scrollRotY = -0.58 + spinT * (Math.PI * 2 + 1.62);
    const targetRotY = scrollRotY + ptr.x * 0.24 + Math.sin(t * 0.7) * 0.03;
    const targetRotX = -ptr.y * 0.13 + 0.09 * (1 - spinT);

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 9),
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 9),
    );

    const scale = 0.88 + spinT * 0.14 + Math.pow(zoomT, 1.75) * 12.0;
    rootRef.current.scale.setScalar(scale);
    rootRef.current.position.y = Math.sin(t * 1.15) * 0.025;
  });

  return (
    <group ref={rootRef}>
      {/* Brushed Satin Aluminum / Pearl Visor Housing */}
      <mesh geometry={outerFrameGeo} position={[0, 0, 0.34]}>
        <meshPhysicalMaterial
          color="#ebe9e0"
          metalness={0.28}
          roughness={0.26}
          clearcoat={0.55}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Curved Dark Obsidian Front Glass Shield */}
      <mesh geometry={frontGlassGeo} position={[0, 0, 0.49]}>
        <meshPhysicalMaterial
          color="#121417"
          metalness={0.65}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Subtle Front Optical Tracking Sensor Lenses on Curved Shield */}
      <mesh position={[-0.68, -0.06, 0.46]} rotation={[Math.PI * 0.5, 0, 0.2]}>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 24]} />
        <meshStandardMaterial color="#272a30" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0.68, -0.06, 0.46]} rotation={[Math.PI * 0.5, 0, -0.2]}>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 24]} />
        <meshStandardMaterial color="#272a30" metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Soft Contoured Light-Seal Cushion Cushion */}
      <mesh geometry={cushionGeo} position={[0, 0, 0.12]}>
        <meshStandardMaterial color="#222428" metalness={0.04} roughness={0.86} />
      </mesh>

      {/* Twin Optical Fresnel Lenses inside Eye-Cups */}
      {[-0.43, 0.43].map((lx) => (
        <group key={lx} position={[lx, 0.02, -0.03]}>
          <mesh rotation={[Math.PI * 0.5, 0, 0]}>
            <cylinderGeometry args={[0.31, 0.34, 0.05, 36]} />
            <meshStandardMaterial color="#191b1e" metalness={0.3} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, -0.015]} rotation={[Math.PI * 0.5, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.04, 36]} />
            <meshPhysicalMaterial
              color="#0b0d12"
              metalness={0.85}
              roughness={0.06}
              clearcoat={1}
            />
          </mesh>
        </group>
      ))}

      {/* Tapered Capsule Side Temple Hinges */}
      <mesh position={[-1.12, 0, 0.08]} rotation={[Math.PI * 0.5, 0, 0]}>
        <capsuleGeometry args={[0.075, 0.36, 8, 16]} />
        <meshStandardMaterial color="#dedbd0" metalness={0.32} roughness={0.34} />
      </mesh>
      <mesh position={[1.12, 0, 0.08]} rotation={[Math.PI * 0.5, 0, 0]}>
        <capsuleGeometry args={[0.075, 0.36, 8, 16]} />
        <meshStandardMaterial color="#dedbd0" metalness={0.32} roughness={0.34} />
      </mesh>

      {/* Woven Knit Headband Strap & Overhead Crown Support */}
      <mesh geometry={flatStrapGeo}>
        <meshStandardMaterial color="#d8d5c9" metalness={0.02} roughness={0.88} />
      </mesh>
      <mesh geometry={topStrapGeo}>
        <meshStandardMaterial color="#cfccc0" metalness={0.04} roughness={0.84} />
      </mesh>
    </group>
  );
}

class CanvasBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function VrHeadsetCanvas({
  scrollRef,
  pointerRef,
}: VrHeadsetCanvasProps) {
  const fallback = (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/vr-headset.png"
      alt="VR headset centerpiece"
      className="w-[320px] sm:w-[460px] h-auto select-none"
    />
  );

  return (
    <CanvasBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.08, 4.9], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.75} color="#ffffff" />
        <directionalLight position={[3, 4, 5]} intensity={1.55} color="#ffffff" />
        <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#d8631f" />
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#ffffff"
            position={[0, 4, 3]}
            rotation={[Math.PI / 3, 0, 0]}
            scale={[10, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#f1f0eb"
            position={[-5, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[8, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#e25531"
            position={[5, -2, -3]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[6, 3, 1]}
          />
        </Environment>
        <WhiteVrHeadsetMesh scrollRef={scrollRef} pointerRef={pointerRef} />
      </Canvas>
    </CanvasBoundary>
  );
}
