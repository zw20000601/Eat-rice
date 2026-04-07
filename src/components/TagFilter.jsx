import { motion } from 'framer-motion'

export default function TagFilter({ tags, selected, onSelect, multi = false }) {
  const handleClick = (tag) => {
    if (multi) {
      if (selected.includes(tag)) {
        onSelect(selected.filter((t) => t !== tag))
      } else {
        onSelect([...selected, tag])
      }
    } else {
      onSelect(tag)
    }
  }

  const isSelected = (tag) =>
    multi ? selected.includes(tag) : selected === tag

  return (
    <div className="tag-scroll" role="group" aria-label="筛选标签">
      {tags.map((tag) => {
        const active = isSelected(tag)
        return (
          <motion.button
            key={tag}
            onClick={() => handleClick(tag)}
            whileTap={{ scale: 0.92 }}
            aria-pressed={active}
            style={{
              flexShrink: 0,
              padding: '7px 14px',
              borderRadius: 12,
              border: `2px solid ${active ? '#D85A30' : '#1A1A1A'}`,
              background: active ? '#D85A30' : 'transparent',
              color: active ? '#FFFFFF' : '#1A1A1A',
              fontFamily: 'inherit',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
              boxShadow: active ? '2px 2px 0 #1A1A1A' : '2px 2px 0 #1A1A1A',
              transition: 'background 0.15s, color 0.15s, border-color 0.15s',
              whiteSpace: 'nowrap',
              minHeight: 44,
            }}
          >
            {tag}
          </motion.button>
        )
      })}
    </div>
  )
}
