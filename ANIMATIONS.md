# ✨ Animations & Interactions Guide

Your portfolio features sophisticated, performance-optimized animations throughout. This guide explains all animations and how to customize them.

---

## Animation Overview

### Global Transition System

All animations use consistent timing functions:

```css
--transition-fast:    200ms  /* UI interactions, hovers */
--transition-base:    300ms  /* Default component animations */
--transition-slow:    500ms  /* Page transitions */
```

**Cubic Bezier**: `cubic-bezier(0.4, 0, 0.2, 1)`
- Natural easing curve
- Optimized for UI animations
- Feels smooth and responsive

---

## Section-by-Section Animations

### 1. Navigation Bar

#### Entrance Animation
```tsx
initial={{ y: -100 }}
animate={{ y: 0 }}
transition={{ duration: 0.5 }}
```
- Slides down from top on page load
- Smooth deceleration

#### State Transitions
- **Sticky Mode**: Transitions to sticky when user scrolls past hero
- **Smooth**: Uses `transition: all 0.3s` for state changes

#### Link Hover Effects
```css
.nav-link::after {
  width: 0;
  transition: width 200ms;
}

.nav-link:hover::after {
  width: 100%;  /* Underline grows */
}
```
- Animated underline on hover
- Reveals from left to right

#### Theme Toggle
```tsx
whileHover={{ rotate: 20, scale: 1.05 }}
whileTap={{ rotate: 0 }}
```
- Rotates on hover (20 degrees)
- Snaps back on release
- Scale increases for emphasis

#### Mobile Menu
```tsx
initial={{ opacity: 0, height: 0 }}
animate={{ opacity: 1, height: 'auto' }}
exit={{ opacity: 0, height: 0 }}
```
- Smooth open/close animation
- Items animate in with stagger

---

### 2. Hero Section

#### Hero Title & Subtitle
```tsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
```
- Fade-in with slight up movement
- Sequential animation (staggered)

#### Gradient Text Animation
```css
@keyframes gradientShift {
  0%, 100% {
    filter: hue-rotate(0deg);
  }
  50% {
    filter: hue-rotate(10deg);
  }
}

.gradient-text {
  animation: gradientShift 6s ease-in-out infinite;
}
```
- Subtle color shift animation
- 6-second loop
- Creates dynamic visual interest

#### CTA Buttons
**Hover State:**
```tsx
whileHover={{ 
  scale: 1.05, 
  y: -3,
  boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)'
}}
```
- Scale up 5%
- Lift effect (translateY)
- Enhanced shadow

**Active State:**
```tsx
whileTap={{ scale: 0.95 }}
```
- Press effect when clicked
- Returns to normal on release

#### Animated Background Blobs
```tsx
animate={{
  x: [0, 100, 0],    // Oscillate horizontally
  y: [0, 50, 0],     // Oscillate vertically
}}
transition={{
  duration: 8,
  repeat: Infinity,
  ease: 'easeInOut',
}}
```
- Smooth, continuous motion
- Blob 1: 8-second cycle
- Blob 2: 10-second cycle (offset)
- Opacity reduced (0.08) for subtle effect

---

### 3. About Section

#### Section Title Reveal
```tsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
```
- Reveals when scrolled into view
- Only animates once (performance optimization)

#### Content Stagger
```tsx
variants={containerVariants}
```
Each text paragraph and stat card animates in sequence:
```tsx
staggerChildren: 0.2  // 200ms delay between each
```

#### Stat Cards Hover
```tsx
whileHover={{ scale: 1.05, y: -6 }}
whileTap={{ scale: 0.95 }}
```
- Lift effect with scale
- Shimmer overlay on hover (CSS animation)

---

### 4. Projects Section

#### Project Grid
```tsx
whileInView={{ opacity: 1, y: 0 }}
transition={{ staggerChildren: 0.2 }}
```
- Each card animates in as grid enters view
- Staggered timing for cascade effect

#### Project Card Hover
**Lift & Shadow:**
```tsx
whileHover={{ y: -10, boxShadow: 'var(--shadow-lg)' }}
```

**Top Border Animation:**
```css
.project-card::before {
  content: '';
  height: 3px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 300ms;
}

.project-card:hover::before {
  transform: scaleX(1);
}
```
- Animated top border grows on hover
- Gradient colors flow across

#### Tag Hover
```tsx
whileHover={{ scale: 1.05 }}
```
- Subtle scale increase
- Shadow appears on hover

#### Icon Buttons
```tsx
whileHover={{ scale: 1.15, y: -3 }}
whileTap={{ scale: 0.9 }}
```
- Link icons scale and lift on hover
- Press effect on click

---

### 5. Skills Section

#### Skill Category Cards
**Hover Effect:**
```tsx
whileHover={{ scale: 1.05, y: -4 }}
```

**Background Overlay:**
```css
.skill-category::before {
  background: linear-gradient(135deg, 
    rgba(99, 102, 241, 0.05), 
    rgba(139, 92, 246, 0.05));
  opacity: 0;
  transition: opacity 300ms;
}

.skill-category:hover::before {
  opacity: 1;
}
```
- Subtle gradient overlay appears
- Smooth fade-in

#### Skill Items
**Hover State:**
```tsx
whileHover={transform: 'translateX(4px)' }}
```

