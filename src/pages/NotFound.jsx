import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <main className="pt-32 min-h-screen flex items-center justify-center text-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="font-heading text-primary text-8xl font-bold">404</p>
        <h1 className="section-title mt-4 mb-6">Page Not Found</h1>
        <p className="text-light mb-10">This page doesn't exist or is coming soon.</p>
        <Link to="/" className="btn-primary">← Back to Home</Link>
      </motion.div>
    </main>
  )
}
