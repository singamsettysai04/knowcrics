import { Component, ReactNode, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

export type StadiumCameraMode = 'broadcast' | 'pitch' | 'aerial';

interface StadiumExperience3DProps {
  isNight: boolean;
  cameraMode: StadiumCameraMode;
  showScoreboard: boolean;
}

const CAMERA_TARGETS: Record<
  StadiumCameraMode,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  broadcast: { pos: [0, 12, 26], target: [0, 1.5, 0] },
  pitch: { pos: [4.2, 2.2, 7.5], target: [0, 0.8, 0] },
  aerial: { pos: [0, 34, 10], target: [0, 0, 0] },
};

function StadiumCameraRig({
  mode,
  controlsRef,
}: {
  mode: StadiumCameraMode;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3(...CAMERA_TARGETS[mode].pos));
  const lerpActive = useRef(false);

  useEffect(() => {
    targetVec.current.set(...CAMERA_TARGETS[mode].pos);
    lerpActive.current = true;
    if (controlsRef.current) {
      controlsRef.current.target.set(...CAMERA_TARGETS[mode].target);
      controlsRef.current.update();
    }
  }, [mode, controlsRef]);

  useFrame((_, delta) => {
    if (!lerpActive.current) return;
    camera.position.lerp(targetVec.current, Math.min(delta * 3.8, 1));
    if (camera.position.distanceTo(targetVec.current) < 0.08) {
      lerpActive.current = false;
    }
  });

  return null;
}

function DetailedStumps({ z }: { z: number }) {
  return (
    <group position={[0, 0.02, z]}>
      {[-0.14, 0, 0.14].map((x, idx) => (
        <mesh key={idx} position={[x, 0.36, 0]}>
          <cylinderGeometry args={[0.024, 0.024, 0.72, 10]} />
          <meshStandardMaterial color="#F5C451" roughness={0.35} metalness={0.15} />
        </mesh>
      ))}
      <mesh position={[-0.07, 0.73, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.013, 0.013, 0.13, 8]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.3} />
      </mesh>
      <mesh position={[0.07, 0.73, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.013, 0.013, 0.13, 8]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.3} />
      </mesh>
    </group>
  );
}

function CricketBatShowcase() {
  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.3}>
      <group position={[-2.2, 1.15, 2.2]} rotation={[0.18, 0.6, -0.25]}>
        {/* Handle */}
        <mesh position={[0, 0.62, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.48, 12]} />
          <meshStandardMaterial color="#1E293B" roughness={0.7} />
        </mesh>
        {/* Blade */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.26, 0.9, 0.08]} />
          <meshStandardMaterial color="#D9A05B" roughness={0.48} metalness={0.05} />
        </mesh>
      </group>
    </Float>
  );
}

function SpinningBallShowcase() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.9;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.6) * 0.35;
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={ref} position={[2.2, 1.35, 2.5]}>
        <mesh>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial color="#991B1B" roughness={0.25} metalness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[0.385, 0.016, 12, 48]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function Floodlight({ angle, isNight }: { angle: number; isNight: boolean }) {
  const radius = 22.8;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  return (
    <group position={[x, 0, z]} rotation={[0, -angle + Math.PI / 2, 0]}>
      <mesh position={[0, 7.5, 0]}>
        <cylinderGeometry args={[0.18, 0.38, 15, 8]} />
        <meshStandardMaterial color="#1E293B" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0, 15, 0]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[3.2, 1.4, 0.4]} />
        <meshStandardMaterial
          color={isNight ? '#F8FAFC' : '#94A3B8'}
          emissive={isNight ? '#E0F2FE' : '#000000'}
          emissiveIntensity={isNight ? 2.6 : 0}
          toneMapped={false}
        />
      </mesh>
      {isNight && (
        <mesh position={[0, 9.6, 3.8]} rotation={[-0.65, 0, 0]}>
          <coneGeometry args={[5.2, 13.5, 20, 1, true]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.055}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}
    </group>
  );
}

function AnimatedScoreboard({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <group position={[0, 7.2, -20.5]}>
      {/* Frame */}
      <mesh>
        <boxGeometry args={[10.5, 4.2, 0.45]} />
        <meshStandardMaterial color="#0B111A" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0.24]}>
        <planeGeometry args={[9.8, 3.6]} />
        <meshStandardMaterial
          color="#04070D"
          emissive="#00FF87"
          emissiveIntensity={0.14}
        />
      </mesh>
      <Html position={[0, 0, 0.35]} transform distanceFactor={14} center>
        <div className="w-[260px] rounded-xl bg-[#04070D]/95 border border-[#00FF87]/50 px-4 py-3 text-center select-none pointer-events-none">
          <div className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#F5C451]">
            KNOWCRICS ARENA • SAMPLE
          </div>
          <div className="mt-1 flex items-center justify-between font-display text-sm font-black text-white">
            <span>IND 174/3</span>
            <span className="text-[#00FF87] text-[10px]">28.4 OV</span>
          </div>
          <div className="text-[9px] font-mono text-slate-300 mt-1">
            TARGET 287 • CRR 6.07
          </div>
        </div>
      </Html>
    </group>
  );
}

