import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import SpinPage from './components/SpinPage'
import RecipePage from './components/RecipePage'

export default function App() {
  const [activeTab, setActiveTab] = useState('spin')

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8ED' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: activeTab === 'spin' ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: activeTab === 'spin' ? 20 : -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'spin' ? <SpinPage /> : <RecipePage />}
        </motion.div>
      </AnimatePresence>
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
