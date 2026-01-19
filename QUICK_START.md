# 🚀 Quick Start Guide

## What You Have

Your modern portfolio website is **ready to go**! It includes:

✅ Responsive design for all devices  
✅ Smooth animations on scroll  
✅ Dark mode toggle  
✅ Mobile-friendly navigation  
✅ Project showcase section  
✅ Skills with progress bars  
✅ Contact form  
✅ Footer with social links  

---

## The Fastest Way to Personalize (5 minutes)

### 1. **Change Your Name** 
📁 `src/sections/Hero.tsx` line 19
```tsx
Hi, I'm <span className="gradient-text">YOUR NAME</span>
```

### 2. **Change Your Title**
📁 `src/sections/Hero.tsx` line 23
```tsx
YOUR TITLE | YOUR EXPERTISE
```

### 3. **Add Your Projects**
📁 `src/sections/Projects.tsx` lines 11-30

Add your projects to the array:
```tsx
{
  id: 1,
  title: 'My Awesome Project',
  description: 'What this project does...',
  tags: ['React', 'Node.js'],
  link: 'https://demo-link.com',
  github: 'https://github.com/you/project'
}
```

### 4. **Update Your Email**
📁 `src/sections/Contact.tsx` line 94
```tsx
<a href="mailto:your.email@example.com">your.email@example.com</a>
```

### 5. **Add Social Links**
📁 `src/components/Footer.tsx` lines 32-38
```tsx
{ name: 'GitHub', icon: '🐙', url: 'https://github.com/yourname' }
```

---

## Running Locally

```bash
npm run dev
```

Open: `http://localhost:3000`

---

## Project Contents At a Glance

### Pages/Sections
- **Hero**: Welcome section with CTA buttons
- **About**: Bio, background, and quick stats
- **Projects**: Your project showcase
- **Skills**: Technical skills with proficiency bars
- **Contact**: Contact form and info
- **Navigation**: Sticky nav with dark mode toggle
- **Footer**: Links and copyright

### Key Files to Edit
| What | Where |
|------|-------|
| Your name | `src/sections/Hero.tsx` |
| Your title | `src/sections/Hero.tsx` |
| Your bio | `src/sections/About.tsx` |
| Your projects | `src/sections/Projects.tsx` |
| Your skills | `src/sections/Skills.tsx` |
| Your email | `src/sections/Contact.tsx` |
| Social links | `src/components/Footer.tsx` |
| Colors | `src/styles/index.css` |

---

## Customization Levels

### 🟢 Easy (5-10 min)
- Update text content (name, bio, projects)
- Change social links
- Add contact info
- Enable dark mode (already done!)

### 🟡 Medium (15-30 min)
- Change color scheme
- Add new projects
- Update skills and proficiency
- Modify section content

### 🔴 Advanced (1+ hour)
- Integrate email service (EmailJS, etc.)
- Add new sections
- Modify animations
- Deploy to production

---

## Next Steps

1. **Personalize Now**
   - Run `npm run dev`
   - Edit the files listed above with your info
   - Watch changes in browser (hot reload!)

2. **Integrate Email** (Optional)
   - Sign up at [EmailJS](https://www.emailjs.com)
   - Get API keys
   - Update `src/sections/Contact.tsx`
   - See SETUP.md for full instructions

3. **Customize Look** (Optional)
   - Edit `src/styles/index.css` to change colors
   - Modify animations in individual components
   - Update fonts and spacing

4. **Deploy** (When ready)
   ```bash
   npm run build      # Create production build
   ```
   Then deploy `dist/` folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static host

---

## Full Documentation

- **README.md** - Project overview
- **SETUP.md** - Detailed customization guide
- **COMPONENTS.md** - Component documentation
- **.github/copilot-instructions.md** - AI assistant guide

---

## Troubleshooting

**Dev server won't start?**
```bash
rm -r node_modules
npm install
npm run dev
```

**Styles not updating?**
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

**Build errors?**
```bash
npm run lint    # Check for TypeScript errors
```

---

## File Structure

```
📦 Your Portfolio
├── 📄 README.md
├── 📄 SETUP.md                # ← Read this for customization
├── 📄 COMPONENTS.md
├── 📁 src/
│   ├── 📁 sections/           # ← Edit these files
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── 📁 components/
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── 📁 styles/
│   │   └── index.css          # ← Edit for colors
│   └── App.tsx
├── 📁 dist/                    # Production build
└── 📁 node_modules/            # Dependencies
```

---

## What Makes This Special

🎨 **Modern Design**
- Clean, minimalist aesthetic
- Professional gradient effects
- Smooth animations

📱 **Responsive**
- Works on desktop, tablet, mobile
- Touch-friendly mobile menu
- Optimized layouts

⚡ **Fast**
- Built with Vite (super fast builds)
- Optimized animations
- ~325KB production build

🎬 **Animated**
- Framer Motion animations
- Scroll-triggered effects
- Hover interactions

🌙 **Dark Mode**
- One-click toggle
- Smooth theme switching
- Automatic detection

---

## Common Questions

**Q: How do I add a new section?**
A: Create a new component in `src/sections/`, add styling CSS, then import in `App.tsx`

**Q: Can I change the colors?**
A: Yes! Edit `src/styles/index.css` CSS variables

**Q: How do I deploy?**
A: Run `npm run build` then deploy the `dist/` folder to Vercel, Netlify, or any host

**Q: Can I add animations?**
A: Yes! Framer Motion is already set up. Check COMPONENTS.md for examples

**Q: How do I set up the contact form?**
A: See SETUP.md → "Email Integration" section

---

## You're All Set! 🎉

Your portfolio is ready. Start personalizing by editing the files above.

Questions? Check the documentation files or explore the code!

**Happy coding! 🚀**
