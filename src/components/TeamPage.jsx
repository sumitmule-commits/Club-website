import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
}

/**
 * Reusable layout for every team page.
 *
 * Props:
 *  - deptName     : string  (e.g. "Computer Science")
 *  - logo         : string  (path to department logo)
 *  - description  : string
 *  - members      : { name: string, role: string, photo?: string, linkedin?: string }[]
 */
export default function TeamPage({ deptName, logo, description, members = [] }) {
  return (
    <main className="pt-28 pb-20 max-w-7xl mx-auto px-4">
      {/* Header */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="flex flex-col md:flex-row gap-8 items-start mb-16">
        {logo && (
          <img src={logo} alt={deptName} className="w-24 h-24 object-contain flex-shrink-0" />
        )}
        <div>
          <span className="section-tag">Department</span>
          <h1 className="section-title mt-2">{deptName}</h1>
          {description && <p className="text-light mt-4 max-w-2xl leading-relaxed">{description}</p>}
        </div>
      </motion.div>

      {/* Members Grid */}
      {members.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={i}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="bg-dark-2 border border-white/10 hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="aspect-square overflow-hidden bg-dark">
                {m.photo ? (
                  <img src={m.photo} alt={m.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-dark-2">
                    <span className="font-heading text-4xl text-white/20">{m.name[0]}</span>
                  </div>
                )}
              </div>
              <div className="p-4 border-t border-white/10">
                <p className="font-heading text-white uppercase tracking-wider text-sm">{m.name}</p>
                <p className="text-primary text-xs font-heading uppercase tracking-widest mt-1">{m.role}</p>
                {m.linkedin && (
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="text-light text-xs hover:text-primary transition-colors mt-2 inline-block">
                    LinkedIn →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="border border-white/10 p-12 text-center">
          <p className="font-heading text-white/30 uppercase tracking-widest">Members coming soon</p>
        </div>
      )}

      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12">
        <Link to="/" className="border border-white/20 text-light font-heading uppercase tracking-widest text-xs py-3 px-6 hover:border-primary hover:text-primary transition-colors inline-block">
          ← Back to Home
        </Link>
      </motion.div>
    </main>
  )
}
