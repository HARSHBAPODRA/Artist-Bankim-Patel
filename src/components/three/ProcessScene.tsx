import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  MeshDistortMaterial,
  Sphere,
  Cylinder,
  Environment
} from '@react-three/drei';
import * as THREE from 'three';

interface ProcessStepProps {
  step: number;
}

function WaxModel() {
  const ref = useRef<THREE.Mesh>(null);
  const waxColor = useMemo(() => new THREE.Color('#e8d4a8'), []);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} floatIntensity={0.3}>
      <Sphere ref={ref} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color={waxColor}
          metalness={0.1}
          roughness={0.6}
          distort={0.3}
          speed={1.5}
          transparent
          opacity={0.9}
        />
      </Sphere>
    </Float>
  );
}

function MoldFormation() {
  const groupRef = useRef<THREE.Group>(null);
  const clayColor = useMemo(() => new THREE.Color('#6b5344'), []);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.2}>
      <group ref={groupRef}>
        <Cylinder args={[1.2, 1.2, 2, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color={clayColor}
            metalness={0.1}
            roughness={0.9}
          />
        </Cylinder>
        <Sphere args={[0.7, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#e8d4a8"
            metalness={0.1}
            roughness={0.6}
            transparent
            opacity={0.5}
          />
        </Sphere>
      </group>
    </Float>
  );
}

function MetalCasting() {
  const ref = useRef<THREE.Mesh>(null);
  const moltenColor = useMemo(() => new THREE.Color('#ff6b35'), []);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={3} floatIntensity={0.4}>
      <Sphere ref={ref} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color={moltenColor}
          metalness={0.8}
          roughness={0.3}
          distort={0.5}
          speed={3}
          emissive={moltenColor}
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  );
}

function FinalSculpture() {
  const ref = useRef<THREE.Mesh>(null);
  const bronzeColor = useMemo(() => new THREE.Color('#b8860b'), []);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.3}>
      <Sphere ref={ref} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color={bronzeColor}
          metalness={0.95}
          roughness={0.15}
          distort={0.35}
          speed={1.5}
          envMapIntensity={1.2}
        />
      </Sphere>
    </Float>
  );
}

function ProcessStep({ step }: ProcessStepProps) {
  switch (step) {
    case 0:
      return <WaxModel />;
    case 1:
      return <MoldFormation />;
    case 2:
      return <MetalCasting />;
    case 3:
      return <FinalSculpture />;
    default:
      return <WaxModel />;
  }
}

interface ProcessSceneProps {
  activeStep: number;
}

export function ProcessScene({ activeStep }: ProcessSceneProps) {
  return (
    <div className="w-full h-[300px]">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['transparent']} />
        
        <ambientLight intensity={0.4} />
        <spotLight position={[5, 5, 5]} intensity={1} color="#fff5e6" />
        <pointLight position={[-5, -5, 5]} intensity={0.3} color="#b8860b" />
        
        <ProcessStep step={activeStep} />
        
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
