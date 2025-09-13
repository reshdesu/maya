# Life Simulation Game 3D - Setup Guide

## Quick Start

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```

3. **Open in Browser:**
   Navigate to `http://localhost:5173`

## Project Features

### ✅ Implemented Features

- **3D Scene**: Three.js-based 3D environment with lighting and shadows
- **Character System**: 3D characters with realistic needs and behaviors
- **AI Behavior**: Autonomous character AI with state machine
- **Life Cycle**: Character aging, needs decay, and death simulation
- **Interactive UI**: Character selection, stats display, and game controls
- **Environment System**: Dynamic weather, seasons, and time cycles
- **Game Controls**: Pause/play, speed control, and character management

### 🎮 Game Controls

- **Mouse**: Click characters to select and view details
- **Orbit Controls**: Drag to rotate camera, scroll to zoom
- **UI Controls**: 
  - Play/Pause button
  - Speed controls (0.5x, 1x, 2x, 5x)
  - Add Character button

### 🧬 Character System

Each character has:
- **Needs**: Hunger, thirst, energy, social, happiness
- **Stats**: Intelligence, creativity, physical, social
- **Life Cycle**: Aging, reproduction potential, death
- **AI Behaviors**: Eating, sleeping, socializing, exploring

### 🌍 Environment System

- **Dynamic Weather**: Sunny, cloudy, rainy, windy
- **Seasons**: Spring, summer, autumn, winter
- **Time Cycle**: Day/night progression
- **Temperature**: Affected by weather and time

## Development

### Project Structure

```
src/
├── core/           # Core game systems
├── entities/       # Character and entity components
├── systems/        # AI and game systems
├── ui/             # React UI components
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

### Key Technologies

- **Three.js**: 3D graphics and rendering
- **React Three Fiber**: React integration for Three.js
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Zustand**: State management

## Next Steps

1. **Enhanced Graphics**: Add 3D models, textures, and animations
2. **Advanced AI**: More complex character behaviors and interactions
3. **Social System**: Character relationships and family structures
4. **Environment Interaction**: Characters interacting with objects
5. **Multiplayer**: Real-time multiplayer support
6. **Mobile Support**: Touch controls and responsive design

## AI Agent Integration

This project is managed by the AI Context Manager and integrates with:
- BlackBlaze AI Assistant for development tasks
- Knowledge propagation system for learning
- Constitutional framework for code quality and ethics
- Real-time collaboration between AI agents

## Troubleshooting

### Common Issues

1. **Port Already in Use**: Change port in `vite.config.ts`
2. **TypeScript Errors**: Run `npm run type-check`
3. **Build Issues**: Run `npm run build` to check for errors

### Performance Tips

- Reduce character count for better performance
- Lower graphics settings for older devices
- Use Chrome/Firefox for best WebGL support
