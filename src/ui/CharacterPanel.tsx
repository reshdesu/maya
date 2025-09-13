import React from 'react'
import { Character } from '@types/game'
import { useGame } from '@core/GameContext'

interface CharacterPanelProps {
  character: Character
}

export function CharacterPanel({ character }: CharacterPanelProps) {
  const { dispatch } = useGame()

  const closePanel = () => {
    dispatch({ type: 'DESELECT_CHARACTER' })
  }

  const getNeedColor = (value: number) => {
    if (value > 80) return '#4ade80'
    if (value > 60) return '#fbbf24'
    if (value > 40) return '#f97316'
    return '#ef4444'
  }

  return (
    <div className="character-panel">
      <div className="panel-header">
        <h3>{character.name}</h3>
        <button onClick={closePanel} className="close-btn">×</button>
      </div>
      
      <div className="panel-content">
        <div className="character-info">
          <div className="info-row">
            <span>Age:</span>
            <span>{Math.floor(character.age)} / {character.maxAge}</span>
          </div>
          <div className="info-row">
            <span>Gender:</span>
            <span>{character.gender}</span>
          </div>
          <div className="info-row">
            <span>Status:</span>
            <span className={character.isAlive ? 'alive' : 'dead'}>
              {character.isAlive ? 'Alive' : 'Dead'}
            </span>
          </div>
          {!character.isAlive && (
            <div className="info-row">
              <span>Death Cause:</span>
              <span>{character.deathCause}</span>
            </div>
          )}
        </div>

        <div className="needs-section">
          <h4>Needs</h4>
          {Object.entries(character.needs).map(([key, value]) => (
            <div key={key} className="need-bar">
              <span className="need-label">{key}:</span>
              <div className="need-progress">
                <div 
                  className="need-fill"
                  style={{ 
                    width: `${value}%`,
                    backgroundColor: getNeedColor(value)
                  }}
                />
                <span className="need-value">{Math.floor(value)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-section">
          <h4>Stats</h4>
          {Object.entries(character.stats).map(([key, value]) => (
            <div key={key} className="stat-row">
              <span>{key}:</span>
              <span>{Math.floor(value)}</span>
            </div>
          ))}
        </div>

        <div className="current-action">
          <h4>Current Action</h4>
          <span className="action-text">{character.currentAction}</span>
        </div>
      </div>
    </div>
  )
}
