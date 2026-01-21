// src/Background.jsx
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

function RotatingStars() {
  const ref = useRef();
  useFrame(() => {
    if(ref.current) {
      ref.current.rotation.x -= 0.0005;
      ref.current.rotation.y -= 0.0005;
    }
  });

  return (
    <group ref={ref}>
      {/* Increased 'factor' to 7 to make stars bigger and brighter */}
      <Stars radius={100} depth={50} count={5000} factor={7} saturation={0} fade speed={1} />
    </group>
  );
}

export default function Background() {
  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100vw', 
      height: '100vh', 
      zIndex: -1, 
      /* We use a gradient here instead of solid black for a "space" look */
      background: 'radial-gradient(circle at center, #1a1a1a 0%, #000000 100%)' 
    }}>
      <Canvas camera={{ position: [0, 0, 1] }}>
        <RotatingStars />
      </Canvas>
    </div>
  );
}