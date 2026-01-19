# GitHub Copilot Instructions for Portfolio Project

You are helping develop a modern portfolio website built with React, TypeScript, Vite, and Framer Motion.

## Project Overview
- Modern, responsive portfolio site
- Animated sections with Framer Motion
- Dark mode support
- Contact form with validation
- Project showcase and skills display
- Mobile-first responsive design

## Tech Stack
- React 18
- TypeScript
- Vite 4.5 (compatible with Node 18+)
- Framer Motion for animations
- CSS3 with CSS variables

## File Structure
```
src/
├── components/    # Navigation, Footer
├── sections/      # Hero, About, Projects, Skills, Contact
├── styles/        # Global styles
├── App.tsx        # Main component
└── main.tsx       # Entry point
```

## Key Guidelines

### Component Development
- Use TypeScript for type safety
- Create interfaces for props
- Use Framer Motion for animations
- Keep components focused and reusable
- Co-locate styles with components (CSS files)

### Styling
- Use CSS variables defined in `src/styles/index.css`
- Use `--primary-color`, `--secondary-color` for branding
- Implement mobile responsiveness with media queries
- Support dark mode using `html.dark` class

### Animations
- Use Framer Motion with `motion.*` components
- Trigger animations with `whileInView` for scroll effects
- Add `viewport={{ once: true }}` for performance
- Keep animations smooth with `transition` props

### Form Handling
- Contact form is in `src/sections/Contact.tsx`
- Currently has placeholder form submission
- Ready for EmailJS or backend API integration
- Includes success/error message states

## Customization Points

Users typically want to update:
1. **Personal Info**: Name, title, contact details (Hero, Footer)
2. **Projects**: Project list with descriptions and links
3. **Skills**: Skill categories and proficiency levels
4. **Colors**: CSS variables for branding
5. **Contact**: Email service integration

## Common Tasks

### Add a New Project
Edit `src/sections/Projects.tsx`, update the `projects` array with new Project objects.

### Change Colors
Update CSS variables in `src/styles/index.css` (lines 1-10).

### Add Skills
Edit `src/sections/Skills.tsx`, add to `skillCategories` array.

### Update Contact Info
Edit `src/sections/Contact.tsx`, update contact details section.

### Integrate Email
Update `handleSubmit` in Contact.tsx with EmailJS or backend API.

## Responsive Breakpoints
- 968px: Tablet layouts
- 768px: Main mobile breakpoint
- 480px: Small mobile devices

## Performance Considerations
- Vite handles code splitting automatically
- Images should be optimized before adding
- Framer Motion uses GPU acceleration for smooth animations
- Production build is ~325KB gzipped

## Testing
- Run `npm run dev` for development
- Run `npm run build` to check TypeScript compilation
- Test dark mode by clicking theme toggle
- Test responsive design at 768px and 480px widths

## Documentation Files
- `README.md`: Project overview and setup
- `SETUP.md`: Detailed customization guide
- `COMPONENTS.md`: Component documentation