function StadiumWorld({ isNight, cameraMode, showScoreboard }: StadiumExperience3DProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const angles = useMemo(
    () => [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3],
    []
  );

  return (
    <>
      <color attach="background" args={[isNight ? '#04070D' : '#1E3A5F']} />
      <fog attach="fog" args={[isNight ? '#04070D' : '#1E3A5F', 24, 65]} />

      <ambientLight intensity={isNight ? 0.42 : 0.9} />
      <directionalLight
        position={isNight ? [12, 22, 10] : [20, 32, 18]}
        intensity={isNight ? 1.1 : 1.9}
        color={isNight ? '#CBD5E1' : '#FFFBEB'}
      />
      {isNight && (
        <>
          <pointLight position={[0, 14, 0]} intensity={1.6} color="#00FF87" distance={40} />
          <pointLight position={[-14, 14, -12]} intensity={1.1} color="#F5C451" distance={40} />
        </>
      )}

      <StadiumCameraRig mode={cameraMode} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.06}
        minDistance={6}
        maxDistance={46}
        maxPolarAngle={Math.PI / 2.05}
      />

      {/* Outfield */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[17.5, 64]} />
        <meshStandardMaterial color={isNight ? '#0A3622' : '#156A3B'} roughness={0.9} />
      </mesh>
      {[5.5, 9.5, 13.5].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
          <ringGeometry args={[r - 0.85, r, 64]} />
          <meshStandardMaterial color={isNight ? '#0E4A2E' : '#1B7D46'} roughness={0.9} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[7.4, 7.55, 64]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.4} />
      </mesh>
      {/* Boundary Rope */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <torusGeometry args={[16.2, 0.09, 10, 96]} />
        <meshStandardMaterial
          color="#00FF87"
          emissive="#00FF87"
          emissiveIntensity={isNight ? 0.65 : 0.25}
        />
      </mesh>

      {/* Pitch & Creases */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <planeGeometry args={[1.7, 9.0]} />
        <meshStandardMaterial color="#C2A378" roughness={0.95} />
      </mesh>
      {[-3.6, 3.6].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, z]}>
          <planeGeometry args={[2.2, 0.06]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      ))}
      <DetailedStumps z={-4.0} />
      <DetailedStumps z={4.0} />

      {/* Interactive 3D Bat & Ball Showcase */}
      <CricketBatShowcase />
      <SpinningBallShowcase />

      {/* Tiered Stadium Seating Bowl */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[22.5, 17.5, 4.4, 64, 1, true]} />
        <meshStandardMaterial color="#0F1726" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      {[1.6, 3.0, 4.4].map((y, idx) => (
        <mesh key={y} rotation={[Math.PI / 2, 0, 0]} position={[0, y, 0]}>
          <torusGeometry args={[18.8 + idx * 1.6, 0.06, 8, 96]} />
          <meshBasicMaterial
            color={idx === 1 ? '#00FF87' : '#F5C451'}
            transparent
            opacity={isNight ? (idx === 1 ? 0.55 : 0.3) : 0.2}
          />
        </mesh>
      ))}

      {/* Floodlight Towers */}
      {angles.map((a, i) => (
        <Floodlight key={i} angle={a} isNight={isNight} />
      ))}

      {/* Animated Scoreboard */}
      <AnimatedScoreboard show={showScoreboard} />

      {isNight && (
        <Sparkles count={90} scale={[26, 10, 26]} size={1.6} speed={0.3} color="#00FF87" opacity={0.4} />
      )}
    </>
  );
}

class Stadium3DErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#0B111A] text-slate-400 text-sm p-6 text-center">
          Interactive 3D Stadium requires WebGL, which is unavailable in this browser environment.
        </div>
      );
    }
    return this.props.children;
  }
}

export function StadiumExperience3D(props: StadiumExperience3DProps) {
  return (
    <Stadium3DErrorBoundary>
      <div className="w-full h-[500px] sm:h-[600px] rounded-3xl overflow-hidden border border-white/15 bg-[#04070D]">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-slate-400">
              Loading Interactive 3D Stadium...
            </div>
          }
        >
          <Canvas dpr={[1, 1.5]} camera={{ position: CAMERA_TARGETS.broadcast.pos, fov: 45, near: 0.1, far: 140 }}>
            <StadiumWorld {...props} />
          </Canvas>
        </Suspense>
      </div>
    </Stadium3DErrorBoundary>
  );
}
