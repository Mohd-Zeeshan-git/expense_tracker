import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}

      /* Animation: slight scale on click for tactile feedback */
      whileTap={{ scale: 0.9 }}

      /* Accessibility */
      aria-label="Toggle dark mode"

      className="
        flex items-center gap-2
        px-3 py-1 rounded-md
        bg-gray-200 dark:bg-gray-700
        text-gray-800 dark:text-gray-200
        transition-colors
      "
    >
      {/* Icon changes based on theme */}
      <span className="text-lg">
        {theme === 'dark' ? '☀️' : '🌙'}
      </span>

      {/* Text hidden on small screens */}
      <span className="hidden sm:block text-sm">
        {theme === 'dark' ? 'Light' : 'Dark'}
      </span>
    </motion.button>
  )
}
