import React from 'react'
import ReactDOM from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stats } from '@react-three/drei'
import { GameProvider } from '@core/GameContext'
import { Scene } from '@core/Scene'
import { UI } from '@ui/UI'
import './index.css'

function App() {
  return (
    <GameProvider>
      <div className="app">
        <Canvas
          camera={{ position: [10, 10, 10], fov: 60 }}
          shadows
          gl={{ antialias: true, alpha: true }}
        >
          <Environment preset="sunset" />
          <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
          <Stats />
          <Scene />
        </Canvas>
        <UI />
      </div>
    </GameProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
