import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TagFilter from './TagFilter'
import RecipeModal from './RecipeModal'
import { recipes } from '../data/recipes'

const FILTER_TAGS = ['微波炉', '一口锅', '有肉', '素食', '10分钟内', '便利店改造', '减脂']

function WashDots({ index }) {
  if (index === 0) return <span style={{ color: '#D85A30', fontWeight: 900 }}>零碗!</span>
  return (
    <span>
      {'🍽️'.repeat(Math.min(index, 3))}
    </span>
  )
}

function RecipeCard({ recipe, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ x: 2, y: 2 }}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      style={{
        background: '#FFFFFF',
        border: '2px solid #1A1A1A',
        borderRadius: 16,
        boxShadow: '3px 3px 0 #1A1A1A',
        padding: '16px',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        fontFamily: 'inherit',
        transition: 'box-shadow 0.1s',
      }}
    >
      {/* Emoji icon */}
      <div style={{
        width: '100%',
        height: 80,
        background: '#F5ECD8',
        borderRadius: 10,
        border: '2px solid #1A1A1A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 44,
        marginBottom: 12,
      }}>
        {recipe.cover_emoji}
      </div>

      {/* Title */}
      <div style={{
        fontSize: 15,
        fontWeight: 900,
        color: '#1A1A1A',
        marginBottom: 8,
        lineHeight: 1.3,
      }}>
        {recipe.title}
      </div>

      {/* Meta row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
      }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#888888' }}>
          ⏱ {recipe.time_minutes}min
        </span>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#888888' }}>
          洗碗 <WashDots index={recipe.wash_index} />
        </span>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {recipe.tags.slice(0, 3).map((tag) => (
          <span key={tag} style={{
            background: '#F5ECD8',
            border: '2px solid #1A1A1A',
            borderRadius: 6,
            padding: '2px 6px',
            fontSize: 10,
            fontWeight: 700,
            color: '#1A1A1A',
          }}>
            {tag}
          </span>
        ))}
      </div>
    </motion.button>
  )
}

export default function RecipePage() {
  const [selectedTags, setSelectedTags] = useState([])
  const [activeRecipe, setActiveRecipe] = useState(null)

  const filteredRecipes =
    selectedTags.length === 0
      ? recipes
      : recipes.filter((r) => selectedTags.every((tag) => r.tags.includes(tag)))

  return (
    <div style={{ padding: '20px 16px 120px', maxWidth: 480, margin: '0 auto' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 20 }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
          <h1 style={{
            fontSize: 24,
            fontWeight: 900,
            color: '#1A1A1A',
            letterSpacing: -0.5,
          }}>
            糊弄菜谱
          </h1>
          <span style={{ fontSize: 20 }}>📖</span>
        </div>
        <p style={{ fontSize: 13, fontWeight: 700, color: '#888888' }}>
          懒但体面，糊弄出一顿好饭
        </p>
      </motion.div>

      {/* Tag filter */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 900, color: '#888888', letterSpacing: 1, marginBottom: 10 }}>
          选标签筛选（可多选）
        </div>
        <TagFilter
          tags={FILTER_TAGS}
          selected={selectedTags}
          onSelect={setSelectedTags}
          multi
        />
      </div>

      {/* Count */}
      <div style={{ fontSize: 12, fontWeight: 700, color: '#888888', marginBottom: 16 }}>
        共 <span style={{ color: '#D85A30', fontWeight: 900 }}>{filteredRecipes.length}</span> 个菜谱
        {selectedTags.length > 0 && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedTags([])}
            style={{
              marginLeft: 8,
              fontSize: 11,
              fontWeight: 700,
              color: '#D85A30',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            清除筛选
          </motion.button>
        )}
      </div>

      {/* Recipe grid */}
      <AnimatePresence mode="popLayout">
        {filteredRecipes.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              textAlign: 'center',
              padding: '48px 24px',
              background: '#FFFFFF',
              border: '2px solid #1A1A1A',
              borderRadius: 16,
              boxShadow: '3px 3px 0 #1A1A1A',
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 12 }}>🍳</div>
            <div style={{ fontSize: 16, fontWeight: 900, color: '#1A1A1A', marginBottom: 8 }}>
              没找到合适的菜谱
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#888888' }}>
              换个标签试试？
            </div>
          </motion.div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 12,
          }}>
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setActiveRecipe(recipe)}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <RecipeModal
        recipe={activeRecipe}
        onClose={() => setActiveRecipe(null)}
      />
    </div>
  )
}
