# 🏗️ Component Documentation

## Project Structure Overview

```
src/
├── components/          # Reusable components
│   ├── Navigation.tsx   # Navigation bar with mobile menu
│   ├── Navigation.css
│   ├── Footer.tsx       # Footer with links
│   └── Footer.css
│
├── sections/            # Page sections
│   ├── Hero.tsx         # Hero/landing section
│   ├── Hero.css
│   ├── About.tsx        # About me section
│   ├── About.css
│   ├── Projects.tsx     # Projects showcase
│   ├── Projects.css
│   ├── Skills.tsx       # Skills section
│   ├── Skills.css
│   ├── Contact.tsx      # Contact form
│   └── Contact.css
│
├── styles/              # Global styles
│   └── index.css        # CSS variables and global styles
│
├── hooks/               # React hooks (for future custom hooks)
├── utils/               # Utility functions
├── assets/              # Images and static files
│
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── App.css
```

---

## Component Breakdown

### **Navigation Component**
**File:** `src/components/Navigation.tsx`

**Features:**
- Sticky navigation on scroll
- Mobile hamburger menu
- Dark mode toggle button
- Smooth scroll anchor links
- Floating effect in hero section

**Props:**
```tsx
interface NavigationProps {
  isDarkMode: boolean
  onToggleDarkMode: () => void
}
```

**Usage:**
```tsx
<Navigation isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />
```

---

### **Hero Section**
**File:** `src/sections/Hero.tsx`

**Features:**
- Welcome message with gradient text
- Animated blobs in background
- Call-to-action buttons
- Fade-in animations on load

**Key Elements:**
- Hero title with gradient effect
- Subtitle (profession/tagline)
- Two CTA buttons
- Animated background blobs

**Customize:**
- Change title and tagline (lines 19-24)
- Update button text (lines 47-61)
- Modify blob animations (lines 63-82)

---

### **About Section**
**File:** `src/sections/About.tsx`

**Features:**
- Personal bio (left side)
- Stats cards (right side)
- Scroll-triggered animations
- Hover effects on stats

**Stats to Update (lines 25-35):**
```tsx
{ number: '5+', label: 'Years Experience' }
{ number: '20+', label: 'Projects Completed' }
{ number: '15+', label: 'Happy Clients' }
```

---

### **Projects Section**
**File:** `src/sections/Projects.tsx`

**Features:**
- Project grid display
- Project cards with hover effects
- Technology tags
- Links to demo and GitHub

**Project Object Structure:**
```tsx
interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  link: string          // Live demo URL
  github: string        // GitHub repo URL
}
```

**Card Features:**
- Hover lift effect
- Icon buttons for links
- Color-coded tags
- Responsive grid layout

---

### **Skills Section**
**File:** `src/sections/Skills.tsx`

**Features:**
- Skill categories grid
- Skill items with hover effects
- Animated progress bars
- Proficiency indicators

**Skill Categories:**
```tsx
interface SkillCategory {
  category: string
  skills: string[]
}
```

**Progress Bars:**
- Frontend: 90%
- Backend: 85%
- DevOps & Tools: 80%

**Customize:**
- Add/remove categories (lines 10-28)
- Update skill lists
- Modify proficiency percentages (lines 60-85)

---

### **Contact Section**
**File:** `src/sections/Contact.tsx`

**Features:**
- Contact information display
- Email input form
- Form validation
- Success/error messages
- Submit button with loading state

**Form Validation:**
- Name (required)
- Email (required, email format)
- Message (required)

**Form State:**
```tsx
interface FormData {
  name: string
  email: string
  message: string
}
```

**Form States:**
- `idle`: Default state
- `success`: Message sent successfully
- `error`: Submission failed
- `isSubmitting`: Form submitting

**Customize:**
- Update contact info (lines 92-102)
- Change form fields
- Integrate email service (see SETUP.md)

---

### **Footer Component**
**File:** `src/components/Footer.tsx`

**Features:**
- Quick links
- Social media links
- Copyright notice
- Brand description

**Social Links:**
```tsx
const socialLinks = [
  { name: 'GitHub', icon: '🐙', url: '#' },
  { name: 'LinkedIn', icon: '💼', url: '#' },
  // Add more...
]
```

**Customize:**
- Update social URLs (lines 32-38)
- Change copyright year (auto-updates)
- Modify footer description (line 52)

---

### **App Component**
**File:** `src/App.tsx`

**Features:**
- Dark mode state management
- Component composition
- Theme switching

**State:**
```tsx
const [isDarkMode, setIsDarkMode] = useState(false)
```

**Renders:**
1. Navigation (with dark mode controls)
2. Hero section
3. About section
4. Projects section
5. Skills section
6. Contact section
7. Footer

---

## Animation Details

### Framer Motion Effects Used

**1. Stagger Children Animation**
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
}
```

**2. Scroll-Triggered Animations**
```tsx
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
```

**3. Hover Effects**
```tsx
whileHover={{ scale: 1.05, y: -10 }}
whileTap={{ scale: 0.95 }}
```

**4. Page Entrance**
```tsx
initial={{ y: -100 }}
animate={{ y: 0 }}
transition={{ duration: 0.5 }}
```

---

## Styling System

### CSS Variables (src/styles/index.css)

**Colors:**
```css
--primary-color: #6366f1        /* Brand color */
--secondary-color: #8b5cf6      /* Accent */
--text-primary: #1f2937         /* Main text */
--text-secondary: #6b7280       /* Secondary text */
--bg-primary: #ffffff           /* Main bg */
--bg-secondary: #f9fafb         /* Secondary bg */
```

**Effects:**
```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1)
--transition: all 0.3s ease
```

### Dark Mode

Classes added to `<html>` element when dark mode is active:
```tsx
document.documentElement.classList.add('dark')
```

CSS Variables automatically update:
```css
html.dark {
  --text-primary: #f9fafb
  --bg-primary: #111827
  /* ... */
}
```

---

## Responsive Breakpoints

### Mobile First Approach

**Tablet (max-width: 968px)**
- Navigation adjusts
- Section titles shrink
- Grid layouts reorganize

**Mobile (max-width: 768px)**
- Hamburger menu enabled
- Full-width sections
- Single column layouts
- Reduced padding

**Small Mobile (max-width: 480px)**
- Minimal padding
- Single column grids
- Compact buttons

---

## Common Customizations

### Change a Section Title
All section titles use the same class:
```tsx
<h2 className="section-title">About Me</h2>
```

### Add a New Skill Category
In `Skills.tsx`:
```tsx
{
  category: 'Mobile',
  skills: ['React Native', 'Flutter', 'Swift']
}
```

### Change Animation Speed
Modify `transition` duration in Framer Motion:
```tsx
transition={{ duration: 0.5 }}  // Faster
transition={{ duration: 1.5 }}  // Slower
```

### Update Colors
Change CSS variables in `src/styles/index.css`:
```css
--primary-color: #your-color
```

---

## Performance Tips

1. **Images**: Optimize size before adding to assets
2. **Animations**: Use `will-change` CSS for heavy animations
3. **Code Splitting**: Vite handles automatically
4. **Lazy Loading**: Implement for below-fold content

---

## Accessibility Features

- ✅ Semantic HTML
- ✅ Keyboard navigation
- ✅ Alt text ready
- ✅ Color contrast compliance
- ✅ Focus states on interactive elements

---

## Browser Compatibility

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+

---

**Need more help? Check the SETUP.md file or the main README!**
