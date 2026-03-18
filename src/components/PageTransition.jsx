import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'

const variants = {
  initial:  { opacity: 0, y: 20, scale: 0.99 },
  animate:  { opacity: 1, y: 0,  scale: 1,   transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit:     { opacity: 0, y: -10, scale: 0.99, transition: { duration: 0.25, ease: 'easeIn' } },
}

// Full-screen red flash that sweeps in then out on every route change
const flashVariants = {
  initial:  { scaleX: 0, originX: 0 },
  animate:  { scaleX: [0, 1, 1, 0], originX: [0, 0, 1, 1], transition: { duration: 0.55, times: [0, 0.4, 0.6, 1], ease: 'easeInOut' } },
}

export default function PageTransition({ children }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname}>
        {/* Red sweep flash */}
        <motion.div
          variants={flashVariants}
          initial="initial"
          animate="animate"
          className="fixed inset-0 bg-primary z-[9990] pointer-events-none"
          style={{ transformOrigin: 'left' }}
        />
        {/* Page content */}
        <motion.div
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
