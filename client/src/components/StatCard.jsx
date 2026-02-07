import { motion } from 'framer-motion'

export default function StatCard({ title, value }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow"
    >
      <p className="text-gray-500">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </motion.div>
  )
}
