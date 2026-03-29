"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Line, Html } from "@react-three/drei";
import * as THREE from "three";

interface Satellite {
  noradId: number;
  name: string;
  type: string;
}

interface CollisionGroup {
  id: string;
  isCollision: boolean;
}

interface SatelliteGlobeProps {
  satellites: Satellite[];
  collisionGroups: CollisionGroup[];
}

function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <Sphere ref={meshRef} args={[2, 64, 64]}>
      <meshStandardMaterial
        color="#1a3a52"
        roughness={0.8}
        metalness={0.2}
        wireframe={false}
      />
    </Sphere>
  );
}

function EarthGrid() {
  const gridLines = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const radius = 2.02;

    for (let lat = -60; lat <= 60; lat += 30) {
      const points: THREE.Vector3[] = [];
      const latRad = (lat * Math.PI) / 180;
      for (let lng = 0; lng <= 360; lng += 5) {
        const lngRad = (lng * Math.PI) / 180;
        points.push(
          new THREE.Vector3(
            radius * Math.cos(latRad) * Math.cos(lngRad),
            radius * Math.sin(latRad),
            radius * Math.cos(latRad) * Math.sin(lngRad),
          ),
        );
      }
      lines.push(points);
    }

    for (let lng = 0; lng < 360; lng += 30) {
      const points: THREE.Vector3[] = [];
      const lngRad = (lng * Math.PI) / 180;
      for (let lat = -90; lat <= 90; lat += 5) {
        const latRad = (lat * Math.PI) / 180;
        points.push(
          new THREE.Vector3(
            radius * Math.cos(latRad) * Math.cos(lngRad),
            radius * Math.sin(latRad),
            radius * Math.cos(latRad) * Math.sin(lngRad),
          ),
        );
      }
      lines.push(points);
    }

    return lines;
  }, []);

  return (
    <>
      {gridLines.map((points, i) => (
        <Line
          key={i}
          points={points}
          color="#22d3ee"
          lineWidth={0.5}
          opacity={0.3}
          transparent
        />
      ))}
    </>
  );
}

function SatelliteMarker({
  satellite,
  hasCollision,
}: {
  satellite: Satellite;
  hasCollision: boolean;
}) {
  const markerRef = useRef<THREE.Mesh>(null);

  const position = useMemo(() => {
    const seed = satellite.noradId;
    const lat = ((seed * 37) % 180) - 90;
    const lng = ((seed * 73) % 360) - 180;
    const latRad = (lat * Math.PI) / 180;
    const lngRad = (lng * Math.PI) / 180;
    const radius = satellite.type === "GEO" ? 3.5 : 2.5;

    return new THREE.Vector3(
      radius * Math.cos(latRad) * Math.cos(lngRad),
      radius * Math.sin(latRad),
      radius * Math.cos(latRad) * Math.sin(lngRad),
    );
  }, [satellite]);

  useFrame((state) => {
    if (markerRef.current && hasCollision) {
      markerRef.current.scale.setScalar(
        1 + Math.sin(state.clock.elapsedTime * 4) * 0.2,
      );
    }
  });

  return (
    <group position={position}>
      <mesh ref={markerRef}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color={hasCollision ? "#ef4444" : "#22d3ee"}
          emissive={hasCollision ? "#ef4444" : "#22d3ee"}
          emissiveIntensity={hasCollision ? 0.8 : 0.4}
        />
      </mesh>
      <Html
        position={[0.15, 0.1, 0]}
        style={{
          color: hasCollision ? "#ef4444" : "#22d3ee",
          fontSize: "10px",
          fontFamily: "monospace",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          textShadow: "0 0 10px currentColor",
        }}
      >
        {satellite.name}
      </Html>
    </group>
  );
}

function OrbitRing({
  radius,
  color,
  opacity = 0.3,
}: {
  radius: number;
  color: string;
  opacity?: number;
}) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius,
        ),
      );
    }
    return pts;
  }, [radius]);

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1}
      opacity={opacity}
      transparent
    />
  );
}

function DebrisParticles() {
  const particlesRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
      const radius = 2.3 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.0005;
      particlesRef.current.rotation.x += 0.0002;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[particles, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#f97316"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function SatelliteGlobe({
  satellites,
  collisionGroups,
}: SatelliteGlobeProps) {
  const collisionSatelliteIds = new Set(
    collisionGroups.flatMap((cg) =>
      cg.isCollision ? ["collision-" + cg.id] : [],
    ),
  );

  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 2, 6], fov: 45 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#22d3ee" />

        <Earth />
        <EarthGrid />
        <DebrisParticles />

        <OrbitRing radius={2.5} color="#22d3ee" opacity={0.2} />
        <OrbitRing radius={3.5} color="#22d3ee" opacity={0.15} />

        {satellites.map((sat) => (
          <SatelliteMarker
            key={sat.noradId}
            satellite={sat}
            hasCollision={collisionSatelliteIds.has("collision-" + sat.noradId)}
          />
        ))}

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={4}
          maxDistance={12}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
