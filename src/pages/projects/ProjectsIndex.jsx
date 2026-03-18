import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
}

export default function ProjectsIndex() {
  return (
    <main className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mb-14">
        <span className="section-tag">Our Work</span>
        <h1 className="section-title mt-2">Projects</h1>
        <p className="text-light mt-4 max-w-xl">Innovation from the minds of MARS — real solutions to real problems.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={i}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
          >
            <Link
              to={p.route}
              className="block bg-dark-2 border border-white/10 hover:border-primary/40 transition-all duration-300 group overflow-hidden"
            >
              <div className="aspect-video overflow-hidden bg-dark relative">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-2 to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex gap-2 flex-wrap mb-3">
                  {p.tags.map(t => (
                    <span key={t} className="text-primary text-xs font-heading uppercase tracking-wider border border-primary/30 px-2 py-0.5">{t}</span>
                  ))}
                </div>
                <h2 className="font-heading text-white uppercase tracking-wider text-lg">{p.title}</h2>
                <p className="text-light text-sm mt-1 leading-relaxed">{p.tagline}</p>
                <p className="text-primary text-xs font-heading uppercase tracking-widest mt-4 group-hover:translate-x-1 transition-transform duration-200">
                  View Project →
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </main>
  )
}
