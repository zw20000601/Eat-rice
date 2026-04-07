import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function RecipeModal({ recipe, onClose }) {
  useEffect(() => {
    if (recipe) {
      document.body.classList.add('modal-open')
    } else {
      document.body.classList.remove('modal-open')
    }
    return () => document.body.classList.remove('modal-open')
  }, [recipe])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const washLabel = (index) => {
    if (index === 0) return '零碗'
    return '🍽️'.repeat(Math.min(index, 3))
  }

  return (
    <AnimatePresence>
      {recipe && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(26,26,26,0.5)',
              zIndex: 200,
            }}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            style={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 201,
              background: '#FFF8ED',
              borderRadius: '18px 18px 0 0',
              border: '2px solid #1A1A1A',
              borderBottom: 'none',
              maxHeight: '90vh',
              overflowY: 'auto',
              paddingBottom: 'calc(env(safe-area-inset-bottom) + 24px)',
            }}
          >
            {/* Handle */}
            <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 0' }}>
              <div style={{
                width: 40, height: 4,
                background: '#1A1A1A',
                borderRadius: 2,
              }} />
            </div>

            <div style={{ padding: '16px 20px 0' }}>
              {/* Close button */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  aria-label="关闭"
                  style={{
                    width: 36, height: 36,
                    borderRadius: 10,
                    border: '2px solid #1A1A1A',
                    background: '#F5ECD8',
                    boxShadow: '2px 2px 0 #1A1A1A',
                    fontSize: 16,
                    fontWeight: 900,
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  ✕
                </motion.button>
              </div>

              {/* Header */}
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
                <div style={{
                  width: 72, height: 72,
                  background: '#F5ECD8',
                  border: '2px solid #1A1A1A',
                  borderRadius: 16,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 36,
                  flexShrink: 0,
                  boxShadow: '2px 2px 0 #1A1A1A',
                }}>
                  {recipe.cover_emoji}
                </div>
                <div>
                  <h2 style={{ fontSize: 22, fontWeight: 900, color: '#1A1A1A', marginBottom: 6 }}>
                    {recipe.title}
                  </h2>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{
                      background: '#F5ECD8', border: '2px solid #1A1A1A',
                      borderRadius: 8, padding: '2px 8px',
                      fontSize: 12, fontWeight: 700
                    }}>
                      ⏱ {recipe.time_minutes}分钟
                    </span>
                    <span style={{
                      background: '#F5ECD8', border: '2px solid #1A1A1A',
                      borderRadius: 8, padding: '2px 8px',
                      fontSize: 12, fontWeight: 700
                    }}>
                      洗碗 {washLabel(recipe.wash_index)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
                {recipe.tags.map((tag) => (
                  <span key={tag} style={{
                    background: '#D85A30',
                    border: '2px solid #D85A30',
                    borderRadius: 8,
                    padding: '2px 8px',
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Ingredients */}
              <section style={{ marginBottom: 20 }}>
                <h3 style={{
                  fontSize: 14, fontWeight: 900, color: '#D85A30',
                  letterSpacing: 1, marginBottom: 10,
                  display: 'flex', alignItems: 'center', gap: 6
                }}>
                  <span>🛒</span> 需要准备
                </h3>
                <div style={{
                  background: '#FFFFFF',
                  border: '2px solid #1A1A1A',
                  borderRadius: 12,
                  boxShadow: '3px 3px 0 #1A1A1A',
                  overflow: 'hidden',
                }}>
                  {recipe.ingredients.map((item, i) => (
                    <div key={i} style={{
                      padding: '10px 14px',
                      borderBottom: i < recipe.ingredients.length - 1 ? '1px solid #F5ECD8' : 'none',
                      fontSize: 14, fontWeight: 700,
                      display: 'flex', alignItems: 'center', gap: 8
                    }}>
                      <span style={{ color: '#D85A30', fontSize: 12, fontWeight: 900 }}>·</span>
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              {/* Steps */}
              <section style={{ marginBottom: 8 }}>
                <h3 style={{
                  fontSize: 14, fontWeight: 900, color: '#D85A30',
                  letterSpacing: 1, marginBottom: 10,
                  display: 'flex', alignItems: 'center', gap: 6
                }}>
                  <span>👨‍🍳</span> 糊弄步骤
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {recipe.steps.map((step, i) => (
                    <div key={i} style={{
                      background: '#FFFFFF',
                      border: '2px solid #1A1A1A',
                      borderRadius: 12,
                      boxShadow: '2px 2px 0 #1A1A1A',
                      padding: '10px 14px',
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                    }}>
                      <span style={{
                        width: 24, height: 24,
                        background: '#D85A30',
                        color: '#FFFFFF',
                        borderRadius: 6,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 900,
                        flexShrink: 0,
                      }}>
                        {i + 1}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A', lineHeight: 1.5 }}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
