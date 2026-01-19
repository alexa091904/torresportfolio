import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './BlogPost.css'

interface BlogPostData {
  id: string
  title: string
  date: string
  category: string
  readTime: string
  author: string
  image: string
  content: string
  tags: string[]
}

const BlogPost = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // Sample blog posts data
  const blogPostsData: Record<string, BlogPostData> = {
    'react-best-practices': {
      id: 'react-best-practices',
      title: 'React Best Practices: Building Scalable Applications',
      date: 'January 15, 2024',
      category: 'React',
      readTime: '8 min read',
      author: 'Alexa S. Torres',
      image: '🚀',
      content: `
# React Best Practices: Building Scalable Applications

React has become the go-to framework for building modern web applications. With its component-based architecture and powerful ecosystem, it enables developers to create scalable and maintainable applications.

## Component Organization

When building React applications, how you organize your components matters. Here are some key practices:

### File Structure
Keep your component files organized by feature or domain. This makes it easier to navigate and scale your project.

\`\`\`
src/
  features/
    auth/
      components/
      hooks/
      utils/
    dashboard/
      components/
      hooks/
      utils/
\`\`\`

### Props and State Management
Use TypeScript interfaces to define component props clearly. This catches errors early and improves developer experience.

### Performance Optimization
- Use React.memo for expensive components
- Implement lazy loading with React.lazy and Suspense
- Use useCallback and useMemo appropriately
- Profile with React DevTools Profiler

## Hooks Best Practices

Custom hooks are powerful, but follow these guidelines:

1. Name custom hooks with the \`use\` prefix
2. Keep hooks focused and single-purpose
3. Extract logic into custom hooks for reusability
4. Handle cleanup in useEffect properly

## State Management

Choose the right tool for your state management needs:

- useState for local component state
- useContext for prop drilling issues
- Redux or Zustand for complex global state
- Jotai or Recoil for atomic state management

## Testing

Always write tests for your React components:

- Unit tests with Jest and React Testing Library
- Integration tests for user workflows
- E2E tests with Cypress or Playwright

Following these practices will help you build React applications that are maintainable, performant, and scalable.
      `,
      tags: ['React', 'JavaScript', 'Web Development', 'Best Practices']
    },
    'typescript-guide': {
      id: 'typescript-guide',
      title: 'TypeScript Guide: From Basics to Advanced Patterns',
      date: 'January 10, 2024',
      category: 'TypeScript',
      readTime: '12 min read',
      author: 'Alexa S. Torres',
      image: '📘',
      content: `
# TypeScript Guide: From Basics to Advanced Patterns

TypeScript adds type safety to JavaScript, catching errors during development rather than at runtime.

## Basic Types

Start with the fundamentals:

\`\`\`typescript
// Primitives
const name: string = "Alice"
const age: number = 25
const active: boolean = true

// Arrays
const numbers: number[] = [1, 2, 3]
const strings: Array<string> = ["a", "b"]

// Union types
const id: string | number = 1

// Literal types
const direction: "up" | "down" | "left" | "right" = "up"
\`\`\`

## Interfaces and Types

Define the structure of your data:

\`\`\`typescript
interface User {
  id: number
  name: string
  email: string
}

type Status = "active" | "inactive"
\`\`\`

## Generics

Write reusable, type-safe code with generics:

\`\`\`typescript
function getItem<T>(items: T[], index: number): T {
  return items[index]
}
\`\`\`

## Advanced Patterns

- Conditional types for complex type relationships
- Mapped types for transforming existing types
- Utility types like Pick, Omit, and Record
- Type guards for runtime type checking

TypeScript increases code reliability and developer productivity!
      `,
      tags: ['TypeScript', 'JavaScript', 'Type Safety', 'Web Development']
    },
    'css-animations': {
      id: 'css-animations',
      title: 'Creating Smooth CSS Animations with Framer Motion',
      date: 'January 5, 2024',
      category: 'Animation',
      readTime: '10 min read',
      author: 'Alexa S. Torres',
      image: '✨',
      content: `
# Creating Smooth CSS Animations with Framer Motion

Framer Motion makes it easy to add delightful animations to your React applications.

## Getting Started

Install Framer Motion:

\`\`\`bash
npm install framer-motion
\`\`\`

## Basic Animations

\`\`\`typescript
import { motion } from 'framer-motion'

function Box() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      Hello
    </motion.div>
  )
}
\`\`\`

## Variants

Use variants for complex animations:

\`\`\`typescript
const variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

<motion.div variants={variants} initial="initial" animate="animate" />
\`\`\`

## Scroll Animations

Trigger animations on scroll:

\`\`\`typescript
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
/>
\`\`\`

## Performance Tips

- Use GPU-accelerated properties (transform, opacity)
- Avoid animating layout-affecting properties
- Use will-change CSS sparingly
- Profile animations with DevTools

Beautiful animations enhance user experience!
      `,
      tags: ['Animation', 'Framer Motion', 'CSS', 'React']
    },
    'web-performance': {
      id: 'web-performance',
      title: 'Optimizing Web Performance: Tips & Tricks',
      date: 'December 28, 2023',
      category: 'Performance',
      readTime: '9 min read',
      author: 'Alexa S. Torres',
      image: '⚡',
      content: `
# Optimizing Web Performance: Tips & Tricks

Performance is crucial for user experience. Here are practical strategies to optimize your web applications.

## Code Splitting

Reduce initial load time by splitting your code:

\`\`\`typescript
const Dashboard = lazy(() => import('./Dashboard'))

<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
\`\`\`

## Image Optimization

- Use WebP format with fallbacks
- Implement lazy loading
- Serve appropriately sized images
- Use CDNs for image delivery

## Caching Strategies

- Set appropriate cache headers
- Use service workers for offline support
- Implement versioning for assets

## Monitoring

Use tools like:
- Lighthouse for audits
- Web Vitals for real-world metrics
- DevTools for profiling

Performance matters for SEO, user experience, and conversion rates!
      `,
      tags: ['Performance', 'Optimization', 'Web Development']
    },
    'api-design': {
      id: 'api-design',
      title: 'REST API Design Best Practices',
      date: 'December 20, 2023',
      category: 'Backend',
      readTime: '11 min read',
      author: 'Alexa S. Torres',
      image: '🔧',
      content: `
# REST API Design Best Practices

A well-designed API is essential for building reliable backend systems.

## Resource-Oriented Design

Design your API around resources:

\`\`\`
GET    /api/users           # List users
POST   /api/users           # Create user
GET    /api/users/:id       # Get specific user
PUT    /api/users/:id       # Update user
DELETE /api/users/:id       # Delete user
\`\`\`

## HTTP Status Codes

Use appropriate status codes:

- 200 OK - Successful request
- 201 Created - Resource created
- 400 Bad Request - Invalid input
- 401 Unauthorized - Authentication required
- 404 Not Found - Resource not found
- 500 Internal Server Error

## Versioning

Version your API for backwards compatibility:

\`\`\`
/api/v1/users
/api/v2/users
\`\`\`

## Documentation

Always document your API thoroughly with examples and use cases.

Good API design leads to happy developers and happy users!
      `,
      tags: ['API', 'Backend', 'REST', 'Web Development']
    },
    'testing-strategies': {
      id: 'testing-strategies',
      title: 'Testing Strategies for Modern Web Applications',
      date: 'December 15, 2023',
      category: 'Testing',
      readTime: '13 min read',
      author: 'Alexa S. Torres',
      image: '✅',
      content: `
# Testing Strategies for Modern Web Applications

Testing is fundamental to building reliable applications.

## Testing Pyramid

Balance your testing approach:

- Unit Tests: Fast, isolated, many
- Integration Tests: Moderate speed, moderate count
- E2E Tests: Slow, realistic, few

## Unit Testing

Test individual functions and components:

\`\`\`typescript
describe('add', () => {
  it('should add two numbers', () => {
    expect(add(2, 3)).toBe(5)
  })
})
\`\`\`

## React Testing

Use React Testing Library for user-centric tests:

\`\`\`typescript
render(<Button onClick={handleClick}>Click</Button>)
fireEvent.click(screen.getByRole('button'))
expect(handleClick).toHaveBeenCalled()
\`\`\`

## E2E Testing

Test complete user workflows with Cypress or Playwright:

\`\`\`typescript
cy.visit('/')
cy.get('[data-cy=email]').type('test@example.com')
cy.get('[data-cy=submit]').click()
cy.contains('Success').should('be.visible')
\`\`\`

## Test Coverage

Aim for meaningful coverage, not just high percentages. Focus on critical paths.

Well-tested applications are maintainable and reliable!
      `,
      tags: ['Testing', 'Jest', 'React', 'Cypress']
    },
  }

  const post = blogPostsData[id || '']

  if (!post) {
    return (
      <div className="blog-post-container">
        <div className="container">
          <div className="not-found">
            <h1>Post Not Found</h1>
            <Link to="/#blog" className="btn btn-primary">
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="blog-post-container">
      <motion.div
        className="blog-post-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="container">
          <div className="post-header-content">
            <div className="post-meta">
              <span className="post-category">{post.category}</span>
              <span className="post-date">{post.date}</span>
              <span className="post-read-time">{post.readTime}</span>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-author">By {post.author}</p>
          </div>
        </div>
      </motion.div>

      <div className="container">
        <div className="blog-post-content">
          <article className="post-content">
            {post.content.split('\n').map((paragraph, idx) => {
              if (paragraph.startsWith('# ')) {
                return <h1 key={idx}>{paragraph.substring(2)}</h1>
              }
              if (paragraph.startsWith('## ')) {
                return <h2 key={idx}>{paragraph.substring(3)}</h2>
              }
              if (paragraph.startsWith('- ')) {
                return <li key={idx}>{paragraph.substring(2)}</li>
              }
              if (paragraph.trim() === '') {
                return <br key={idx} />
              }
              return paragraph.trim() ? (
                <p key={idx}>{paragraph}</p>
              ) : null
            })}
          </article>

          <aside className="post-sidebar">
            <div className="tags-section">
              <h3>Tags</h3>
              <div className="tags">
                {post.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="share-section">
              <h3>Share</h3>
              <div className="share-buttons">
                <button className="share-btn" title="Share on Twitter">
                  𝕏
                </button>
                <button className="share-btn" title="Share on LinkedIn">
                  in
                </button>
                <button className="share-btn" title="Share on Facebook">
                  f
                </button>
              </div>
            </div>
          </aside>
        </div>

        <div className="post-navigation">
          <Link to="/#blog" className="btn btn-primary">
            ← Back to Blog
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BlogPost
