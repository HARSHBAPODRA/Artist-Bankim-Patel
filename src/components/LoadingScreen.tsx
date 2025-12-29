import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Cylinder, Torus } from '@react-three/drei';
import * as THREE from 'three';

// 3D Sculpture Building Animation
interface SculptureBuildingProps {
  progress: number;
}

function SculptureBuilding({ progress }: SculptureBuildingProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <spotLight position={[5, 10, 7]} intensity={1} color="#fff5e6" />
      <spotLight position={[-5, 5, -5]} intensity={0.5} color="#b8860b" />
      
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Base - always visible */}
        <Cylinder args={[0.3, 0.4, 0.2, 32]} position={[0, -1, 0]}>
          <meshStandardMaterial color="#8B7355" metalness={0.9} roughness={0.2} />
        </Cylinder>

        {/* Middle section - appears at 30% */}
        {progress >= 30 && (
          <Cylinder args={[0.25, 0.3, 0.8, 32]} position={[0, -0.5, 0]}>
            <meshStandardMaterial 
              color="#b8860b" 
              metalness={0.9} 
              roughness={0.2}
              opacity={Math.min(1, (progress - 30) / 20)}
              transparent
            />
          </Cylinder>
        )}

        {/* Upper section - appears at 50% */}
        {progress >= 50 && (
          <Cylinder args={[0.2, 0.25, 0.6, 32]} position={[0, 0.2, 0]}>
            <meshStandardMaterial 
              color="#b8860b" 
              metalness={0.9} 
              roughness={0.2}
              opacity={Math.min(1, (progress - 50) / 20)}
              transparent
            />
          </Cylinder>
        )}

        {/* Head/Sphere - appears at 70% */}
        {progress >= 70 && (
          <Sphere args={[0.3, 32, 32]} position={[0, 0.7, 0]}>
            <meshStandardMaterial 
              color="#b8860b" 
              metalness={0.9} 
              roughness={0.2}
              opacity={Math.min(1, (progress - 70) / 20)}
              transparent
            />
          </Sphere>
        )}

        {/* Details/Torus - appears at 85% */}
        {progress >= 85 && (
          <Torus args={[0.35, 0.08, 16, 50]} position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial 
              color="#8B7355" 
              metalness={0.95} 
              roughness={0.15}
              opacity={Math.min(1, (progress - 85) / 15)}
              transparent
            />
          </Torus>
        )}

        {/* Particles/sparks during building */}
        {progress < 100 && (
          <>
            {[...Array(20)].map((_, i) => (
              <mesh
                key={i}
                position={[
                  Math.sin(i * 0.5) * 0.8,
                  Math.cos(i * 0.3) * 0.6 + 0.2,
                  Math.cos(i * 0.7) * 0.8,
                ]}
              >
                <boxGeometry args={[0.02, 0.02, 0.02]} />
                <meshStandardMaterial
                  color="#ffd700"
                  emissive="#ffd700"
                  emissiveIntensity={0.5}
                  opacity={Math.random() * 0.5}
                  transparent
                />
              </mesh>
            ))}
          </>
        )}
      </group>
    </>
  );
}

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setShowContent(true);
            setTimeout(onComplete, 500);
          }, 500);
          return 100;
        }
        return prev + 1.5;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!showContent && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center"
        >
          {/* 3D Sculpture Building Scene */}
          <div className="w-full h-[60vh] max-w-2xl mb-8">
            <Canvas
              camera={{ position: [0, 0, 4], fov: 50 }}
              gl={{ antialias: true, alpha: true }}
              dpr={[1, 2]}
            >
              <color attach="background" args={['transparent']} />
              <SculptureBuilding progress={progress} />
            </Canvas>
          </div>

          {/* Loading Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="text-center px-6"
          >
            <h2 className="font-display text-3xl md:text-4xl text-cream mb-4">
              Crafting Your Experience
            </h2>
            <p className="text-cream-muted font-sans text-sm md:text-base mb-8">
              Sculpting timeless art, one moment at a time...
            </p>

            {/* Progress Bar */}
            <div className="w-64 md:w-80 h-1 bg-border/30 rounded-full overflow-hidden mx-auto mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-primary/50 via-primary to-primary/50"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>

            {/* Progress Percentage */}
            <motion.p
              className="text-primary font-sans text-sm tracking-widest"
              key={progress}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              {Math.round(progress)}%
            </motion.p>
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.5, 0.3, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 2,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

