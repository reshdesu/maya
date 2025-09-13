import React from 'react'
import { useFrame } from '@react-three/fiber'
import { useGame } from '@core/GameContext'
import { Character } from '@types/game'
import { CharacterAI } from '@systems/CharacterAI'

interface Character3DProps {
  character: Character
  onSelect: () => void
}

export function Character3D({ character, onSelect }: Character3DProps) {
  const { dispatch } = useGame()

  useFrame((state, delta) => {
    if (!state.ui.isPaused) {
      // Update character AI and behavior
      CharacterAI.update(character, delta, dispatch)
    }
  })

  // Calculate character color based on needs
  const getCharacterColor = () => {
    const avgNeed = (character.needs.hunger + character.needs.thirst + 
                    character.needs.energy + character.needs.social + 
                    character.needs.happiness) / 5
    
    if (avgNeed > 80) return '#4ade80' // Green - healthy
    if (avgNeed > 60) return '#fbbf24' // Yellow - okay
    if (avgNeed > 40) return '#f97316' // Orange - struggling
    return '#ef4444' // Red - critical
  }

  // Calculate character size based on age
  const getCharacterSize = () => {
    const ageRatio = character.age / character.maxAge
    return 0.5 + (ageRatio * 0.5) // Size between 0.5 and 1.0
  }

  return (
    <mesh
      position={[character.position.x, character.position.y, character.position.z]}
      onClick={onSelect}
      castShadow
    >
      <sphereGeometry args={[getCharacterSize(), 16, 16]} />
      <meshLambertMaterial color={getCharacterColor()} />
      
      {/* Character name label */}
      <CharacterLabel name={character.name} />
      
      {/* Need indicators */}
      <NeedIndicators needs={character.needs} />
    </mesh>
  )
}

function CharacterLabel({ name }: { name: string }) {
  return (
    <mesh position={[0, 1.5, 0]}>
      <planeGeometry args={[2, 0.5]} />
      <meshBasicMaterial color="#000000" transparent opacity={0.7} />
    </mesh>
  )
}

function NeedIndicators({ needs }: { needs: Character['needs'] }) {
  const needBars = Object.entries(needs).map(([key, value], index) => (
    <mesh key={key} position={[0, -1.5 - (index * 0.2), 0]}>
      <planeGeometry args={[value / 50, 0.1]} />
      <meshBasicMaterial 
        color={value > 50 ? '#4ade80' : value > 25 ? '#fbbf24' : '#ef4444'} 
        transparent 
        opacity={0.8} 
      />
    </mesh>
  ))

  return <>{needBars}</>
}
