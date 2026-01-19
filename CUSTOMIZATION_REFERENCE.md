# 🎨 Customization Reference

Quick reference for all customizable elements in your portfolio.

## Text Content

### Hero Section (`src/sections/Hero.tsx`)

| Element | Line | Current | Change To |
|---------|------|---------|-----------|
| First Name | 19 | "Your Name" | Your actual name |
| Title Line 1 | 23 | "Full Stack Developer" | Your profession |
| Title Line 2 | 23 | "Creative Problem Solver" | Your specialty |
| Description | 27 | "Welcome to my portfolio..." | Your intro |
| Button 1 | 48 | "View My Work" | Your text |
| Button 2 | 53 | "Get In Touch" | Your text |

### About Section (`src/sections/About.tsx`)

| Element | Line | Edit |
|---------|------|------|
| First paragraph | 28 | Your background story |
| Second paragraph | 32 | Your experience |
| Third paragraph | 36 | Your interests |
| Stat 1 - Number | 44 | Years of experience |
| Stat 1 - Label | 45 | "Years Experience" |
| Stat 2 - Number | 51 | Projects/work count |
| Stat 2 - Label | 52 | Your metric |
| Stat 3 - Number | 58 | Another metric |
| Stat 3 - Label | 59 | "Happy Clients" or similar |

### Contact Section (`src/sections/Contact.tsx`)

| Element | Line | Edit |
|---------|------|------|
| Heading | 88 | "Let's Connect!" |
| Description | 89 | Your contact intro |
| Email address | 94 | your.email@example.com |
| Phone number | 100 | +1 (234) 567-890 |
| Location | 106 | Your City, Country |

### Footer (`src/components/Footer.tsx`)

| Element | Line | Edit |
|---------|------|------|
| Site title | 47 | "Portfolio" |
| Description | 48 | Your tagline |
| Copyright name | 59 | Your name |

---

## Projects (`src/sections/Projects.tsx`)

### Add a New Project

Add to the `projects` array (lines 11-30):

```tsx
{
  id: 5,                                              // Unique number
  title: 'Project Name',                              // Project title
  description: 'What this project does...',          // 1-2 sentences
  tags: ['React', 'Node.js', 'MongoDB'],            // 2-5 technologies
  link: 'https://your-demo.com',                     // Live demo URL
  github: 'https://github.com/you/project',         // GitHub URL
}
```

### Example Project
```tsx
{
  id: 5,
  title: 'Real Estate Platform',
  description: 'Full-featured property management system with listings, filters, and booking system.',
  tags: ['React', 'Express', 'PostgreSQL', 'Stripe'],
  link: 'https://realestateapp.com',
  github: 'https://github.com/johndoe/realestateapp',
}
```

---

## Skills (`src/sections/Skills.tsx`)

### Skill Categories (lines 10-28)

Update the `skillCategories` array:

```tsx
{
  category: 'Category Name',
  skills: ['Skill 1', 'Skill 2', 'Skill 3', 'Skill 4']
}
```

### Proficiency Bars (lines 60-85)

Update percentages:
```tsx
<span>React & Frontend</span>
<span>90%</span>  // Change 90 to your level
```

---

## Colors & Styling (`src/styles/index.css`)

### CSS Variables (lines 1-20)

```css
:root {
  --primary-color: #6366f1;           /* Main brand color */
  --secondary-color: #8b5cf6;         /* Accent/gradient color */
  --text-primary: #1f2937;            /* Main text color */
  --text-secondary: #6b7280;          /* Secondary text */
  --bg-primary: #ffffff;              /* Main background */
  --bg-secondary: #f9fafb;            /* Secondary background */
  --border-color: #e5e7eb;            /* Border colors */
  --success-color: #10b981;           /* Success messages */
  --error-color: #ef4444;             /* Error messages */
}

html.dark {
  --text-primary: #f9fafb;            /* Dark mode text */
  --bg-primary: #111827;              /* Dark mode background */
  --bg-secondary: #1f2937;            /* Dark mode secondary */
  --border-color: #374151;            /* Dark mode borders */
}
```

### Color Examples

| Use | Current | Popular Alternatives |
|-----|---------|----------------------|
| Primary | #6366f1 (Indigo) | #3b82f6 (Blue), #8b5cf6 (Purple), #ec4899 (Pink) |
| Secondary | #8b5cf6 (Purple) | #f59e0b (Amber), #10b981 (Green) |
| Text | #1f2937 (Dark) | #000000, #111827 |

---

## Navigation (`src/components/Navigation.tsx`)

### Update Nav Items (line 25)

```tsx
const navItems = ['Home', 'About', 'Projects', 'Skills', 'Contact']
```

Change to:
```tsx
const navItems = ['Home', 'About', 'Projects', 'Skills', 'Blog', 'Contact']
```

