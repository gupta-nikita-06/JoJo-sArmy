import { useState } from 'react'

function SetupScreen({ onContinue }) {
  const [name, setName] = useState('')
  const [focused, setFocused] = useState(false)

  const handleContinue = () => {
    if (!name.trim()) return
    onContinue(name)
  }

  return (
    <div style={{
      width: '100vw', height: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: `
        radial-gradient(circle at top left, rgba(0,217,255,0.08), transparent 30%),
        radial-gradient(circle at bottom right, rgba(0,217,255,0.06), transparent 25%),
        linear-gradient(180deg, #07111a 0%, #0a1622 100%)
      `,
      fontFamily: "'Exo 2', sans-serif",
    }}>
      {/* Glows */}
      <div style={{
        position: 'absolute', width: 220, height: 220, borderRadius: '50%',
        background: 'rgba(0,217,255,0.1)', filter: 'blur(80px)',
        top: '15%', left: '20%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: 260, height: 260, borderRadius: '50%',
        background: 'rgba(0,180,255,0.07)', filter: 'blur(80px)',
        bottom: '12%', right: '18%', pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 1, textAlign: 'center',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(0,217,255,0.15)',
        borderRadius: 28, padding: '44px 48px',
        maxWidth: 420, width: '90%',
        boxShadow: '0 30px 80px rgba(0,0,0,0.4), 0 0 40px rgba(0,217,255,0.06)',
        backdropFilter: 'blur(10px)',
      }}>
        {/* Logo */}
        <div style={{
          width: 62, height: 62, borderRadius: '50%',
          border: '2px solid #00d9ff', color: '#00d9ff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, margin: '0 auto 22px',
          boxShadow: '0 0 20px rgba(0,217,255,0.25)',
          background: 'rgba(0,217,255,0.05)',
        }}>⌁</div>

        <h2 style={{
          fontFamily: "'Orbitron', sans-serif",
          color: '#f4fbff', fontSize: 22, fontWeight: 700,
          letterSpacing: 0.5, marginBottom: 10,
        }}>Set up your profile</h2>
        <p style={{
          color: '#89a1b4', fontSize: 14, lineHeight: 1.6,
          marginBottom: 28,
        }}>Enter your display name to start secure nearby communication.</p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={e => setName(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={e => e.key === 'Enter' && handleContinue()}
          style={{
            width: '100%', padding: '14px 18px',
            background: 'rgba(255,255,255,0.05)',
            border: `1.5px solid ${focused ? '#00d9ff' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: 14, color: '#f4fbff', fontSize: 15,
            outline: 'none', boxSizing: 'border-box', marginBottom: 16,
            transition: 'border-color 0.2s, box-shadow 0.2s',
            boxShadow: focused ? '0 0 0 3px rgba(0,217,255,0.12)' : 'none',
            fontFamily: "'Exo 2', sans-serif",
          }}
        />

        <button
          onClick={handleContinue}
          disabled={!name.trim()}
          style={{
            width: '100%', padding: '14px',
            background: name.trim()
              ? 'linear-gradient(90deg, #00d9ff 0%, #00a8cc 100%)'
              : 'rgba(255,255,255,0.08)',
            border: 'none', borderRadius: 14,
            color: name.trim() ? '#041019' : '#4a6a7a',
            fontSize: 15, fontWeight: 700, cursor: name.trim() ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s',
            boxShadow: name.trim() ? '0 6px 20px rgba(0,217,255,0.3)' : 'none',
            fontFamily: "'Exo 2', sans-serif",
            letterSpacing: 0.5,
          }}
        >Continue →</button>
      </div>
    </div>
  )
}

export default SetupScreen
