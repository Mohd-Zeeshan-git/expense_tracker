import { motion } from 'framer-motion'

export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex justify-center items-center py-10">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1 }}
        className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
      />
      <span className="ml-3 text-gray-600">{text}</span>
    </div>
  )
}
