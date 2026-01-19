import { motion } from 'framer-motion'
import './Skills.css'

interface SkillCategory {
  category: string
  skills: string[]
}

const Skills = () => {
  const skillCategories: SkillCategory[] = [
    {
      category: 'Frontend',
      skills: ['React', 'TypeScript', 'CSS', 'Tailwind CSS', 'HTML5'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB'],
    },
    {
      category: 'Tools & DevOps',
      skills: ['Git', 'Docker', 'AWS', 'Figma', 'VS Code'],
    },
    {
      category: 'Soft Skills',
      skills: ['Problem Solving', 'Team Work', 'Communication', 'Adaptability'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.category}
              className="skill-category"
              variants={itemVariants}
            >
              <h3>{category.category}</h3>
              <div className="skill-items">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    className="skill-item"
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="skill-name">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Bars */}
        <motion.div
          className="skill-bars"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="skill-bar-item">
            <div className="skill-bar-header">
              <span>React & Frontend</span>
              <span>90%</span>
            </div>
            <motion.div
              className="skill-bar-container"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="skill-bar"
                style={{ width: '90%' }}
                initial={{ width: 0 }}
                whileInView={{ width: '90%' }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
              />
            </motion.div>
          </div>

          <div className="skill-bar-item">
            <div className="skill-bar-header">
              <span>Backend & Databases</span>
              <span>85%</span>
            </div>
            <motion.div
              className="skill-bar-container"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="skill-bar"
                style={{ width: '85%' }}
                initial={{ width: 0 }}
                whileInView={{ width: '85%' }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: true }}
              />
            </motion.div>
          </div>

          <div className="skill-bar-item">
            <div className="skill-bar-header">
              <span>DevOps & Tools</span>
              <span>80%</span>
            </div>
            <motion.div
              className="skill-bar-container"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="skill-bar"
                style={{ width: '80%' }}
                initial={{ width: 0 }}
                whileInView={{ width: '80%' }}
                transition={{ duration: 1, delay: 0.4 }}
                viewport={{ once: true }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
