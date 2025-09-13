// Game types and interfaces

export interface Character {
  id: string
  name: string
  age: number
  maxAge: number
  gender: 'male' | 'female' | 'neutral'
  position: {
    x: number
    y: number
    z: number
  }
  needs: {
    hunger: number
    thirst: number
    energy: number
    social: number
    happiness: number
  }
  stats: {
    intelligence: number
    creativity: number
    physical: number
    social: number
  }
  currentAction: string
  isAlive: boolean
  deathCause: string
}

export interface Environment {
  time: number
  weather: 'sunny' | 'cloudy' | 'rainy' | 'windy'
  season: 'spring' | 'summer' | 'autumn' | 'winter'
  temperature: number
}

export interface UIState {
  selectedCharacter: Character | null
  showCharacterPanel: boolean
  gameSpeed: number
  isPaused: boolean
}

export interface SimulationStats {
  generation: number
  totalBirths: number
  totalDeaths: number
  averageLifespan: number
}

export interface GameState {
  characters: Character[]
  environment: Environment
  ui: UIState
  simulation: SimulationStats
}

export type GameAction =
  | { type: 'ADD_CHARACTER'; payload: Character }
  | { type: 'REMOVE_CHARACTER'; payload: string }
  | { type: 'UPDATE_CHARACTER'; payload: Character }
  | { type: 'SELECT_CHARACTER'; payload: Character }
  | { type: 'DESELECT_CHARACTER' }
  | { type: 'SET_GAME_SPEED'; payload: number }
  | { type: 'TOGGLE_PAUSE' }
  | { type: 'UPDATE_ENVIRONMENT'; payload: Partial<Environment> }
  | { type: 'UPDATE_SIMULATION_STATS'; payload: Partial<SimulationStats> }
