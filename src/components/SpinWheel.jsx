import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SPIN_DURATION = 2500 // ms
const TICK_START = 50 // ms between changes at fastest
const TICK_END = 400 // ms between changes at slowest

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3)
}

export default function SpinWheel({ options, lastResult, onResult }) {
  const [spinning, setSpinning] = useState(false)
  const [displayItem, setDisplayItem] = useState(null)
  const [result, setResult] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const timerRef = useRef(null)
  const startTimeRef = useRef(null)
  const targetRef = useRef(null)

  const empty = options.length === 0

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  useEffect(() => () => clearTimer(), [])

  const spin = () => {
    if (spinning || empty) return

    // Pick target (exclude last result if possible)
    const pool = options.length > 1
      ? options.filter((o) => o.id !== lastResult?.id)
      : options
    const target = pool[Math.floor(Math.random() * pool.length)]
    targetRef.current = target

    setSpinning(true)
    setShowResult(false)
    setResult(null)
    startTimeRef.current = Date.now()

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current
      const progress = Math.min(elapsed / SPIN_DURATION, 1)
      const easedProgress = easeOut(progress)
      const interval = TICK_START + (TICK_END - TICK_START) * easedProgress

      if (progress < 1) {
        // Show random item
        const randItem = options[Math.floor(Math.random() * options.length)]
        setDisplayItem(randItem)
        timerRef.current = setTimeout(tick, interval)
      } else {
        // Land on result
        setDisplayItem(targetRef.current)
        setResult(targetRef.current)
        setSpinning(false)
        setTimeout(() => setShowResult(true), 100)
        onResult(targetRef.current)
      }
    }

    tick()
  }

  const reset = () => {
    setShowResult(false)
    setResult(null)
    setDisplayItem(null)
  }

  const currentDisplay = displayItem || options[0]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>

      {/* Drum display */}
      <div
        style={{
          width: '100%',
          maxWidth: 340,
          background: '#FFFFFF',
          border: '2px solid #1A1A1A',
          borderRadius: 18,
          boxShadow: '4px 4px 0 #1A1A1A',
          padding: '32px 24px',
          minHeight: 140,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Corner decoration */}
        <div style={{
          position: 'absolute', top: 8, left: 12,
          fontSize: 10, fontWeight: 900, color: '#D85A30', letterSpacing: 1
        }}>
          TODAY'S PICK
        </div>

        {empty ? (
          <p style={{ fontWeight: 700, color: '#888888', fontSize: 15, textAlign: 'center' }}>
            哦豁，这个标签暂时没东西<br />换一个试试？
          </p>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={spinning ? (currentDisplay?.id + Date.now()) : (result?.id || 'idle')}
              initial={{ y: spinning ? 20 : 0, opacity: spinning ? 0 : 1 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.08 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontSize: 52, marginBottom: 8, lineHeight: 1 }}>
                {currentDisplay?.emoji || '🍽️'}
              </div>
              <div style={{
                fontSize: 28,
                fontWeight: 900,
                color: spinning ? '#1A1A1A' : (result ? '#D85A30' : '#1A1A1A'),
                letterSpacing: -0.5,
                lineHeight: 1.2,
              }}>
                {currentDisplay?.name || '???'}
              </div>
              {!spinning && result && (
                <div style={{ display: 'flex', gap: 6, marginTop: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {result.tags.filter(t => t !== '全部').map((tag) => (
                    <span key={tag} style={{
                      background: '#F5ECD8',
                      border: '2px solid #1A1A1A',
                      borderRadius: 8,
                      padding: '2px 8px',
                      fontSize: 11,
                      fontWeight: 700,
                      color: '#1A1A1A',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {spinning && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: 3, background: '#F5ECD8', overflow: 'hidden'
          }}>
            <motion.div
              style={{ height: '100%', background: '#D85A30', borderRadius: 2 }}
              animate={{ width: ['0%', '100%'] }}
              transition={{ duration: SPIN_DURATION / 1000, ease: 'easeOut' }}
            />
          </div>
        )}
      </div>

      {/* Main CTA */}
      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.button
            key="spin-btn"
            onClick={spin}
            disabled={spinning || empty}
            whileTap={!spinning && !empty ? { x: 2, y: 2 } : {}}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              padding: '18px 48px',
              fontSize: 20,
              fontWeight: 900,
              fontFamily: 'inherit',
              color: spinning || empty ? '#999999' : '#FFFFFF',
              background: spinning || empty ? '#CCCCCC' : '#D85A30',
              border: `2px solid ${spinning || empty ? '#999999' : '#1A1A1A'}`,
              borderRadius: 16,
              boxShadow: spinning || empty ? '2px 2px 0 #999999' : '4px 4px 0 #1A1A1A',
              cursor: spinning || empty ? 'not-allowed' : 'pointer',
              transition: 'box-shadow 0.1s, transform 0.1s',
              letterSpacing: 1,
            }}
          >
            {spinning ? '命运转动中...' : '听 天 由 命'}
          </motion.button>
        ) : (
          <motion.div
            key="result-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <motion.button
              whileTap={{ x: 2, y: 2 }}
              onClick={() => {/* handled by parent */}}
              style={{
                padding: '14px 28px',
                fontSize: 17,
                fontWeight: 900,
                fontFamily: 'inherit',
                color: '#FFFFFF',
                background: '#D85A30',
                border: '2px solid #1A1A1A',
                borderRadius: 14,
                boxShadow: '4px 4px 0 #1A1A1A',
                cursor: 'pointer',
                letterSpacing: 0.5,
              }}
            >
              就 这 了 ✓
            </motion.button>
            <motion.button
              whileTap={{ x: 2, y: 2 }}
              onClick={() => { reset(); spin() }}
              style={{
                padding: '14px 28px',
                fontSize: 17,
                fontWeight: 900,
                fontFamily: 'inherit',
                color: '#1A1A1A',
                background: 'transparent',
                border: '2px solid #1A1A1A',
                borderRadius: 14,
                boxShadow: '2px 2px 0 #1A1A1A',
                cursor: 'pointer',
                letterSpacing: 0.5,
              }}
            >
              不行再换
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
