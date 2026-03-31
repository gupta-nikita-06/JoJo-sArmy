import { useEffect, useState } from 'react'
import './App.css'
import SetupScreen from './pages/SetupScreen'
import HomeScreen from './pages/HomeScreen'

function App() {
  const [screen, setScreen] = useState('splash')
  const [username, setUsername] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen('setup')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (screen === 'setup') {
    return (
      <SetupScreen
        onContinue={(name) => {
          setUsername(name)
          setScreen('home')
        }}
      />
    )
  }

  if (screen === 'home') {
    return <HomeScreen username={username} />
  }

  return (
    <div className="app">
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <div className="splash-container">
        <div className="logo-circle">
          <div className="logo-icon">⌁</div>
        </div>

        <h1 className="app-name">NearLink</h1>
        <p className="tagline">Offline Connections, Real-Time Sharing</p>

        <div className="loader"></div>
      </div>
    </div>
  )
}

export default App