import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
]

const moreLinks = [
  { label: 'Core Team 2023', to: '/team/core' },
  { label: 'Alumni', to: '/team/alumni' },
  { label: 'Blog', to: '/404' },
  { label: 'Newsletter', to: '/404' },
]

const teamLinks = [
  { label: 'Computer', to: '/team/cs' },
  { label: 'Electronics', to: '/team/entc' },
  { label: 'Electrical', to: '/team/electrical' },
  { label: 'Mechanical', to: '/team/mechanical' },
  { label: 'Design', to: '/team/design' },
  { label: 'Finance', to: '/team/finances' },
  { label: 'Marketing', to: '/team/marketing' },
  { label: 'Logistics', to: '/team/logistics' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [teamOpen, setTeamOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMoreOpen(false)
    setTeamOpen(false)
  }, [location])

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#030508]/95 backdrop-blur-md border-b border-red-900/30 shadow-[0_4px_30px_rgba(235,22,22,0.08)]'
          : 'bg-transparent'
      }`}
    >
      {/* Top border glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img src="/img/mars-logo.png" alt="MARS" className="h-11 w-auto relative z-10" />
            <div className="absolute inset-0 blur-md bg-red-600/20 group-hover:bg-red-600/40 transition-all duration-300" />
          </div>
          <div>
            <span
              className="glitch font-['Orbitron'] text-xl font-black text-white uppercase tracking-widest block leading-none"
              data-text="MARS"
            >
              MARS
            </span>
            <span className="font-['Share_Tech_Mono'] text-[9px] text-red-500/70 tracking-[0.3em] uppercase">
              PESMCOE
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-['Orbitron'] uppercase tracking-widest text-[10px] px-4 py-2 transition-all duration-200 relative group ${
                  isActive ? 'text-red-500' : 'text-gray-400 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-px bg-red-500 shadow-[0_0_8px_rgba(235,22,22,0.8)]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Teams Dropdown */}
          <div className="relative" onMouseEnter={() => setTeamOpen(true)} onMouseLeave={() => setTeamOpen(false)}>
            <button className="font-['Orbitron'] uppercase tracking-widest text-[10px] px-4 py-2 text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
              Teams <span className="text-red-500 text-[8px]">▾</span>
            </button>
            <AnimatePresence>
              {teamOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scaleY: 0.95 }}
                  animate={{ opacity: 1, y: 0, scaleY: 1 }}
                  exit={{ opacity: 0, y: 8, scaleY: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{ transformOrigin: 'top' }}
                  className="absolute top-full left-0 bg-[#0a0d14]/98 border border-red-900/30 min-w-[200px] py-2 backdrop-blur-md shadow-[0_10px_40px_rgba(235,22,22,0.1)]"
                >
                  <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />
                  {teamLinks.map((l) => (
                    <Link key={l.to} to={l.to}
                      className="block px-5 py-2 font-['Share_Tech_Mono'] text-[11px] uppercase tracking-wider text-gray-400 hover:text-red-400 hover:bg-red-950/20 transition-all duration-150"
                    >
                      <span className="text-red-700 mr-2">›</span>{l.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* More Dropdown */}
          <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button className="font-['Orbitron'] uppercase tracking-widest text-[10px] px-4 py-2 text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
              More <span className="text-red-500 text-[8px]">▾</span>
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scaleY: 0.95 }}
                  animate={{ opacity: 1, y: 0, scaleY: 1 }}
                  exit={{ opacity: 0, y: 8, scaleY: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{ transformOrigin: 'top' }}
                  className="absolute top-full right-0 bg-[#0a0d14]/98 border border-red-900/30 min-w-[180px] py-2 backdrop-blur-md shadow-[0_10px_40px_rgba(235,22,22,0.1)]"
                >
                  <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />
                  {moreLinks.map((l) => (
                    <Link key={l.to} to={l.to}
                      className="block px-5 py-2 font-['Share_Tech_Mono'] text-[11px] uppercase tracking-wider text-gray-400 hover:text-red-400 hover:bg-red-950/20 transition-all duration-150"
                    >
                      <span className="text-red-700 mr-2">›</span>{l.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/contact" className="ml-4 btn-primary text-[10px]">
            Contact Us <span className="ml-1">→</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 flex flex-col gap-1.5">
          <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }} className="block w-6 h-px bg-red-500" />
          <motion.span animate={{ opacity: mobileOpen ? 0 : 1 }} className="block w-6 h-px bg-white" />
          <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }} className="block w-6 h-px bg-red-500" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0a0d14]/98 border-t border-red-900/30 overflow-hidden backdrop-blur-md"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to}
                  className={({ isActive }) =>
                    `font-['Orbitron'] uppercase tracking-widest text-[10px] py-2.5 border-b border-white/5 ${isActive ? 'text-red-500' : 'text-gray-400'}`
                  }
                >{link.label}</NavLink>
              ))}
              <p className="font-['Share_Tech_Mono'] text-[9px] text-red-900 uppercase tracking-widest mt-4 mb-1">// Teams</p>
              {teamLinks.map(l => (
                <Link key={l.to} to={l.to} className="font-['Share_Tech_Mono'] uppercase tracking-wider text-[11px] py-1.5 text-gray-500 border-b border-white/5">
                  <span className="text-red-700 mr-2">›</span>{l.label}
                </Link>
              ))}
              <p className="font-['Share_Tech_Mono'] text-[9px] text-red-900 uppercase tracking-widest mt-4 mb-1">// More</p>
              {moreLinks.map(l => (
                <Link key={l.to} to={l.to} className="font-['Share_Tech_Mono'] uppercase tracking-wider text-[11px] py-1.5 text-gray-500 border-b border-white/5">
                  <span className="text-red-700 mr-2">›</span>{l.label}
                </Link>
              ))}
              <Link to="/contact" className="btn-primary text-center text-[10px] mt-5">Contact Us →</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
