import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TagFilter from './TagFilter'
import SpinWheel from './SpinWheel'
import ShareCard from './ShareCard'
import { decisions } from '../data/decisions'

const TAGS = ['全部', '吃土', '发工资', '加班狗', '减脂中', '随便随便']

export default function SpinPage() {
  const [selectedTag, setSelectedTag] = useState('全部')
  const [lastResult, setLastResult] = useState(null)
  const [sharedResult, setSharedResult] = useState(null)

  const filteredOptions =
    selectedTag === '全部'
      ? decisions
      : decisions.filter((d) => d.tags.includes(selectedTag))

  const handleResult = (item) => {
    setLastResult(item)
    setSharedResult(item)
  }

  return (
    <div style={{ padding: '20px 16px 120px', maxWidth: 480, margin: '0 auto' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 24 }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
          <h1 style={{
            fontSize: 28,
            fontWeight: 900,
            color: '#1A1A1A',
            letterSpacing: -1,
            lineHeight: 1,
          }}>
            干饭糊弄学
          </h1>
          <span style={{ fontSize: 22 }}>🍱</span>
        </div>
        <p style={{ fontSize: 13, fontWeight: 700, color: '#888888' }}>
          一次抽签，终结今日选择困难
        </p>
      </motion.div>

      {/* Tag filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        style={{ marginBottom: 28 }}
      >
        <div style={{ fontSize: 11, fontWeight: 900, color: '#888888', letterSpacing: 1, marginBottom: 10 }}>
          选个场景标签
        </div>
        <TagFilter
          tags={TAGS}
          selected={selectedTag}
          onSelect={(tag) => { setSelectedTag(tag); setSharedResult(null) }}
        />
      </motion.div>

      {/* Pool count */}
      <div style={{ fontSize: 12, fontWeight: 700, color: '#888888', marginBottom: 20, textAlign: 'center' }}>
        当前候选池：<span style={{ color: '#D85A30', fontWeight: 900 }}>{filteredOptions.length}</span> 个选项
      </div>

      {/* Spin wheel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
      >
        <SpinWheel
          options={filteredOptions}
          lastResult={lastResult}
          onResult={handleResult}
        />
      </motion.div>

      {/* Share card */}
      <AnimatePresence>
        {sharedResult && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ marginTop: 28, overflow: 'hidden' }}
          >
            <ShareCard result={sharedResult} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fun footer text */}
      <p style={{
        textAlign: 'center',
        marginTop: 40,
        fontSize: 12,
        fontWeight: 700,
        color: '#888888',
        lineHeight: 1.8,
      }}>
        摊牌了<br />
        <span style={{ color: '#D85A30', fontWeight: 900 }}>老天爷帮你决定了</span><br />
        不许反悔 🫵
      </p>
    </div>
  )
}
