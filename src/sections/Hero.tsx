import { motion } from 'framer-motion'
import { useTypewriter } from '../hooks/useTypewriter'
import './Hero.css'

const Hero = () => {
  const roles = [
    'Full Stack Developer',
    'Creative Problem Solver',
    'Tech Enthusiast',
    'Code Craftsman'
  ]
  
  const typewriterText = useTypewriter({
    words: roles,
    typingSpeed: 80,
    deletingSpeed: 40,
    delayBetweenWords: 2000,
    loop: true,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="home" className="hero">
      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            Hi, I'm <span className="gradient-text">Alexa S. Torres</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            {typewriterText}
            <span className="typewriter-cursor">|</span>
          </motion.p>

          <motion.p variants={itemVariants} className="hero-description">
            Welcome to my portfolio. I craft beautiful, functional digital experiences
            with modern technologies and a passion for clean code.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-buttons">
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.button>
            <motion.button
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Animated Background */}
        <div className="hero-background">
          <motion.div
            className="blob blob-1"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="blob blob-2"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
