import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleSphere = () => {
  const pointsRef = useRef();

  // Generate random points in a sphere
  const [positions, mathColors] = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Use spherical coordinates for uniform distribution
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 2.5 + Math.random() * 0.1; // radius

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Mix blue and white for colors
      const isAccent = Math.random() > 0.8;
      color.set(isAccent ? '#4d94ff' : '#ffffff');
      
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={mathColors} stride={3}>
      <PointMaterial
        transparent
        vertexColors
        size={0.015}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const Background3D = () => {
  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <color attach="background" args={['#030303']} />
        
        {/* Ambient lighting and fog to create depth */}
        <ambientLight intensity={0.1} />
        <fog attach="fog" args={['#030303', 4, 10]} />
        
        <ParticleSphere />
        
        {/* Core sphere to give solidity */}
        <Sphere args={[2.45, 64, 64]}>
          <meshBasicMaterial color="#000000" />
        </Sphere>
      </Canvas>
    </div>
  );
};

export default Background3D;
