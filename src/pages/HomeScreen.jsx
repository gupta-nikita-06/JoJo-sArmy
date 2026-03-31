import { useState } from 'react'

const CHATS = [
  { id: 1, name: 'Nikita Gupta', msg: 'What do you think about our plans?', time: '10:00pm', online: true },
  { id: 2, name: 'Shaan Sayed', msg: 'Sounds great, let me check it.', time: '9:45pm', online: true },
  { id: 3, name: 'Soumya Agrawal', msg: 'I will be there in 5 mins!', time: '9:30pm', online: false },
  { id: 4, name: 'Vishnu Kumar', msg: 'Can we reschedule the call?', time: '8:12pm', online: true },
  
]

const MESSAGES = [
  { id: 1, from: 'Nikita Gupta', text: 'What do you think about our plans for this product launch?', time: '09:25', isMine: false },
  { id: 2, from: 'Nikita Gupta', text: 'It looks to me like you have a lot planned before your deadline. I would suggest you push your deadline back so you have time to run a successful advertising campaign.', time: '09:28', isMine: false },
  { id: 3, from: 'me', text: 'I would suggest you discuss this further with the advertising team.', time: '09:41', isMine: true },
  { id: 4, from: 'me', text: 'I am very busy at the moment and on top of everything, I forgot to send the brief!', time: '09:41', isMine: true },
]

const NOTIFICATIONS = [
  { id: 1, name: 'Nikita Gupta', time: '23 hours ago', msg: 'We gotta finish this quick.' },
  { id: 2, name: 'Soumya Agrawal', time: '3 hours ago', msg: 'I am working on backend right now' },
  { id: 3, name: 'Shaan Sayed', time: 'Yesterday', msg: 'The presentation is ready!' },
  { id: 4, name: 'Vishnu Kumar', time: '23 hours ago', msg: 'I will be there in some time.' },
]


const avatarColors = {
  SK: '#e74c8b', CN: '#4c9be7', NJ: '#e7974c', SD: '#4ce7c4',
  MC: '#9b4ce7', JD: '#e7e44c', NT: '#e74c4c', CH: '#4ce760',
  DY: '#c44ce7', AU: '#4cb8e7', TH: '#e7a44c', CS: '#4ce79b', XV: '#e74c7a',
}
const getInitials = (name) =>
  name.split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()

function Avatar({ initials, size = 38 }) {

  const colors = [
    '#00d9ff', '#4ce7c4', '#e74c8b', '#4c9be7',
    '#e7974c', '#9b4ce7', '#4ce760', '#c44ce7',
    '#4cb8e7', '#e74c4c'
  ]

  const index =
    initials.charCodeAt(0) + initials.charCodeAt(1 || 0)

  const bg = colors[index % colors.length]

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg + '22',
      border: `2px solid ${bg}55`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.32,
      fontWeight: 600,
      color: bg,
      flexShrink: 0,
      fontFamily: "'Exo 2', sans-serif",
    }}>
      {initials}
    </div>
  )
}

