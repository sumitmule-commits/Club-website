import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-dark-2 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/img/mars-logo.png" alt="MARS" className="h-10" />
            <span className="font-heading text-xl font-bold uppercase tracking-widest text-white">MARS</span>
          </div>
          <p className="text-light text-sm leading-relaxed">
            Management of Avishkar, Research and Startup.<br />
            PES's Modern College of Engineering, Pune-05.
          </p>
          <p className="text-light text-sm mt-3 italic font-heading">
            "Thinking Beyond Boundaries."
          </p>
        </div>

        <div>
          <h4 className="font-heading text-white uppercase tracking-widest text-sm mb-4 border-b border-primary pb-2 inline-block">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[
              { label: 'About Us', to: '/about' },
              { label: 'Projects', to: '/projects' },
              { label: 'Core Team', to: '/team/core' },
              { label: 'Alumni', to: '/team/alumni' },
              { label: 'Contact Us', to: '/contact' },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-light text-sm hover:text-primary transition-colors font-heading uppercase tracking-wider">
                → {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-white uppercase tracking-widest text-sm mb-4 border-b border-primary pb-2 inline-block">Get In Touch</h4>
          <div className="flex flex-col gap-3 text-light text-sm">
            <p>📍 Mars Club, PESMCOE, Pune-05</p>
            <p>✉️ marsmcoe@gmail.com</p>
          </div>
          <div className="flex gap-3 mt-5">
            {['Twitter', 'Facebook', 'YouTube', 'LinkedIn'].map((s) => (
              <motion.a
                key={s}
                href="#"
                whileHover={{ scale: 1.1, backgroundColor: '#EB1616' }}
                className="w-9 h-9 bg-dark flex items-center justify-center text-primary text-xs font-heading border border-white/10 transition-colors"
                title={s}
              >
                {s[0]}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-4 text-light text-xs font-heading uppercase tracking-widest">
        © {new Date().getFullYear()} MARSMCOE — All Rights Reserved
      </div>
    </footer>
  )
}
