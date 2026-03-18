import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
}

export default function About() {
  return (
    <main className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mb-16">
        <span className="section-tag">About Us</span>
        <h1 className="section-title mt-2">More Than Just A College Club</h1>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <motion.img
          src="/img/mars-logo.png"
          alt="MARS"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="w-full max-w-sm mx-auto"
        />
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1}>
          <p className="text-light leading-relaxed mb-4">
            MARS is a dynamic and vibrant club dedicated to fostering technical excellence, innovation,
            and personal growth among students. With a strong focus on technical events, national and
            international competitions, workshops, and self-development initiatives, we strive to create
            an environment that nurtures creativity, curiosity, and collaboration.
          </p>
          <p className="text-light leading-relaxed mb-4">
            Membership at MARS is open to all students passionate about technology and innovation. Whether
            you're an aspiring engineer, a tech enthusiast, or a budding entrepreneur, MARS welcomes you
            to be a part of our thriving community.
          </p>
          <p className="text-light leading-relaxed">
            Be a part of something extraordinary and unleash your potential at MARS — where creativity,
            knowledge, and ambition converge to shape a better tomorrow.
          </p>
          <div className="mt-8 border-l-4 border-primary pl-5">
            <p className="font-heading text-white uppercase text-xl tracking-widest italic">"Thinking Beyond Boundaries."</p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
