import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { achievements } from '../data/achievements'
import { projects } from '../data/projects'
import { fadeUp, slideLeft, slideRight, scaleIn } from '../utils/animations'

// ── Typewriter hook ──
function useTypewriter(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause)
        } else {
          setCharIdx(c => c + 1)
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setWordIdx(i => (i + 1) % words.length)
          setCharIdx(0)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}

const departments = [
  { name: 'Computer', logo: '/img/mars_logos/8.png', route: '/team/cs' },
  { name: 'Electronics', logo: '/img/mars_logos/7.png', route: '/team/entc' },
  { name: 'Electrical', logo: '/img/mars_logos/6.png', route: '/team/electrical' },
  { name: 'Mechanical', logo: '/img/mars_logos/1.png', route: '/team/mechanical' },
  { name: 'Design & Curation', logo: '/img/mars_logos/4.png', route: '/team/design' },
  { name: 'Finance', logo: '/img/mars_logos/2.png', route: '/team/finances' },
  { name: 'Marketing & PR', logo: '/img/mars_logos/3.png', route: '/team/marketing' },
  { name: 'Logistics', logo: '/img/mars_logos/5.png', route: '/team/logistics' },
]

const whatWeDo = [
  { title: 'EYRC', icon: '/img/unnamed.png', desc: 'e-Yantra Robotics Competition — fostering robotics innovation among students.' },
  { title: 'EYIC', icon: '/img/unnamed.png', desc: 'e-Yantra Ideas Competition — turning ideas into impactful solutions.' },
  { title: 'Avishkar', icon: '/img/unipuneLogo.png', desc: 'Inter-university research competition backed by SPPU.' },
  { title: 'SIH', icon: '/img/SIH.png', desc: 'Smart India Hackathon — solving real government and industry problems.' },
  { title: 'Propulsion', icon: '/img/Propulsion.png', desc: 'Internal club project track pushing technical limits every semester.' },
  { title: 'And Much More', icon: '/img/mars-logo.png', desc: 'Workshops, talks, startup pitches, and community events throughout the year.' },
]

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY    = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const typed = useTypewriter([
    'Avishkar, Research & Startup',
    'Innovation Without Boundaries',
    'Building The Future, Now',
    'Thinking Beyond Limits',
  ])

  return (
    <main>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden grid-bg">
        {/* Parallax BG */}
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img src="/img/carousel-1.jpg" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030508]/60 via-transparent to-[#030508]" />
        </motion.div>

        {/* Animated red orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-red-900/10 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-red-800/10 blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* HUD corner decorations */}
        <div className="absolute top-24 left-6 w-20 h-20">
          <div className="corner-tl" style={{ width: 20, height: 20 }} />
        </div>
        <div className="absolute top-24 right-6 w-20 h-20">
          <div className="corner-tr" style={{ width: 20, height: 20 }} />
        </div>

        {/* HUD coordinates */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-8 font-['Share_Tech_Mono'] text-[10px] text-red-900 leading-relaxed"
        >
          <p>LAT: 18.5204° N</p>
          <p>LON: 73.8567° E</p>
          <p>SYS: ONLINE</p>
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="section-tag">PES's Modern College of Engineering · Pune</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glitch glitch-auto font-['Orbitron'] font-black text-5xl md:text-7xl uppercase leading-tight text-white text-glow"
            data-text="MARS"
          >
            MARS
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 font-['Rajdhani'] text-xl md:text-2xl text-gray-400 h-8"
          >
            <span className="text-red-500">_</span>{' '}
            <span className="typewriter-cursor">{typed}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-4 justify-center"
          >
            <Link to="/about" className="btn-primary">Initialise Mission →</Link>
            <Link to="/contact"
              className="font-['Orbitron'] text-[10px] uppercase tracking-widest border border-white/20 text-white/60 px-7 py-3 hover:border-red-500/50 hover:text-white transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-['Share_Tech_Mono'] text-[9px] text-red-700 uppercase tracking-widest">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.4 }} className="w-px h-8 bg-gradient-to-b from-red-600 to-transparent" />
        </motion.div>
      </section>

      {/* ── ABOUT ── */}
      <section className="max-w-7xl mx-auto px-4 py-28">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div variants={slideLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative">
            <div className="relative border-neon p-1">
              <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />
              <img src="/img/mars-logo.png" alt="MARS" className="w-full opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030508] via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#0a0d14] border border-red-900/40 p-5 font-['Orbitron'] text-white uppercase text-sm leading-tight shadow-[0_0_30px_rgba(235,22,22,0.1)]">
              <p className="text-red-500 text-xs tracking-widest mb-1">// Status</p>
              <p>The Only</p>
              <p>Interdisciplinary</p>
              <p>Club</p>
            </div>
          </motion.div>

          <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="section-tag">About Us</span>
            <h2 className="section-title text-4xl md:text-5xl mt-3 mb-2">More Than</h2>
            <h2 className="section-title text-4xl md:text-5xl text-red-500">A College Club</h2>
            <div className="accent-line" />
            <p className="text-gray-400 leading-relaxed mb-4 font-['Rajdhani'] text-lg">
              MARS is a dynamic and vibrant club dedicated to fostering technical excellence, innovation,
              and personal growth. With a strong focus on national and international competitions,
              workshops, and self-development initiatives, we nurture creativity, curiosity, and collaboration.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8 font-['Rajdhani']">
              Membership is open to all students passionate about technology and innovation — whether
              you're an aspiring engineer, tech enthusiast, or budding entrepreneur.
            </p>
            <Link to="/about" className="btn-primary">Access Files →</Link>
          </motion.div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="bg-[#0a0d14] py-28 grid-bg">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <span className="section-tag">Operations</span>
            <h2 className="section-title text-4xl md:text-5xl mt-3">What We Do</h2>
            <div className="accent-line mx-auto" />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {whatWeDo.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i * 0.12}
                viewport={{ once: true }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="border-neon bg-[#030508]/60 p-6 flex gap-5 relative group"
              >
                <div className="corner-tl" /><div className="corner-br" />
                <div className="w-14 h-14 border border-red-900/40 bg-[#0a0d14] flex-shrink-0 flex items-center justify-center group-hover:border-red-500/50 transition-colors">
                  <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain" />
                </div>
                <div>
                  <h3 className="font-['Orbitron'] text-white uppercase tracking-wider text-sm mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-['Rajdhani']">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section className="max-w-7xl mx-auto px-4 py-28">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <span className="section-tag">Mission Log</span>
          <h2 className="section-title text-4xl md:text-5xl mt-3">Achievements</h2>
          <div className="accent-line" />
        </motion.div>

        <div className="border border-red-900/20 relative">
          <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={i * 0.03}
              viewport={{ once: true }}
              className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-red-900/10 hover:bg-red-950/10 transition-colors group"
            >
              <span className="font-['Share_Tech_Mono'] text-white text-xs uppercase tracking-wider group-hover:text-red-400 transition-colors">{a.event}</span>
              <span className="text-red-500 font-['Orbitron'] uppercase tracking-widest text-[10px] border border-red-900/30 px-2 py-0.5">{a.result}</span>
              <span className="text-gray-500 text-sm font-['Rajdhani']">{a.person}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── DEPARTMENTS ── */}
      <section className="bg-[#0a0d14] py-28 grid-bg">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <span className="section-tag">Units</span>
            <h2 className="section-title text-4xl md:text-5xl mt-3">Our Departments</h2>
            <div className="accent-line mx-auto" />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {departments.map((dept, i) => (
              <motion.div
                key={dept.name}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                custom={i * 0.08}
                viewport={{ once: true }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                <Link to={dept.route} className="block border-neon bg-[#030508]/80 relative group overflow-hidden">
                  <div className="corner-tl" /><div className="corner-br" />
                  <div className="aspect-square overflow-hidden bg-[#0a0d14] flex items-center justify-center p-6">
                    <img src={dept.logo} alt={dept.name}
                      className="w-full h-full object-contain opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                    />
                  </div>
                  <div className="p-3 border-t border-red-900/20 text-center">
                    <p className="font-['Orbitron'] text-white uppercase tracking-wider text-[10px]">{dept.name}</p>
                  </div>
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/5 transition-colors duration-300" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS PREVIEW ── */}
      <section className="max-w-7xl mx-auto px-4 py-28">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-end justify-between mb-16">
          <div>
            <span className="section-tag">Intel Files</span>
            <h2 className="section-title text-4xl md:text-5xl mt-3">Our Projects</h2>
            <div className="accent-line" />
          </div>
          <Link to="/projects" className="btn-primary hidden md:inline-block">View All →</Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.slice(0, 4).map((p, i) => (
            <motion.div
              key={p.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={i * 0.1}
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <Link to={p.route} className="block border-neon bg-[#0a0d14]/80 relative group overflow-hidden">
                <div className="corner-tl" /><div className="corner-br" />
                <div className="aspect-video overflow-hidden bg-[#030508]">
                  <img src={p.image} alt={p.title}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"
                    onError={e => e.target.style.display = 'none'}
                  />
                </div>
                <div className="p-4">
                  <div className="flex gap-2 flex-wrap mb-2">
                    {p.tags.map(t => <span key={t} className="text-red-600 text-[9px] font-['Share_Tech_Mono'] uppercase tracking-wider">{t}</span>)}
                  </div>
                  <h3 className="font-['Orbitron'] text-white uppercase tracking-wider text-xs">{p.title}</h3>
                  <p className="text-gray-600 text-xs mt-1 font-['Rajdhani']">{p.tagline}</p>
                  <p className="text-red-500 text-[9px] font-['Share_Tech_Mono'] uppercase tracking-widest mt-3 group-hover:translate-x-1 transition-transform">
                    Access →
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/projects" className="btn-primary">View All Projects →</Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-red-950/20 grid-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030508] via-transparent to-[#030508]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative max-w-3xl mx-auto px-4 text-center">
          <span className="section-tag">Recruitment Open</span>
          <h2 className="section-title text-4xl md:text-6xl mt-4 mb-4">
            Ready to Join <span className="text-red-500 text-glow">MARS?</span>
          </h2>
          <div className="accent-line mx-auto" />
          <p className="text-gray-400 mb-10 font-['Rajdhani'] text-lg">
            Be a part of something extraordinary. Where creativity, knowledge, and ambition converge.
          </p>
          <Link to="/contact" className="btn-primary text-sm">
            Begin Onboarding →
          </Link>
        </motion.div>
      </section>
    </main>
  )
}
