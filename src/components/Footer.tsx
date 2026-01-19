import { motion } from 'framer-motion'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'GitHub', icon: '🐙', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Twitter', icon: '𝕏', url: '#' },
    { name: 'Email', icon: '✉️', url: 'mailto:your.email@example.com' },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="footer-section">
            <h3>Portfolio</h3>
            <p>Crafting beautiful digital experiences with code and creativity.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <motion.a href="#home" whileHover={{ x: 5 }}>
                  Home
                </motion.a>
              </li>
              <li>
                <motion.a href="#about" whileHover={{ x: 5 }}>
                  About
                </motion.a>
              </li>
              <li>
                <motion.a href="#projects" whileHover={{ x: 5 }}>
                  Projects
                </motion.a>
              </li>
              <li>
                <motion.a href="#contact" whileHover={{ x: 5 }}>
                  Contact
                </motion.a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow</h4>
            <div className="social-links">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  className="social-link"
                  title={link.name}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p>&copy; {currentYear} Portfolio. All rights reserved.</p>
          <p>Designed & Built with ❤️ by Your Name</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
