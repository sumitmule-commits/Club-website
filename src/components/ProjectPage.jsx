import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
}

/**
 * Reusable layout for every project page.
 *
 * Props:
 *  - title        : string
 *  - tagline      : string
 *  - tags         : string[]
 *  - image        : string  (path to hero image)
 *  - description  : string  (longer paragraph)
 *  - features     : { title: string, desc: string }[]
 *  - team         : string[]  (names of people who built it)
 *  - links        : { label: string, href: string }[]  (GitHub, demo, etc.)
 */
export default function ProjectPage({ title, tagline, tags = [], image, description, features = [], team = [], links = [] }) {
  return (
    <main className="pt-28 pb-20">
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        {image && (
          <img src={image} alt={title} className="w-full h-full object-cover opacity-30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-4 pb-10">
          <motion.div className="flex gap-2 mb-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {tags.map(t => (
              <span key={t} className="section-tag">{t}</span>
            ))}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            {title}
          </motion.h1>
          {tagline && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-light mt-2 text-lg"
            >
              {tagline}
            </motion.p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 grid md:grid-cols-3 gap-12">
        {/* Main content */}
        <div className="md:col-span-2">
          {description && (
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="font-heading text-white uppercase tracking-widest text-xl mb-4 border-b border-white/10 pb-2">About the Project</h2>
              <p className="text-light leading-relaxed">{description}</p>
            </motion.div>
          )}

          {features.length > 0 && (
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12">
              <h2 className="font-heading text-white uppercase tracking-widest text-xl mb-6 border-b border-white/10 pb-2">Key Features</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <motion.div
                    key={f.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    custom={i * 0.1}
                    viewport={{ once: true }}
                    className="bg-dark-2 border border-white/10 p-5 hover:border-primary/40 transition-colors"
                  >
                    <h3 className="font-heading text-primary uppercase tracking-wider text-sm mb-2">{f.title}</h3>
                    <p className="text-light text-sm leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-8">
          {team.length > 0 && (
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="font-heading text-white uppercase tracking-widest text-sm mb-4 border-b border-white/10 pb-2">Built By</h3>
              <ul className="flex flex-col gap-2">
                {team.map(name => (
                  <li key={name} className="text-light text-sm border-l-2 border-primary pl-3">{name}</li>
                ))}
              </ul>
            </motion.div>
          )}

          {links.length > 0 && (
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="font-heading text-white uppercase tracking-widest text-sm mb-4 border-b border-white/10 pb-2">Links</h3>
              <div className="flex flex-col gap-3">
                {links.map(l => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-center text-sm"
                  >
                    {l.label} →
                  </a>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <Link to="/projects" className="block border border-white/20 text-light text-center font-heading uppercase tracking-widest text-xs py-3 hover:border-primary hover:text-primary transition-colors">
              ← All Projects
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
