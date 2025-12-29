import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  MeshDistortMaterial,
  Sphere,
  Torus,
  Box,
  Cylinder,
  Environment
} from '@react-three/drei';
import * as THREE from 'three';

interface SculptureProps {
  position: [number, number, number];
  type: 'organic' | 'geometric' | 'abstract' | 'classical';
  isActive: boolean;
}

function Sculpture({ position, type, isActive }: SculptureProps) {
  const ref = useRef<THREE.Group>(null);
  const bronzeColor = useMemo(() => new THREE.Color('#b8860b'), []);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * (isActive ? 0.3 : 0.1);
      const scale = isActive ? 1.2 : 1;
      ref.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
    }
  });

  const renderShape = () => {
    switch (type) {
      case 'organic':
        return (
          <Sphere args={[0.8, 64, 64]}>
            <MeshDistortMaterial
              color={bronzeColor}
              metalness={0.9}
              roughness={0.2}
              distort={0.5}
              speed={2}
            />
          </Sphere>
        );
      case 'geometric':
        return (
          <group>
            <Box args={[0.8, 0.8, 0.8]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
              <meshStandardMaterial color={bronzeColor} metalness={0.9} roughness={0.15} />
            </Box>
            <Torus args={[0.6, 0.1, 16, 50]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color="#8B7355" metalness={0.95} roughness={0.1} />
            </Torus>
          </group>
        );
      case 'abstract':
        return (
          <group>
            <Cylinder args={[0.3, 0.5, 1.2, 32]} position={[0, 0, 0]}>
              <meshStandardMaterial color={bronzeColor} metalness={0.9} roughness={0.2} />
            </Cylinder>
            <Sphere args={[0.4, 32, 32]} position={[0, 0.8, 0]}>
              <MeshDistortMaterial
                color="#8B7355"
                metalness={0.85}
                roughness={0.25}
                distort={0.3}
                speed={1.5}
              />
            </Sphere>
          </group>
        );
      case 'classical':
        return (
          <group>
            <Cylinder args={[0.2, 0.4, 1.5, 32]} position={[0, 0, 0]}>
              <meshStandardMaterial color={bronzeColor} metalness={0.9} roughness={0.2} />
            </Cylinder>
            <Torus args={[0.35, 0.08, 16, 50]} position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color="#8B7355" metalness={0.95} roughness={0.15} />
            </Torus>
            <Sphere args={[0.25, 32, 32]} position={[0, 1.1, 0]}>
              <meshStandardMaterial color={bronzeColor} metalness={0.9} roughness={0.2} />
            </Sphere>
          </group>
        );
    }
  };

  return (
    <Float speed={1.5} floatIntensity={0.3}>
      <group ref={ref} position={position}>
        {renderShape()}
      </group>
    </Float>
  );
}

interface GallerySceneProps {
  activeIndex: number;
}

export function GalleryScene({ activeIndex }: GallerySceneProps) {
  const sculptures: { type: SculptureProps['type']; position: [number, number, number] }[] = [
    { type: 'organic', position: [-4, 0, 0] },
    { type: 'geometric', position: [-2.4, 0, 0] },
    { type: 'abstract', position: [-0.8, 0, 0] },
    { type: 'classical', position: [0.8, 0, 0] },
    { type: 'organic', position: [2.4, 0, 0] },
    { type: 'geometric', position: [4, 0, 0] },
  ];

  return (
    <div className="w-full h-[400px]">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['transparent']} />
        
        <ambientLight intensity={0.3} />
        <spotLight position={[5, 10, 7]} intensity={1} color="#fff5e6" />
        <spotLight position={[-5, 5, -5]} intensity={0.5} color="#b8860b" />
        
        {sculptures.map((sculpture, index) => (
          <Sculpture
            key={index}
            type={sculpture.type}
            position={sculpture.position}
            isActive={activeIndex === index}
          />
        ))}
        
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
