import { motion } from 'framer-motion'

const tabs = [
  { id: 'spin', label: '听天由命', emoji: '🎰' },
  { id: 'recipes', label: '糊弄菜谱', emoji: '📖' },
]

export default function Navbar({ activeTab, onTabChange }) {
  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#FFF8ED',
        borderTop: '2px solid #1A1A1A',
        display: 'flex',
        zIndex: 100,
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.id
        return (
          <motion.button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            whileTap={{ scale: 0.95 }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              padding: '10px 0 12px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: active ? '#D85A30' : '#888888',
              fontFamily: 'inherit',
              fontWeight: 900,
              fontSize: 11,
              letterSpacing: 0.5,
              transition: 'color 0.15s',
            }}
          >
            <span style={{ fontSize: 22 }}>{tab.emoji}</span>
            <span>{tab.label}</span>
            {active && (
              <motion.div
                layoutId="navbar-indicator"
                style={{
                  position: 'absolute',
                  top: 0,
                  width: 32,
                  height: 3,
                  background: '#D85A30',
                  borderRadius: 2,
                }}
              />
            )}
          </motion.button>
        )
      })}
    </nav>
  )
}
