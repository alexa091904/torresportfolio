import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Navigation.css'

interface NavigationProps {
  isDarkMode: boolean
  onToggleDarkMode: () => void
}

const Navigation = ({ isDarkMode, onToggleDarkMode }: NavigationProps) => {
  const [isSticky, setIsSticky] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = ['Home', 'About', 'Projects', 'Skills', 'Blog', 'Contact']

  const handleNavClick = (item: string) => {
    if (item.toLowerCase() === 'blog') {
      const element = document.getElementById('blog')
      element?.scrollIntoView({ behavior: 'smooth' })
    } else {
      const element = document.getElementById(item.toLowerCase())
      element?.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.nav
      className={`navbar ${isSticky ? 'sticky' : 'floating'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        <motion.div
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Portfolio
        </motion.div>

        {/* Desktop Menu */}
        <ul className="nav-menu desktop">
          {navItems.map((item) => (
            <motion.li
              key={item}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              <button onClick={() => handleNavClick(item)} className="nav-link">
                {item}
              </button>
            </motion.li>
          ))}
        </ul>

        {/* Controls */}
        <div className="nav-controls">
          <motion.button
            className="theme-toggle"
            onClick={onToggleDarkMode}
            whileHover={{ rotate: 20 }}
            whileTap={{ rotate: 0 }}
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </motion.button>

          {/* Mobile Menu Toggle */}
          <motion.button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <span></span>
            <span></span>
            <span></span>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.ul
          className="nav-menu mobile"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {navItems.map((item) => (
            <motion.li
              key={item}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <button onClick={() => handleNavClick(item)} className="nav-link">
                {item}
              </button>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </motion.nav>
  )
}

export default Navigation
