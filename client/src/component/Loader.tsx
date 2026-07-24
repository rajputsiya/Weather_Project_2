import { motion } from 'framer-motion'

export function Loader() {
  return (
    <div className="loader-container">
      <motion.div
        className="loader-cloud"
        animate={{
          y: [0, -10, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        ☁️
      </motion.div>
      <div className="loader-spinner" />
      <p className="loader-text">Fetching Weather Data...</p>
    </div>
  )
}