Each must have a matching section ID:
```tsx
<section id="blog"> ... </section>
```

### Logo Text (line 33)

```tsx
<div className="logo">Portfolio</div>
```

Change to:
```tsx
<div className="logo">Your Name</div>
```

---

## Social Links (`src/components/Footer.tsx`)

### Update Social Links (lines 32-38)

```tsx
const socialLinks = [
  { name: 'GitHub', icon: '🐙', url: 'https://github.com/yourusername' },
  { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/in/yourname' },
  { name: 'Twitter', icon: '𝕏', url: 'https://twitter.com/yourhandle' },
  { name: 'Email', icon: '✉️', url: 'mailto:your.email@example.com' },
]
```

Add or remove links as needed. Emoji icons are at https://emojipedia.org/

---

## Animations

### Animation Speed

Global transition (affects all animations):
```css
/* src/styles/index.css line 11 */
--transition: all 0.3s ease;

/* Change 0.3s to: */
--transition: all 0.2s ease;  /* Faster */
--transition: all 0.5s ease;  /* Slower */
```

### Individual Component Animations

Example from Hero (`src/sections/Hero.tsx`):
```tsx
transition={{ duration: 0.8 }}    /* Change 0.8 to desired seconds */
```

---

## Forms

### Contact Form Fields (`src/sections/Contact.tsx`)

Current fields: Name, Email, Message

To add fields:
1. Add to `FormData` interface (line 7)
2. Add to JSX form (lines 88-102)
3. Update `handleSubmit` function

Example - adding phone field:
```tsx
interface FormData {
  name: string
  email: string
  phone: string           // Add this
  message: string
}

// In form JSX:
<div className="form-group">
  <input
    type="tel"
    name="phone"
    placeholder="Your Phone"
    value={formData.phone}
    onChange={handleChange}
  />
</div>
```

---

## Dark Mode

### Toggle Dark Mode

Already implemented! Located in `src/App.tsx` (lines 13-19):
```tsx
const [isDarkMode, setIsDarkMode] = useState(false)

useEffect(() => {
  if (isDarkMode) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}, [isDarkMode])
```

### Default Dark Mode

To start with dark mode enabled:
```tsx
const [isDarkMode, setIsDarkMode] = useState(true)  // Change false to true
```

---

## Meta Tags (index.html)

### Update Page Title

```html
<!-- index.html line 6 -->
<title>Your Name - Portfolio</title>
```

### Update Meta Description

```html
<!-- index.html line 5 -->
<meta name="description" content="Your portfolio description here" />
```

---

## Environment Variables (Optional)

Create `.env.local` for sensitive data:

```env
VITE_EMAILJS_SERVICE_ID=your_id
VITE_EMAILJS_TEMPLATE_ID=your_id
VITE_EMAILJS_PUBLIC_KEY=your_key
```

Access in code:
```tsx
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
```

---

## Responsive Design

### Modify Breakpoints (`src/styles/index.css` and component CSS)

Current breakpoints:
```css
@media (max-width: 968px) { /* Tablet */ }
@media (max-width: 768px) { /* Mobile */ }
@media (max-width: 480px) { /* Small mobile */ }
```

Change to:
```css
@media (max-width: 1024px) { /* Your tablet */ }
@media (max-width: 640px) { /* Your mobile */ }
```

---

## Content Length Guidelines

| Element | Length | Example |
|---------|--------|---------|
| Name | 1-20 chars | "John Smith" |
| Title | 30-50 chars | "Full Stack Developer & UI Designer" |
| Bio paragraph | 200-300 chars | "Experienced developer passionate about..." |
| Project title | 15-40 chars | "E-Commerce Platform" |
| Project description | 100-150 chars | "A full-featured... with real-time..." |
| Skill name | 5-25 chars | "React", "Node.js", "UI Design" |

---

## Common Customizations Quick List

✅ Easy (Text Only)
- [ ] Name in Hero
- [ ] Email address
- [ ] Social links
- [ ] Project titles
- [ ] Skill names

✅ Medium (Add/Remove)
- [ ] New projects
- [ ] New skills
- [ ] New social links
- [ ] New nav items

✅ Advanced (Code)
- [ ] Colors (CSS variables)
- [ ] Animations (Framer Motion)
- [ ] Form fields
- [ ] Email integration

---

## Files to Edit (In Order)

1. **Hero.tsx** - Your intro (5 min)
2. **Contact.tsx** - Your email (2 min)
3. **Footer.tsx** - Social links (5 min)
4. **Projects.tsx** - Your projects (10 min)
5. **Skills.tsx** - Your skills (5 min)
6. **About.tsx** - Your bio (5 min)
7. **index.css** - Colors (optional, 10 min)

**Total Time: 40 minutes to personalize completely**

---

**Ready to customize? Start with the Hero section!**
