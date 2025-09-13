import React from 'react'
import { useFrame } from '@react-three/fiber'
import { useGame } from '@core/GameContext'
import { Character3D } from '@entities/Character3D'
import { EnvironmentSystem } from '@systems/EnvironmentSystem'
import { Lighting } from '@core/Lighting'

export function Scene() {
  const { state, dispatch } = useGame()

  // Game loop
  useFrame((state, delta) => {
    if (!state.ui.isPaused) {
      // Update environment
      EnvironmentSystem.update(delta * state.ui.gameSpeed, dispatch)
      
      // Update characters
      state.characters.forEach(character => {
        Character3D.update(character, delta * state.ui.gameSpeed, dispatch)
      })
    }
  })

  return (
    <>
      <Lighting />
      
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshLambertMaterial color="#4a7c59" />
      </mesh>

      {/* Environment objects */}
      <EnvironmentSystem />

      {/* Characters */}
      {state.characters.map(character => (
        <Character3D
          key={character.id}
          character={character}
          onSelect={() => dispatch({ type: 'SELECT_CHARACTER', payload: character })}
        />
      ))}

      {/* Debug grid */}
      <gridHelper args={[100, 100]} />
    </>
  )
}
