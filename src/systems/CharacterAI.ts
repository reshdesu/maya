import { Character, GameAction } from '@types/game'

export class CharacterAI {
  static update(character: Character, delta: number, dispatch: React.Dispatch<GameAction>) {
    // Update character needs over time
    this.updateNeeds(character, delta)
    
    // Update character behavior based on needs
    this.updateBehavior(character, delta)
    
    // Update character position
    this.updatePosition(character, delta)
    
    // Update character age
    this.updateAge(character, delta)
    
    // Check for death
    this.checkDeath(character, dispatch)
    
    // Dispatch character update
    dispatch({
      type: 'UPDATE_CHARACTER',
      payload: character
    })
  }

  private static updateNeeds(character: Character, delta: number) {
    const decayRate = delta * 0.1 // Needs decay over time
    
    character.needs.hunger = Math.max(0, character.needs.hunger - decayRate)
    character.needs.thirst = Math.max(0, character.needs.thirst - decayRate * 1.2)
    character.needs.energy = Math.max(0, character.needs.energy - decayRate * 0.8)
    character.needs.social = Math.max(0, character.needs.social - decayRate * 0.5)
    
    // Update happiness based on other needs
    const avgNeed = (character.needs.hunger + character.needs.thirst + 
                    character.needs.energy + character.needs.social) / 4
    character.needs.happiness = avgNeed
  }

  private static updateBehavior(character: Character, delta: number) {
    // Simple AI behavior based on needs
    if (character.needs.hunger < 30) {
      character.currentAction = 'eating'
      character.needs.hunger += delta * 20
    } else if (character.needs.energy < 20) {
      character.currentAction = 'sleeping'
      character.needs.energy += delta * 15
    } else if (character.needs.social < 40) {
      character.currentAction = 'socializing'
      character.needs.social += delta * 10
    } else {
      character.currentAction = 'exploring'
    }
  }

  private static updatePosition(character: Character, delta: number) {
    if (character.currentAction === 'exploring') {
      // Random movement
      const speed = 2.0
      const angle = Math.random() * Math.PI * 2
      
      character.position.x += Math.cos(angle) * speed * delta
      character.position.z += Math.sin(angle) * speed * delta
      
      // Keep within bounds
      character.position.x = Math.max(-20, Math.min(20, character.position.x))
      character.position.z = Math.max(-20, Math.min(20, character.position.z))
    }
  }

  private static updateAge(character: Character, delta: number) {
    character.age += delta * 0.01 // Age in years per second
  }

  private static checkDeath(character: Character, dispatch: React.Dispatch<GameAction>) {
    const criticalNeeds = character.needs.hunger <= 0 || 
                        character.needs.thirst <= 0 || 
                        character.age >= character.maxAge

    if (criticalNeeds && character.isAlive) {
      character.isAlive = false
      character.deathCause = character.age >= character.maxAge ? 'old_age' : 'starvation'
      
      dispatch({
        type: 'UPDATE_SIMULATION_STATS',
        payload: { totalDeaths: 1 }
      })
    }
  }
}
