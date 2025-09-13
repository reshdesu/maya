import React from 'react'
import { useGame } from '@core/GameContext'

export function SimulationStats() {
  const { state } = useGame()

  return (
    <div className="simulation-stats">
      <div className="stat-item">
        <span className="stat-label">Generation:</span>
        <span className="stat-value">{state.simulation.generation}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Births:</span>
        <span className="stat-value">{state.simulation.totalBirths}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Deaths:</span>
        <span className="stat-value">{state.simulation.totalDeaths}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Avg Lifespan:</span>
        <span className="stat-value">{Math.floor(state.simulation.averageLifespan)}</span>
      </div>
    </div>
  )
}
