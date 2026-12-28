import { Component, ReactNode, Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { FloatingParticles } from './FloatingParticles';

function CricketStumps({ positionZ }: { positionZ: number }) {
  return (
    <group position={[0, 0.02, positionZ]}>
      {[-0.14, 0, 0.14].map((x, idx) => (
        <mesh key={idx} position={[x, 0.36, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.72, 10]} />
          <meshStandardMaterial color="#E5C07B" roughness={0.45} metalness={0.1} />
        </mesh>
      ))}
      {/* Bails */}
      <mesh position={[-0.07, 0.73, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.13, 8]} />
        <meshStandardMaterial color="#F5C451" roughness={0.4} />
      </mesh>
      <mesh position={[0.07, 0.73, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.13, 8]} />
        <meshStandardMaterial color="#F5C451" roughness={0.4} />
      </mesh>
    </group>
  );
}

function FloodlightTower({
  angle,
  radius,
}: {
  angle: number;
  radius: number;
}) {
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;

  return (
    <group position={[x, 0, z]} rotation={[0, -angle + Math.PI / 2, 0]}>
      {/* Tower Mast */}
      <mesh position={[0, 7.5, 0]}>
        <cylinderGeometry args={[0.18, 0.38, 15, 8]} />
        <meshStandardMaterial color="#1E293B" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* Floodlight Head */}
      <mesh position={[0, 15, 0]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[2.8, 1.3, 0.35]} />
        <meshStandardMaterial
          color="#E2E8F0"
          emissive="#E0F2FE"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
      {/* Subtle Volumetric Beam Cone */}
      <mesh position={[0, 9.8, 3.8]} rotation={[-0.65, 0, 0]}>
        <coneGeometry args={[4.8, 13, 20, 1, true]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.045}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function FloatingCricketBall() {
  const ballRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock, pointer }) => {
    if (!ballRef.current) return;
    const t = clock.getElapsedTime();
    ballRef.current.rotation.y = t * (hovered ? 1.4 : 0.45) + pointer.x * 0.6;
    ballRef.current.rotation.x = Math.sin(t * 0.5) * 0.25 + pointer.y * 0.3;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.9}>
      <group
        ref={ballRef}
        position={[3.4, 2.5, 4.8]}
        scale={hovered ? 1.14 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Leather Sphere */}
        <mesh>
          <sphereGeometry args={[0.72, 36, 36]} />
          <meshStandardMaterial
            color="#991B1B"
            roughness={0.28}
            metalness={0.18}
            emissive="#450A0A"
            emissiveIntensity={0.35}
          />
        </mesh>
        {/* Stitched Seam Ring */}
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[0.725, 0.024, 12, 64]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0.2, 0.08]}>
          <torusGeometry args={[0.722, 0.014, 10, 64]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function StadiumArchitecture() {
  const stadiumGroup = useRef<THREE.Group>(null);

  const towerAngles = useMemo(
    () => [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3],
    []
  );

  useFrame(({ clock, camera, pointer }) => {
    const t = clock.getElapsedTime();
    // Slow cinematic camera drift + subtle mouse parallax
    camera.position.x = Math.sin(t * 0.08) * 3.5 + pointer.x * 1.4;
    camera.position.y = 7.2 + Math.sin(t * 0.12) * 0.6 + pointer.y * 0.7;
    camera.position.z = 17.5 + Math.cos(t * 0.08) * 1.5;
    camera.lookAt(0, 1.1, 0);
  });

  return (
    <group ref={stadiumGroup}>
      {/* Outfield Grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[17, 64]} />
        <meshStandardMaterial color="#0A3622" roughness={0.9} metalness={0.05} />
      </mesh>

      {/* Mowing Rings */}
      {[5, 9, 13].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
          <ringGeometry args={[r - 0.8, r, 64]} />
          <meshStandardMaterial color="#0E4A2E" roughness={0.9} />
        </mesh>
      ))}

      {/* 30-Yard Inner Circle Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[7.45, 7.55, 64]} />
        <meshBasicMaterial color="#CBD5E1" transparent opacity={0.35} />
      </mesh>

      {/* Boundary Rope */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <torusGeometry args={[16.2, 0.08, 10, 96]} />
        <meshStandardMaterial
          color="#00FF87"
          emissive="#00FF87"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* 22-Yard Cricket Pitch */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <planeGeometry args={[1.6, 8.8]} />
        <meshStandardMaterial color="#B89B72" roughness={0.95} />
      </mesh>

      {/* Popping Creases */}
      {[-3.6, 3.6].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, z]}>
          <planeGeometry args={[2.1, 0.06]} />
          <meshBasicMaterial color="#F8FAFC" />
        </mesh>
      ))}

      {/* Stumps at both ends */}
      <CricketStumps positionZ={-4.0} />
      <CricketStumps positionZ={4.0} />

      {/* Stadium Bowl / Tiered Stands */}
      <mesh position={[0, 2.2, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[22.5, 17.5, 4.4, 64, 1, true]} />
        <meshStandardMaterial
          color="#0B111A"
          roughness={0.85}
          metalness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Glowing Stadium Ring Tiers */}
      {[1.5, 3.1, 4.4].map((y, idx) => (
        <mesh key={y} rotation={[Math.PI / 2, 0, 0]} position={[0, y, 0]}>
          <torusGeometry args={[18.8 + idx * 1.6, 0.05, 8, 96]} />
          <meshBasicMaterial
            color={idx === 1 ? '#00FF87' : '#38BDF8'}
            transparent
            opacity={idx === 1 ? 0.45 : 0.22}
          />
        </mesh>
      ))}

      {/* 6 Stadium Floodlight Towers */}
      {towerAngles.map((angle, i) => (
        <FloodlightTower key={i} angle={angle} radius={22.8} />
      ))}

      {/* Interactive Floating Cricket Ball */}
      <FloatingCricketBall />

      {/* Atmospheric Particles & Sparkles */}
      <FloatingParticles count={240} />
      <Sparkles count={60} scale={[22, 8, 22]} size={1.6} speed={0.25} color="#00FF87" opacity={0.35} />
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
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

function StadiumFallback() {
  return (
    <div className="absolute inset-0 bg-stadium-radial overflow-hidden">
      <div className="absolute inset-0 stadium-grid-bg opacity-40" />
      <div className="absolute bottom-[-18%] left-1/2 -translate-x-1/2 w-[120vw] h-[55vh] rounded-[100%] border border-[#00FF87]/25 bg-gradient-to-t from-[#00FF87]/10 via-[#0F1726]/60 to-transparent blur-[1px]" />
    </div>
  );
}

export function StadiumScene({ lowPower = false }: { lowPower?: boolean }) {
  if (lowPower) {
    return <StadiumFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StadiumFallback />}>
      <div className="absolute inset-0 w-full h-full">
        <Suspense fallback={<StadiumFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 7.2, 17.5], fov: 46, near: 0.1, far: 120 }}
            gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
          >
            <color attach="background" args={['#04070D']} />
            <fog attach="fog" args={['#04070D', 18, 52]} />
            <ambientLight intensity={0.45} />
            <directionalLight position={[12, 22, 10]} intensity={1.35} color="#E0F2FE" />
            <pointLight position={[0, 12, 0]} intensity={1.4} color="#00FF87" distance={32} />
            <pointLight position={[-12, 14, -12]} intensity={1.1} color="#F5C451" distance={35} />
            <StadiumArchitecture />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}
