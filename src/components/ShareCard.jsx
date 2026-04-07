import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

export default function ShareCard({ result }) {
  const [sharing, setSharing] = useState(false)
  const cardRef = useRef(null)

  if (!result) return null

  const shareText = `今天摊牌了，就吃${result.name}。—— 干饭糊弄学帮我决定的`

  const handleShare = async () => {
    setSharing(true)
    try {
      // Try html2canvas first
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#FFF8ED',
        scale: 2,
        useCORS: true,
      })

      canvas.toBlob(async (blob) => {
        const file = new File([blob], 'eat-rice-result.png', { type: 'image/png' })
        if (navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: '干饭糊弄学',
            text: shareText,
            files: [file],
          })
        } else {
          // Fallback: download
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = 'eat-rice-result.png'
          a.click()
          URL.revokeObjectURL(url)
        }
        setSharing(false)
      }, 'image/png')
    } catch (err) {
      // Final fallback: share text
      if (navigator.share) {
        try {
          await navigator.share({ title: '干饭糊弄学', text: shareText })
        } catch (_) {}
      }
      setSharing(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ width: '100%', maxWidth: 340 }}
    >
      {/* Shareable card (captured by html2canvas) */}
      <div
        ref={cardRef}
        style={{
          background: '#FFF8ED',
          border: '2px solid #1A1A1A',
          borderRadius: 18,
          padding: '20px 24px',
          boxShadow: '4px 4px 0 #1A1A1A',
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 900, color: '#D85A30', marginBottom: 8, letterSpacing: 1 }}>
          今日干饭决策
        </div>
        <div style={{ fontSize: 44, marginBottom: 4 }}>{result.emoji}</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#1A1A1A', marginBottom: 4 }}>
          {result.name}
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#888888', marginBottom: 12 }}>
          {shareText.split('——')[1] && `—— ${shareText.split('——')[1]}`}
        </div>
        <div style={{
          borderTop: '1px dashed #1A1A1A',
          paddingTop: 8,
          fontSize: 11,
          fontWeight: 700,
          color: '#888888',
        }}>
          干饭糊弄学 · eat-rice.app
        </div>
      </div>

      {/* Share button */}
      <motion.button
        whileTap={{ x: 2, y: 2 }}
        onClick={handleShare}
        disabled={sharing}
        style={{
          width: '100%',
          padding: '14px',
          fontSize: 15,
          fontWeight: 900,
          fontFamily: 'inherit',
          color: sharing ? '#999999' : '#1A1A1A',
          background: sharing ? '#CCCCCC' : 'transparent',
          border: `2px solid ${sharing ? '#999999' : '#1A1A1A'}`,
          borderRadius: 14,
          boxShadow: sharing ? '2px 2px 0 #999999' : '2px 2px 0 #1A1A1A',
          cursor: sharing ? 'not-allowed' : 'pointer',
          letterSpacing: 0.5,
        }}
      >
        {sharing ? '生成截图中...' : '📤 分享这个结果'}
      </motion.button>
    </motion.div>
  )
}
