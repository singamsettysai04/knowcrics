import { Component, ReactNode, Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { FieldingPosition } from '../../types/cricket';

export type GroundCameraView = 'perspective' | 'top' | 'side';

interface InteractiveGround3DProps {
  positions: FieldingPosition[];
  selectedId: string | null;
  onSelectPosition: (pos: FieldingPosition) => void;
  cameraView: GroundCameraView;
}

const CAMERA_PRESETS: Record<GroundCameraView, { pos: [number, number, number]; target: [number, number, number] }> = {
  perspective: { pos: [0, 15, 22], target: [0, 0, 1] },
  top: { pos: [0, 32, 0.01], target: [0, 0, 0] },
  side: { pos: [24, 6, 0], target: [0, 0, 0] },
};

function CameraRig({
  view,
  controlsRef,
}: {
  view: GroundCameraView;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...CAMERA_PRESETS[view].pos));
  const animating = useRef(false);

  useEffect(() => {
    targetPos.current.set(...CAMERA_PRESETS[view].pos);
    animating.current = true;
    if (controlsRef.current) {
      controlsRef.current.target.set(...CAMERA_PRESETS[view].target);
      controlsRef.current.update();
    }
  }, [view, controlsRef]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    camera.position.lerp(targetPos.current, Math.min(delta * 4, 1));
    if (camera.position.distanceTo(targetPos.current) < 0.08) {
      animating.current = false;
    }
  });

  return null;
}

function PlayerFigure({
  position,
  color,
  label,
}: {
  position: [number, number, number];
  color: string;
  label?: string;
}) {
  return (
    <group position={position}>
      {/* Torso */}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.16, 0.14, 0.56, 10]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
      </mesh>
      {label && (
        <Html position={[0, 1.3, 0]} center distanceFactor={18}>
          <span className="px-1.5 py-0.5 rounded bg-black/75 border border-white/20 text-[9px] font-mono text-white whitespace-nowrap pointer-events-none">
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

function StumpsAndCreases({ z }: { z: number }) {
  const dir = z > 0 ? -1 : 1;
  return (
    <group position={[0, 0.02, z]}>
      {/* 3 Stumps */}
      {[-0.14, 0, 0.14].map((x, idx) => (
        <mesh key={idx} position={[x, 0.36, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.72, 8]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
      ))}
      {/* Bowling Crease */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <planeGeometry args={[1.9, 0.05]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      {/* Popping (Batting) Crease 4ft in front */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, dir * 0.65]}>
        <planeGeometry args={[2.4, 0.055]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      {/* Return Creases */}
      {[-0.95, 0.95].map((x, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.005, dir * 0.1]}>
          <planeGeometry args={[0.05, 1.5]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      ))}
    </group>
  );
}

function GroundScene({
  positions,
  selectedId,
  onSelectPosition,
  cameraView,
}: InteractiveGround3DProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <>
      <color attach="background" args={['#04070D']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[14, 24, 12]} intensity={1.3} color="#F0F9FF" />
      <pointLight position={[0, 14, 0]} intensity={1.1} color="#00FF87" distance={45} />

      <CameraRig view={cameraView} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        minDistance={8}
        maxDistance={42}
        maxPolarAngle={Math.PI / 2.08}
      />

      {/* Outfield */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[17.5, 64]} />
        <meshStandardMaterial color="#0A3B24" roughness={0.92} />
      </mesh>

      {/* Mowing Rings */}
      {[5, 9.5, 13.5].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
          <ringGeometry args={[r - 0.85, r, 64]} />
          <meshStandardMaterial color="#0E4E30" roughness={0.92} />
        </mesh>
      ))}

      {/* 30-Yard Inner Circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[7.4, 7.55, 64]} />
        <meshBasicMaterial color="#E2E8F0" transparent opacity={0.45} />
      </mesh>

      {/* Boundary Rope */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <torusGeometry args={[16.2, 0.09, 10, 96]} />
        <meshStandardMaterial color="#00FF87" emissive="#00FF87" emissiveIntensity={0.5} />
      </mesh>

      {/* Stadium Bowl */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[21, 17.6, 3.6, 64, 1, true]} />
        <meshStandardMaterial color="#0B111A" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>

      {/* 22-Yard Pitch */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <planeGeometry args={[1.7, 9.0]} />
        <meshStandardMaterial color="#C2A378" roughness={0.95} />
      </mesh>

      <StumpsAndCreases z={-4.0} />
      <StumpsAndCreases z={4.0} />

      {/* Core Players on Pitch: Striker, Non-Striker, Wicketkeeper, Bowler */}
      <PlayerFigure position={[-0.35, 0, 3.3]} color="#38BDF8" label="Batter (Striker)" />
      <PlayerFigure position={[0.45, 0, -3.3]} color="#38BDF8" label="Non-Striker" />
      <PlayerFigure position={[0, 0, 5.1]} color="#F5C451" label="Wicketkeeper" />
      <PlayerFigure position={[0.25, 0, -4.7]} color="#EF4444" label="Bowler" />

      {/* 19 Interactive Fielding Position Markers */}
      {positions.map((pos) => {
        const isSelected = pos.id === selectedId;
        return (
          <group
            key={pos.id}
            position={pos.coords}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPosition(pos);
            }}
          >
            {/* Base Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
              <ringGeometry args={[0.32, 0.52, 24]} />
              <meshBasicMaterial
                color={isSelected ? '#F5C451' : '#00FF87'}
                transparent
                opacity={isSelected ? 0.95 : 0.6}
              />
            </mesh>
            {/* Marker Sphere / Fielder */}
            <mesh position={[0, isSelected ? 0.52 : 0.35, 0]}>
              <sphereGeometry args={[isSelected ? 0.32 : 0.24, 16, 16]} />
              <meshStandardMaterial
                color={isSelected ? '#F5C451' : '#00FF87'}
                emissive={isSelected ? '#F5C451' : '#00FF87'}
                emissiveIntensity={isSelected ? 0.8 : 0.35}
              />
            </mesh>
            <Html position={[0, 0.95, 0]} center distanceFactor={22}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPosition(pos);
                }}
                className={`px-2 py-0.5 rounded-md text-[10px] font-mono whitespace-nowrap border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#F5C451] text-[#04070D] border-[#F5C451] font-bold shadow-lg scale-110'
                    : 'bg-[#04070D]/85 text-slate-200 border-white/20 hover:border-[#00FF87] hover:text-[#00FF87]'
                }`}
              >
                {pos.name}
              </button>
            </Html>
          </group>
        );
      })}
    </>
  );
}

class GroundErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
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
          3D WebGL view is unavailable on this browser/device. Use the interactive position list beside this panel to explore every fielding position.
        </div>
      );
    }
    return this.props.children;
  }
}

export function InteractiveGround3D(props: InteractiveGround3DProps) {
  return (
    <GroundErrorBoundary>
      <div className="w-full h-[460px] sm:h-[540px] rounded-3xl overflow-hidden border border-white/15 bg-[#04070D] relative">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-slate-400">
              Loading 3D Cricket Ground...
            </div>
          }
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: CAMERA_PRESETS.perspective.pos, fov: 45, near: 0.1, far: 140 }}
          >
            <GroundScene {...props} />
          </Canvas>
        </Suspense>
      </div>
    </GroundErrorBoundary>
  );
}
