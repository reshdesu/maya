import React from 'react'
import { useGame } from '@core/GameContext'
import { CharacterPanel } from '@ui/CharacterPanel'
import { GameControls } from '@ui/GameControls'
import { SimulationStats } from '@ui/SimulationStats'

export function UI() {
  const { state } = useGame()

  return (
    <div className="ui-overlay">
      {/* Top HUD */}
      <div className="top-hud">
        <SimulationStats />
        <GameControls />
      </div>

      {/* Character Panel */}
      {state.ui.showCharacterPanel && state.ui.selectedCharacter && (
        <CharacterPanel character={state.ui.selectedCharacter} />
      )}

      {/* Environment Info */}
      <div className="environment-info">
        <div className="info-item">
          <span>Time: {Math.floor(state.environment.time)}</span>
        </div>
        <div className="info-item">
          <span>Weather: {state.environment.weather}</span>
        </div>
        <div className="info-item">
          <span>Season: {state.environment.season}</span>
        </div>
        <div className="info-item">
          <span>Temperature: {state.environment.temperature}°C</span>
        </div>
      </div>

      {/* Character Count */}
      <div className="character-count">
        <span>Characters: {state.characters.length}</span>
      </div>
    </div>
  )
}
