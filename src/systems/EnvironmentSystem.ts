import React from 'react'
import { GameAction } from '@types/game'

export class EnvironmentSystem {
  static update(delta: number, dispatch: React.Dispatch<GameAction>) {
    // Update time of day
    const timeIncrement = delta * 0.1
    dispatch({
      type: 'UPDATE_ENVIRONMENT',
      payload: { time: timeIncrement }
    })

    // Update weather based on time
    const weatherCycle = Math.sin(Date.now() * 0.0001) * 0.5 + 0.5
    let weather = 'sunny'
    if (weatherCycle < 0.3) weather = 'rainy'
    else if (weatherCycle < 0.6) weather = 'cloudy'
    else if (weatherCycle < 0.8) weather = 'windy'

    dispatch({
      type: 'UPDATE_ENVIRONMENT',
      payload: { weather }
    })

    // Update temperature based on weather and time
    let baseTemp = 20
    if (weather === 'rainy') baseTemp -= 5
    else if (weather === 'cloudy') baseTemp -= 2
    else if (weather === 'windy') baseTemp -= 3

    const timeOfDay = (Date.now() * 0.001) % 24
    const tempVariation = Math.sin(timeOfDay * Math.PI / 12) * 10
    const temperature = baseTemp + tempVariation

    dispatch({
      type: 'UPDATE_ENVIRONMENT',
      payload: { temperature }
    })

    // Update season based on time
    const seasonCycle = Math.sin(Date.now() * 0.00001) * 0.5 + 0.5
    let season = 'spring'
    if (seasonCycle < 0.25) season = 'winter'
    else if (seasonCycle < 0.5) season = 'spring'
    else if (seasonCycle < 0.75) season = 'summer'
    else season = 'autumn'

    dispatch({
      type: 'UPDATE_ENVIRONMENT',
      payload: { season }
    })
  }
}
