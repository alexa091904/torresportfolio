# 🎨 Modern Portfolio Website

A responsive, animated portfolio website built with React, TypeScript, Vite, and Framer Motion. Features smooth animations, dark mode support, and a clean, modern design.

## ✨ Features

- **Responsive Design**: Mobile-first approach ensuring great experience on all devices
- **Smooth Animations**: Powered by Framer Motion with scroll-triggered effects
- **Dark Mode**: Toggle between light and dark themes
- **Floating Navigation Bar**: Smart navigation that becomes sticky on scroll
- **Project Showcase**: Display your best work with descriptions and links
- **Skills Section**: Showcase your technical skills with progress bars
- **Contact Form**: Easy-to-use contact form with form validation
- **Social Links**: Links to your social media profiles
- **Performance Optimized**: Built with Vite for fast development and production builds

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd torres
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navigation.tsx      # Navigation bar with mobile menu
│   ├── Footer.tsx          # Footer with social links
│   ├── Navigation.css
│   └── Footer.css
├── sections/
│   ├── Hero.tsx            # Hero/intro section with animations
│   ├── About.tsx           # About me section with stats
│   ├── Projects.tsx        # Project showcase
│   ├── Skills.tsx          # Skills and expertise section
│   ├── Contact.tsx         # Contact form
│   └── [*.css]             # Section styles
├── styles/
│   └── index.css           # Global styles and CSS variables
├── App.tsx                 # Main App component
├── main.tsx               # Entry point
└── assets/                # Images and other assets

index.html                 # HTML template
vite.config.ts            # Vite configuration
tsconfig.json             # TypeScript configuration
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section**: Edit `src/sections/Hero.tsx`
   - Change name, profession, and tagline
   - Update social links in Footer

2. **Projects**: Modify `src/sections/Projects.tsx`
   - Update project array with your projects
   - Add links to your live demos and GitHub repos

3. **Skills**: Edit `src/sections/Skills.tsx`
   - Add/remove skill categories
   - Update skill list

4. **About**: Update `src/sections/About.tsx`
   - Modify bio and background
   - Change stats to match your achievements

### Styling

- **Colors**: Edit CSS variables in `src/styles/index.css`
- **Fonts**: Update font imports in `src/styles/index.css`
- **Sections**: Modify component-specific CSS files

### Dark Mode

Dark mode is enabled by default. Users can toggle it using the theme button in the navigation bar. Styles automatically switch based on the `html.dark` class.

## 🔌 Integration

### Contact Form

The contact form is currently set up with a 2-second simulated submission. To integrate with a real service:

1. **EmailJS** (Recommended):
   ```bash
   npm install @emailjs/browser
   ```
   Update `src/sections/Contact.tsx` to use EmailJS

2. **Backend API**: Send form data to your own backend endpoint

3. **Formspree** or similar services: Update the form action

## 📦 Dependencies

- **react**: UI library
- **react-dom**: React DOM rendering
- **framer-motion**: Animation library
- **react-intersection-observer**: Intersection observer hook
- **typescript**: Type safety
- **vite**: Build tool

## 🎯 Performance Tips

- Images are served as lazy-loaded
- CSS is minified in production
- JavaScript is optimized with tree-shaking
- Smooth scrolling is enabled by default

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Feel free to fork this project and customize it for your needs.

## 📄 License

This project is open source and available under the ISC License.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vite Guide](https://vitejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Ready to personalize?** Start by editing the content in `src/sections/` and update the styling in `src/styles/index.css`!
