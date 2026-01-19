# 📚 Portfolio Setup & Customization Guide

## Quick Start

Your modern portfolio website is ready! Follow these steps to customize it with your information.

### Running the Project

**Development Server:**
```bash
npm run dev
```
The site will open at `http://localhost:3000`

**Build for Production:**
```bash
npm run build
```

**Preview Production Build:**
```bash
npm run preview
```

---

## 🎨 Customization Guide

### 1. **Personal Information**

#### Update Your Name & Title
File: `src/sections/Hero.tsx` (line 19)

```tsx
<motion.h1 variants={itemVariants} className="hero-title">
  Hi, I'm <span className="gradient-text">YOUR NAME HERE</span>
</motion.h1>

<motion.p variants={itemVariants} className="hero-subtitle">
  YOUR TITLE | YOUR SPECIALTY | YOUR EXPERTISE
</motion.p>
```

#### Update Footer
File: `src/components/Footer.tsx` (line 58)
```tsx
<p>Designed & Built with ❤️ by Your Name</p>
```

---

### 2. **Projects Section**

File: `src/sections/Projects.tsx` (lines 11-30)

Update the `projects` array with your projects:

```tsx
const projects: Project[] = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'A brief description of what this project does...',
    tags: ['React', 'Node.js', 'MongoDB'],
    link: 'https://your-demo-link.com',
    github: 'https://github.com/yourusername/project',
  },
  // Add more projects...
]
```

**Properties:**
- `title`: Project name
- `description`: 1-2 sentence description
- `tags`: Technologies used (2-5 tags)
- `link`: URL to live demo
- `github`: GitHub repository URL

---

### 3. **Skills Section**

File: `src/sections/Skills.tsx` (lines 10-28)

Update the `skillCategories` array:

```tsx
const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL'],
  },
  // Add more categories...
]
```

Update skill bars (lines 60-85) with your actual proficiency levels:
```tsx
<span>React & Frontend</span>
<span>90%</span>  // Change 90 to your level
```

---

### 4. **About Section**

File: `src/sections/About.tsx` (lines 28-40)

Update your bio:
```tsx
<p>
  I'm a passionate full-stack developer...
</p>
```

Update stats (lines 42-55):
```tsx
<motion.div className="stat" ...>
  <h3>5+</h3>
  <p>Years Experience</p>
</motion.div>
```

---

### 5. **Contact Information**

File: `src/sections/Contact.tsx` (lines 92-102)

Update contact details:
```tsx
<motion.div className="contact-item" ...>
  <span>📧</span>
  <a href="mailto:your.email@example.com">your.email@example.com</a>
</motion.div>
```

---

### 6. **Social Links**

File: `src/components/Footer.tsx` (lines 32-38)

Update social media URLs:
```tsx
const socialLinks = [
  { name: 'GitHub', icon: '🐙', url: 'https://github.com/yourusername' },
  { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/in/yourprofile' },
  // Add or modify links
]
```

---

## 🎨 Styling Customization

### Change Color Scheme

File: `src/styles/index.css` (lines 1-10)

```css
:root {
  --primary-color: #6366f1;        /* Main brand color */
  --secondary-color: #8b5cf6;      /* Accent color */
  --text-primary: #1f2937;         /* Main text */
  --text-secondary: #6b7280;       /* Secondary text */
  --bg-primary: #ffffff;           /* Main background */
  --bg-secondary: #f9fafb;         /* Secondary background */
  /* ... more variables */
}
```

### Change Fonts

Update font in `src/styles/index.css`:
```css
body {
  font-family: 'Your Font', sans-serif;
}
```

Import from Google Fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

### Dark Mode

Dark mode is enabled by default and toggle is in the navigation. Styles are automatically applied when `html.dark` class is present.

---

## 🔌 Email Integration (Contact Form)

### Option 1: EmailJS (Recommended)

1. **Install EmailJS:**
```bash
npm install @emailjs/browser
```

2. **Get API Keys:**
   - Sign up at [EmailJS](https://www.emailjs.com)
   - Get your Service ID, Template ID, and Public Key

3. **Update Contact.tsx:**
```tsx
import emailjs from '@emailjs/browser'

// Initialize EmailJS
emailjs.init('YOUR_PUBLIC_KEY')

// In handleSubmit function:
const result = await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
  }
)
```

### Option 2: Backend API

Update the `handleSubmit` function in `src/sections/Contact.tsx`:

```tsx
const response = await fetch('https://your-api.com/send-email', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
```

### Option 3: Formspree

1. Sign up at [Formspree](https://formspree.io)
2. Create a form and get your form ID
3. Update the Contact form to use Formspree's endpoint

---

## 📱 Mobile Optimization

All sections are mobile-responsive with breakpoints at:
- **768px**: Tablet
- **480px**: Mobile

CSS media queries are already included in each component's CSS file.

---

## 🚀 Performance Optimization

### Image Optimization
- Place images in `src/assets/`
- Use appropriate image formats (WebP, PNG, JPG)
- Consider lazy loading for below-the-fold images

### Code Splitting
- Vite automatically handles code splitting
- Large dependencies are automatically split into chunks

### Production Build
```bash
npm run build
```

The optimized build is in the `dist/` folder (~325KB gzipped).

---

## 🔐 Environment Variables

Create a `.env.local` file for sensitive data:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Access in code:
```tsx
import.meta.env.VITE_YOUR_VARIABLE
```

---

## 📋 SEO Optimization

### Meta Tags

Update in `index.html`:
```html
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="developer, react, portfolio">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your description">
```

### Open Graph

Add social sharing preview:
```html
<meta property="og:image" content="https://yoursite.com/preview.jpg">
```

---

## 🐛 Troubleshooting

### Dev Server Not Starting
- Ensure Node.js 18+ is installed: `node --version`
- Clear node_modules: `rm -r node_modules` → `npm install`

### Build Errors
- Run `npm run lint` to check TypeScript errors
- Clear dist folder: `rm -r dist`

### Styles Not Updating
- Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Check CSS file paths in components

---

## 📦 Project Dependencies

- **React 18**: UI library
- **Framer Motion**: Animations
- **TypeScript**: Type safety
- **Vite**: Build tool
- **React Intersection Observer**: Scroll animations

---

## 🎯 Next Steps

1. ✅ Update hero section with your name
2. ✅ Add your projects
3. ✅ Update skills section
4. ✅ Add social links
5. ✅ Integrate email service
6. ✅ Customize colors/fonts
7. ✅ Build and deploy

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages
Update `vite.config.ts`:
```ts
export default defineConfig({
  base: '/repository-name/',
})
```

---

## 📞 Support

- Check [Framer Motion Docs](https://www.framer.com/motion/)
- Check [React Docs](https://react.dev)
- Check [Vite Docs](https://vitejs.dev)

---

**Happy coding! 🎉 Your portfolio is ready to impress.**
