import React from 'react'
import { useGame } from '@core/GameContext'

export function GameControls() {
  const { state, dispatch } = useGame()

  const togglePause = () => {
    dispatch({ type: 'TOGGLE_PAUSE' })
  }

  const setGameSpeed = (speed: number) => {
    dispatch({ type: 'SET_GAME_SPEED', payload: speed })
  }

  const addCharacter = () => {
    const newCharacter = {
      id: Date.now().toString(),
      name: `Character ${state.characters.length + 1}`,
      age: Math.random() * 50 + 18,
      maxAge: 100,
      gender: Math.random() > 0.5 ? 'male' : 'female',
      position: {
        x: (Math.random() - 0.5) * 40,
        y: 0,
        z: (Math.random() - 0.5) * 40
      },
      needs: {
        hunger: Math.random() * 100,
        thirst: Math.random() * 100,
        energy: Math.random() * 100,
        social: Math.random() * 100,
        happiness: Math.random() * 100
      },
      stats: {
        intelligence: Math.random() * 100,
        creativity: Math.random() * 100,
        physical: Math.random() * 100,
        social: Math.random() * 100
      },
      currentAction: 'exploring',
      isAlive: true,
      deathCause: ''
    }

    dispatch({ type: 'ADD_CHARACTER', payload: newCharacter })
  }

  return (
    <div className="game-controls">
      <button 
        onClick={togglePause}
        className={`control-btn ${state.ui.isPaused ? 'paused' : 'playing'}`}
      >
        {state.ui.isPaused ? '▶️' : '⏸️'}
      </button>
      
      <div className="speed-controls">
        <button onClick={() => setGameSpeed(0.5)} className={state.ui.gameSpeed === 0.5 ? 'active' : ''}>
          0.5x
        </button>
        <button onClick={() => setGameSpeed(1)} className={state.ui.gameSpeed === 1 ? 'active' : ''}>
          1x
        </button>
        <button onClick={() => setGameSpeed(2)} className={state.ui.gameSpeed === 2 ? 'active' : ''}>
          2x
        </button>
        <button onClick={() => setGameSpeed(5)} className={state.ui.gameSpeed === 5 ? 'active' : ''}>
          5x
        </button>
      </div>

      <button onClick={addCharacter} className="add-character-btn">
        + Add Character
      </button>
    </div>
  )
}
