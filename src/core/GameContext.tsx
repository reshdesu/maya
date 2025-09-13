import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Character, GameState, GameAction } from '@types/game'

interface GameContextType {
  state: GameState
  dispatch: React.Dispatch<GameAction>
}

const GameContext = createContext<GameContextType | undefined>(undefined)

const initialState: GameState = {
  characters: [],
  environment: {
    time: 0,
    weather: 'sunny',
    season: 'spring',
    temperature: 20,
  },
  ui: {
    selectedCharacter: null,
    showCharacterPanel: false,
    gameSpeed: 1,
    isPaused: false,
  },
  simulation: {
    generation: 1,
    totalBirths: 0,
    totalDeaths: 0,
    averageLifespan: 0,
  },
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADD_CHARACTER':
      return {
        ...state,
        characters: [...state.characters, action.payload],
      }
    
    case 'REMOVE_CHARACTER':
      return {
        ...state,
        characters: state.characters.filter(char => char.id !== action.payload),
      }
    
    case 'UPDATE_CHARACTER':
      return {
        ...state,
        characters: state.characters.map(char =>
          char.id === action.payload.id ? { ...char, ...action.payload } : char
        ),
      }
    
    case 'SELECT_CHARACTER':
      return {
        ...state,
        ui: {
          ...state.ui,
          selectedCharacter: action.payload,
          showCharacterPanel: true,
        },
      }
    
    case 'DESELECT_CHARACTER':
      return {
        ...state,
        ui: {
          ...state.ui,
          selectedCharacter: null,
          showCharacterPanel: false,
        },
      }
    
    case 'SET_GAME_SPEED':
      return {
        ...state,
        ui: {
          ...state.ui,
          gameSpeed: action.payload,
        },
      }
    
    case 'TOGGLE_PAUSE':
      return {
        ...state,
        ui: {
          ...state.ui,
          isPaused: !state.ui.isPaused,
        },
      }
    
    case 'UPDATE_ENVIRONMENT':
      return {
        ...state,
        environment: {
          ...state.environment,
          ...action.payload,
        },
      }
    
    case 'UPDATE_SIMULATION_STATS':
      return {
        ...state,
        simulation: {
          ...state.simulation,
          ...action.payload,
        },
      }
    
    default:
      return state
  }
}

interface GameProviderProps {
  children: ReactNode
}

export function GameProvider({ children }: GameProviderProps) {
  const [state, dispatch] = useReducer(gameReducer, initialState)

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider')
  }
  return context
}
