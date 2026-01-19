import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Blog.css'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
  image?: string
}

const Blog = () => {
  const blogPosts: BlogPost[] = [
    {
      id: 'react-best-practices',
      title: 'React Best Practices: Building Scalable Applications',
      excerpt: 'Learn the essential patterns and practices for building large-scale React applications that are maintainable and performant.',
      date: 'January 15, 2024',
      category: 'React',
      readTime: '8 min read',
      image: '🚀'
    },
    {
      id: 'typescript-guide',
      title: 'TypeScript Guide: From Basics to Advanced Patterns',
      excerpt: 'A comprehensive guide to TypeScript, covering everything from basic types to advanced generic patterns and utility types.',
      date: 'January 10, 2024',
      category: 'TypeScript',
      readTime: '12 min read',
      image: '📘'
    },
    {
      id: 'css-animations',
      title: 'Creating Smooth CSS Animations with Framer Motion',
      excerpt: 'Discover how to create stunning, performant animations using Framer Motion and modern CSS techniques.',
      date: 'January 5, 2024',
      category: 'Animation',
      readTime: '10 min read',
      image: '✨'
    },
    {
      id: 'web-performance',
      title: 'Optimizing Web Performance: Tips & Tricks',
      excerpt: 'Practical strategies for improving your website\'s performance, from code splitting to image optimization.',
      date: 'December 28, 2023',
      category: 'Performance',
      readTime: '9 min read',
      image: '⚡'
    },
    {
      id: 'api-design',
      title: 'REST API Design Best Practices',
      excerpt: 'Learn how to design clean, intuitive REST APIs that are easy to use and maintain.',
      date: 'December 20, 2023',
      category: 'Backend',
      readTime: '11 min read',
      image: '🔧'
    },
    {
      id: 'testing-strategies',
      title: 'Testing Strategies for Modern Web Applications',
      excerpt: 'Explore unit testing, integration testing, and end-to-end testing strategies for robust applications.',
      date: 'December 15, 2023',
      category: 'Testing',
      readTime: '13 min read',
      image: '✅'
    }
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="blog" className="blog">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2>Latest Articles</h2>
          <p>Insights on web development, design, and technology</p>
        </motion.div>

        <motion.div
          className="blog-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={itemVariants} className="blog-card">
              <Link to={`/blog/${post.id}`} className="blog-card-link">
                <div className="blog-image">{post.image}</div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="blog-category">{post.category}</span>
                    <span className="blog-date">{post.date}</span>
                  </div>
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-footer">
                    <span className="read-time">{post.readTime}</span>
                    <span className="read-more">Read More →</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Blog
