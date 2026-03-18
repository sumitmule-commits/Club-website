import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'

// ─── EMAILJS CONFIG — fill these in after setting up EmailJS ──────────────────
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="pt-32 pb-20 max-w-4xl mx-auto px-4">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mb-12">
        <span className="section-tag">Get In Touch</span>
        <h1 className="section-title mt-2">Contact Us</h1>
        <p className="text-light mt-4 max-w-xl">Have a question or want to collaborate? Drop us a message and we'll get back to you.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Info */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="flex flex-col gap-6">
          {[
            { label: 'Address', value: "Mars Club, PES's Modern College of Engineering, Pune-05" },
            { label: 'Email', value: 'marsmcoe@gmail.com' },
          ].map((item) => (
            <div key={item.label} className="border-l-2 border-primary pl-4">
              <p className="font-heading text-white uppercase tracking-widest text-xs mb-1">{item.label}</p>
              <p className="text-light text-sm">{item.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4"
        >
          {[
            { name: 'name', placeholder: 'Your Name', type: 'text' },
            { name: 'email', placeholder: 'Your Email', type: 'email' },
            { name: 'subject', placeholder: 'Subject', type: 'text' },
          ].map((f) => (
            <input
              key={f.name}
              name={f.name}
              type={f.type}
              placeholder={f.placeholder}
              required
              className="bg-dark-2 border border-white/10 text-white placeholder-light px-4 py-3 focus:border-primary outline-none transition-colors font-body text-sm"
            />
          ))}
          <textarea
            name="message"
            rows={5}
            placeholder="Your Message"
            required
            className="bg-dark-2 border border-white/10 text-white placeholder-light px-4 py-3 focus:border-primary outline-none transition-colors font-body text-sm resize-none"
          />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message →'}
          </button>

          {status === 'success' && (
            <p className="text-green-400 font-heading uppercase tracking-widest text-sm">
              ✓ Message sent! We'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="text-primary font-heading uppercase tracking-widest text-sm">
              ✗ Something went wrong. Try emailing us directly.
            </p>
          )}
        </motion.form>
      </div>
    </main>
  )
}
