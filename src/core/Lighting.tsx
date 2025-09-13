import React from 'react'
import { DirectionalLight, AmbientLight } from '@react-three/drei'

export function Lighting() {
  return (
    <>
      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.4} color="#ffffff" />
      
      {/* Main directional light (sun) */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        color="#ffd700"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      {/* Secondary light for fill */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.3}
        color="#87ceeb"
      />
    </>
  )
}
