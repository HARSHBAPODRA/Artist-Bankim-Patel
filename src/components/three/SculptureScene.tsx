import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Environment, 
  Float, 
  MeshDistortMaterial,
  Sphere,
  Torus,
  OrbitControls
} from '@react-three/drei';
import * as THREE from 'three';

function AbstractSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      torusRef.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });

  const bronzeColor = useMemo(() => new THREE.Color('#b8860b'), []);
  const darkBronze = useMemo(() => new THREE.Color('#8B7355'), []);

  return (
    <group ref={groupRef}>
      {/* Main organic form */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <Sphere args={[1.5, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color={bronzeColor}
            metalness={0.9}
            roughness={0.2}
            distort={0.4}
            speed={2}
            envMapIntensity={1}
          />
        </Sphere>
      </Float>

      {/* Orbiting torus */}
      <Torus ref={torusRef} args={[2.2, 0.08, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color={darkBronze}
          metalness={0.95}
          roughness={0.15}
        />
      </Torus>

      {/* Small accent spheres */}
      {[...Array(5)].map((_, i) => (
        <Float key={i} speed={2 + i * 0.5} floatIntensity={0.3}>
          <Sphere
            args={[0.1, 32, 32]}
            position={[
              Math.cos((i / 5) * Math.PI * 2) * 2.5,
              Math.sin((i / 5) * Math.PI * 2) * 0.5,
              Math.sin((i / 5) * Math.PI * 2) * 2.5,
            ]}
          >
            <meshStandardMaterial
              color={bronzeColor}
              metalness={1}
              roughness={0.1}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        color="#fff5e6"
        castShadow
      />
      <spotLight
        position={[-10, -5, -10]}
        angle={0.5}
        penumbra={1}
        intensity={0.5}
        color="#b8860b"
      />
      <pointLight position={[0, -10, 0]} intensity={0.3} color="#8B7355" />
    </>
  );
}

export function SculptureScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#161210']} />
        <fog attach="fog" args={['#161210', 5, 15]} />
        
        <Lighting />
        <AbstractSculpture />
        
        <Environment preset="studio" />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2.5}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