export default function HomeScreen({ username }) {
  const [activeTab, setActiveTab] = useState('Direct')
  const [activeChat, setActiveChat] = useState(CHATS[0])
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(MESSAGES)
  const [navItem, setNavItem] = useState('chat')

  const handleSend = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev, {
      id: prev.length + 1, from: 'me',
      text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMine: true
    }])
    setInput('')
  }

  return (
    <div style={{
      display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden',
      background: '#07111a', fontFamily: "'Exo 2', sans-serif",
    }}>

      {/* LEFT SIDEBAR */}
      <div style={{
        width: 300, flexShrink: 0, display: 'flex', flexDirection: 'column',
        borderRight: '1px solid rgba(0,217,255,0.1)',
        background: 'rgba(255,255,255,0.02)',
      }}>
        {/* Logo row */}
        <div style={{
          padding: '20px 20px 16px', display: 'flex', alignItems: 'center',
          gap: 10, borderBottom: '1px solid rgba(0,217,255,0.08)',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            border: '2px solid #00d9ff', display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: '#00d9ff', fontSize: 18,
            boxShadow: '0 0 14px rgba(0,217,255,0.25)',
          }}>⌁</div>
          <span style={{
            fontFamily: "'Orbitron', sans-serif", fontSize: 18,
            fontWeight: 700, color: '#f4fbff', letterSpacing: 1,
          }}>NearLink</span>
        </div>

        {/* Nav icons */}
        <div style={{
          display: 'flex', gap: 8, padding: '14px 20px',
          borderBottom: '1px solid rgba(0,217,255,0.08)',
        }}>
          {[
            { id: 'chat', icon: '💬' },
            { id: 'profile', icon: '👤' },
            ].map(n => (
            <button key={n.id} onClick={() => setNavItem(n.id)} style={{
              width: 36, height: 36, borderRadius: 10, border: 'none',
              background: navItem === n.id ? 'rgba(0,217,255,0.15)' : 'transparent',
              cursor: 'pointer', fontSize: 16, transition: 'all 0.2s',
              boxShadow: navItem === n.id ? '0 0 10px rgba(0,217,255,0.2)' : 'none',
            }}>{n.icon}</button>
          ))}
        </div>

        {/* Chats header */}
        <div style={{ padding: '16px 20px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#eef9ff', fontSize: 16, fontWeight: 600 }}>Chats</span>
          <button style={{
            width: 28, height: 28, borderRadius: '50%', border: '1.5px solid rgba(0,217,255,0.4)',
            background: 'transparent', color: '#00d9ff', cursor: 'pointer', fontSize: 18, lineHeight: 1,
          }}>+</button>
        </div>

        {/* Search */}
        <div style={{ padding: '0 20px 12px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.05)', borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.08)', padding: '8px 12px',
          }}>
            <span style={{ color: '#7fa0b7', fontSize: 14 }}>🔍</span>
            <input placeholder="Search" style={{
              background: 'none', border: 'none', outline: 'none',
              color: '#c8dce8', fontSize: 13, width: '100%', textAlign: 'left'
            }} />
          </div>
        </div>

        {/* Chat list */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px' }}>
          {CHATS.map(chat => (
            <div key={chat.id} onClick={() => setActiveChat(chat)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 10px', borderRadius: 14, marginBottom: 4, cursor: 'pointer',
              background: activeChat.id === chat.id ? 'rgba(0,217,255,0.08)' : 'transparent',
              border: activeChat.id === chat.id ? '1px solid rgba(0,217,255,0.15)' : '1px solid transparent',
              transition: 'all 0.2s',
            }}>
              <div style={{ position: 'relative' }}>
                <Avatar initials={getInitials(chat.name)} size={42} />
                {chat.online && <div style={{
                  position: 'absolute', bottom: 1, right: 1,
                  width: 10, height: 10, borderRadius: '50%',
                  background: '#00e676', border: '2px solid #07111a',
                }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                  <span style={{ color: '#f4fbff', fontSize: 14, fontWeight: 600 }}>{chat.name}</span>
                  <span style={{ color: '#5a7a8f', fontSize: 11 }}>{chat.time}</span>
                </div>
                <span style={{ color: '#7a9aac', fontSize: 13, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{chat.msg}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CHAT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* Chat header */}
        <div style={{
          padding: '16px 24px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', borderBottom: '1px solid rgba(0,217,255,0.1)',
          background: 'rgba(255,255,255,0.015)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ position: 'relative' }}>
              <Avatar initials={getInitials(activeChat.name)} size={44} />
              {activeChat.online && <div style={{
                position: 'absolute', bottom: 1, right: 1,
                width: 11, height: 11, borderRadius: '50%',
                background: '#00e676', border: '2px solid #07111a',
              }} />}
            </div>
            <div>
              <div style={{ textAlign: 'left', color: '#f4fbff', fontSize: 16, fontWeight: 700 }}>{activeChat.name}</div>
              <div style={{ color: activeChat.online ? '#00e676' : '#5a7a8f', fontSize: 12, marginTop: 2 }}>
                {activeChat.online ? '● Online' : 'Last seen 10:30pm ago'}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {['⋯'].map((icon, i) => (
              <button key={i} style={{
                width: 36, height: 36, borderRadius: 10, border: '1px solid rgba(0,217,255,0.2)',
                background: 'rgba(0,217,255,0.06)', cursor: 'pointer', fontSize: 16,
              }}>{icon}</button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: '24px 28px',
          display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'stretch',
        }}>
          {messages.map(msg => (
            <div key={msg.id} style={{
              display: 'flex', justifyContent: msg.isMine ? 'flex-end' : 'flex-start',
              alignItems: 'flex-end', gap: 10,
            }}>
              {!msg.isMine && <Avatar initials={getInitials(activeChat.name)} size={34} />}
              <div style={{ maxWidth: '60%' }}>
                <div style={{
                  color: '#5a7a8f', fontSize: 11, marginBottom: 5,
                  textAlign: msg.isMine ? 'right' : 'left',
                }}>{msg.time}</div>
                <div style={{
                  padding: '12px 16px', textAlign: 'left', borderRadius: msg.isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  background: msg.isMine
                    ? 'linear-gradient(135deg, #00b8e6, #0077aa)'
                    : 'rgba(255,255,255,0.06)',
                  border: msg.isMine ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  color: msg.isMine ? '#fff' : '#c8dce8',
                  fontSize: 14, lineHeight: 1.6,
                  boxShadow: msg.isMine ? '0 4px 20px rgba(0,180,230,0.25)' : 'none',
                }}>
                  {!msg.isMine && (
                    <div style={{ textAlign: 'left', color: '#00d9ff', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{msg.from}</div>
                  )}
                  {msg.text}
                </div>
              </div>
              {msg.isMine && <Avatar initials={username.slice(0, 2).toUpperCase()} size={34} />}
            </div>
          ))}
        </div>

        {/* Input area */}
        <div style={{
          padding: '16px 24px', borderTop: '1px solid rgba(0,217,255,0.1)',
          background: 'rgba(255,255,255,0.015)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center',
            background: 'rgba(255,255,255,0.05)', borderRadius: 16,
            border: '1px solid rgba(0,217,255,0.12)', padding: '10px 16px',
          }}>
            <input
              placeholder="Say something..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              style={{
                flex: 1, background: 'none', border: 'none', outline: 'none',
                color: '#c8dce8', fontSize: 14,
              }}
            />
            <div style={{ display: 'flex', gap: 10 }}>
              {['🔗', '🖼️', '😊', '🎤', '📷'].map((icon, i) => (
                <button key={i} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: 16, opacity: 0.6,
                }}>{icon}</button>
              ))}
            </div>
          </div>
          <button onClick={handleSend} style={{
            width: 44, height: 44, borderRadius: '50%', border: 'none',
            background: 'linear-gradient(135deg, #00d9ff, #0088cc)',
            cursor: 'pointer', fontSize: 18, color: '#041019',
            boxShadow: '0 4px 16px rgba(0,217,255,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700,
          }}>➤</button>
        </div>
      </div>

      {/* RIGHT SIDEBAR */}
      <div style={{
        width: 280, flexShrink: 0, overflowY: 'auto',
        borderLeft: '1px solid rgba(0,217,255,0.1)',
        background: 'rgba(255,255,255,0.015)',
        padding: '20px 16px',
      }}>

        {/* User profile top */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '0 4px 20px', borderBottom: '1px solid rgba(0,217,255,0.08)',
          marginBottom: 20,
        }}>
          <Avatar initials={username.slice(0, 2).toUpperCase()} size={44} />
          <div>
            <div style={{ color: '#f4fbff', fontWeight: 600, fontSize: 15 }}>{username}</div>
            <div style={{ color: '#00d9ff', fontSize: 12, marginTop: 2 }}>● Online</div>
          </div>
          <button style={{
            marginLeft: 'auto', background: 'none', border: 'none',
            color: '#7fa0b7', cursor: 'pointer', fontSize: 18,
          }}>⚙</button>
        </div>

        {/* Notifications */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ color: '#eef9ff', fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Notifications</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {NOTIFICATIONS.map(n => (
              <div key={n.id} style={{
                display: 'flex', gap: 10, alignItems: 'flex-start',
                padding: '10px 12px', borderRadius: 12,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <Avatar initials={getInitials(n.name)} size={34} />
                <div style={{ 
                    flex: 1, 
                    minWidth: 0,
                    textAlign: 'left'
                    }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                    <span style={{ color: '#f4fbff', fontSize: 13, fontWeight: 600 }}>{n.name}</span>
                    <span style={{ color: '#4a6a7a', fontSize: 11 }}>{n.time}</span>
                  </div>
                  <p style={{ color: '#7a9aac', fontSize: 12, lineHeight: 1.4, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{n.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

              </div>

    </div>
  )
}