**Color Change:**
```css
.skill-item::before {
  background: var(--primary-color);
  left: -100%;
  transition: left 200ms;
}

.skill-item:hover::before {
  left: 0;
}
```
- Colored background slides in from left
- Text color inverts

#### Progress Bars
**Initial Load:**
```tsx
initial={{ scaleX: 0 }}
whileInView={{ scaleX: 1 }}
transition={{ duration: 1, delay: 0.2 }}
viewport={{ once: true }}
```
- Scales from left (transform-origin: left)
- Staggers by skill type

**Shimmer Animation:**
```css
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.skill-bar::after {
  animation: shimmer 2s infinite;
}
```
- Light gradient slides across bar
- Creates visual movement

---

### 6. Contact Section

#### Contact Items
**Hover Shift:**
```tsx
whileHover={{ x: 10 }}
```
- Slides right on hover
- Smooth translation

**Background Change:**
```css
.contact-item:hover {
  background: var(--bg-secondary);
}
```
- Subtle background color on hover

#### Form Focus Animation
```css
.form-group input:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
  transition: 200ms;
}
```
- Colored border on focus
- Subtle glow effect
- Fast response (200ms)

#### Form Messages
```tsx
initial={{ opacity: 0, y: -10 }}
animate={{ opacity: 1, y: 0 }}
animation: slideIn 0.3s ease
```
- Slides down from top
- Success/error messages appear smoothly

#### Submit Button
**Loading State:**
```tsx
disabled={isSubmitting}
```
- Button text changes to "Sending..."
- Visual feedback during submission

---

### 7. Footer Section

#### Footer Links
**Hover Effect:**
```tsx
whileHover={{ x: 5 }}
```
- Subtle right movement
- Draws attention

#### Social Links
```tsx
whileHover={{ scale: 1.2, y: -5 }}
whileTap={{ scale: 0.9 }}
```
- Scale up and lift on hover
- Press effect on click
- Icon rotates slightly

---

## Framer Motion Variants Pattern

Most components use this pattern for consistent animations:

```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,  // Delay between children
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
```

**Usage:**
```tsx
<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {/* Content */}
    </motion.div>
  ))}
</motion.div>
```

---

## Animation Performance Tips

### GPU-Accelerated Properties
✅ Use for animations (smooth 60 FPS):
```css
transform: translateX(10px);
transform: scale(1.05);
transform: rotate(20deg);
opacity: 0.5;
```

❌ Avoid animating (causes repaints):
```css
width, height, left, right, top, bottom
color, background, border
font-size, padding, margin
```

### Optimization Techniques

1. **will-change CSS**
```css
.animated-element {
  will-change: transform, opacity;
}
```

2. **Staggering for Performance**
```tsx
staggerChildren: 0.1  /* Spreads animation load */
```

3. **Conditional Animations**
```tsx
whileInView  /* Only animate on scroll */
viewport={{ once: true }}  /* Animate only once */
```

---

## Customizing Animations

### Change Animation Speed
```tsx
// Faster
transition={{ duration: 0.4 }}

// Slower
transition={{ duration: 1.2 }}
```

### Change Easing
```tsx
// Linear
transition={{ ease: "linear" }}

// Ease in/out
transition={{ ease: "easeInOut" }}

// Custom cubic bezier
transition={{ ease: [0.17, 0.67, 0.83, 0.67] }}
```

### Add Delay
```tsx
transition={{ 
  duration: 0.8,
  delay: 0.2  // 200ms delay before animation starts
}}
```

### Animation Variants
```tsx
// Subtle (default)
y: 20

// More pronounced
y: 50

// Minimal
y: 5
```

---

## Testing Animations

### Performance Check
1. Open DevTools (F12)
2. Go to Performance tab
3. Record animation
4. Check for consistent 60 FPS
5. Look for layout thrashing

### Accessibility Consideration
```tsx
// Respect prefers-reduced-motion
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

### Mobile Testing
- Test on actual mobile devices
- Check for jank or stuttering
- Verify touch interactions feel responsive
- Test on low-end devices if possible

---

## Animation Best Practices

### ✅ Do's
- Use animations to guide user attention
- Animate entrance/exit of content
- Provide feedback on interactions
- Keep animations under 400ms for UI
- Use consistent timing patterns
- Test on mobile devices

### ❌ Don'ts
- Animate for decoration only
- Create distracting animations
- Use animations longer than necessary
- Animate layout-affecting properties
- Add animations to every element
- Ignore prefers-reduced-motion

---

## Animation Troubleshooting

### Animation Not Playing
- Check `initial` and `animate` props
- Verify `transition` is defined
- Check component is actually rendering
- Check z-index isn't blocking interaction

### Animation Stuttering
- Avoid animating layout properties
- Check GPU acceleration (use `transform`)
- Reduce complexity of simultaneous animations
- Close other CPU-heavy applications

### Animation Jank on Mobile
- Use `will-change` sparingly
- Reduce animation complexity
- Test on actual devices
- Consider disabling animations for low-end devices

---

## Animation Library Reference

### Framer Motion Docs
https://www.framer.com/motion/

### Key Concepts
- **Variants**: Reusable animation definitions
- **whileHover/whileTap**: Interactive animations
- **whileInView**: Scroll-triggered animations
- **transition**: Animation timing and easing

---

**Your portfolio now has smooth, professional animations that enhance usability!**

For questions about specific animations, check the component files in `src/sections/` and `src/components/`.
