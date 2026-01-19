# 🚀 Deployment Guide

Your portfolio is ready to share with the world! Here's how to deploy it.

## Pre-Deployment Checklist

Before deploying, make sure you've:

- [ ] Updated all personal information (name, email, links)
- [ ] Added your projects
- [ ] Updated your skills
- [ ] Added/verified social media links
- [ ] Set up contact form (if using EmailJS/backend)
- [ ] Tested on mobile devices
- [ ] Built locally: `npm run build`

---

## Quick Deploy (Recommended)

### **Vercel** (Easiest for Next.js/Vite)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow prompts** and your site is live!

**Automatic deploys:**
- Connect your GitHub repository
- Every push to main branch deploys automatically

---

### **Netlify**

1. **Option A - CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy
   ```

2. **Option B - Web UI:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop `dist/` folder
   - Site is live instantly!

3. **Automatic deploys:**
   - Connect GitHub repository
   - Builds automatically on push

---

### **GitHub Pages**

1. **Update `vite.config.ts`:**
   ```ts
   export default defineConfig({
     base: '/your-repo-name/',
   })
   ```

2. **Build:**
   ```bash
   npm run build
   ```

3. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Deploy portfolio"
   git push
   ```

4. **Enable GitHub Pages:**
   - Go to Settings → Pages
   - Select `dist/` folder as source
   - Site is live at `https://yourusername.github.io/your-repo`

---

### **Other Platforms**

#### AWS S3 + CloudFront
```bash
npm run build
# Upload dist/ folder to S3
# Set up CloudFront distribution
```

#### Firebase Hosting
```bash
npm install -g firebase-tools
firebase init
firebase deploy
```

#### Heroku (Static Site)
```bash
npm run build
# Deploy dist/ folder as static site
```

---

## Domain Setup

### Connect Your Domain

**Vercel:**
- Settings → Domains
- Add your domain
- Update DNS records (Vercel provides instructions)

**Netlify:**
- Site Settings → Domain Management
- Add custom domain
- Update DNS at domain registrar

**GitHub Pages:**
- Settings → Pages
- Add custom domain
- Update CNAME in GitHub

### Domain Registrars
- GoDaddy
- Namecheap
- Google Domains
- Cloudflare

---

## Environment Variables for Deployment

If using EmailJS or other services, set environment variables:

### Vercel
- Settings → Environment Variables
- Add your variables

### Netlify
- Site Settings → Build & Deploy → Environment
- Add your variables

### GitHub Pages
- Use `.env.local` (not committed to repo)

Example `.env.local`:
```
VITE_EMAILJS_SERVICE_ID=your_id
VITE_EMAILJS_TEMPLATE_ID=your_id
VITE_EMAILJS_PUBLIC_KEY=your_key
```

---

## Build Output

The production build creates a `dist/` folder with:
- Optimized HTML
- Minified CSS (~2.7KB gzipped)
- Minified JavaScript (~102KB gzipped)
- Total: ~325KB

---

## Performance Optimization

### Before Deploying

1. **Optimize images:**
   - Use WebP format
   - Compress with TinyPNG or similar
   - Target max 100KB per image

2. **Check build size:**
   ```bash
   npm run build
   ```
   Look at output sizes

3. **Test performance:**
   - Use Google Lighthouse
   - Aim for 90+ score

---

## SSL/HTTPS

All major platforms provide free SSL:
- ✅ Vercel: Automatic
- ✅ Netlify: Automatic
- ✅ GitHub Pages: Automatic
- ✅ Firebase: Automatic

---

## Monitoring & Analytics

### Add Google Analytics
1. Get tracking ID from [Google Analytics](https://analytics.google.com)
2. Add to `index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'YOUR_ID');
   </script>
   ```

### Monitor Uptime
- UptimeRobot (free)
- Statuspage.io
- Monitor.io

---

## Continuous Deployment (CI/CD)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - name: Deploy to Vercel
        run: vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

---

## Post-Deployment Checklist

- [ ] Site loads at your domain
- [ ] All links work
- [ ] Dark mode toggle works
- [ ] Contact form works (test submission)
- [ ] Mobile responsive
- [ ] Images load correctly
- [ ] Animations smooth
- [ ] SEO meta tags present
- [ ] Social sharing works
- [ ] Forms validate correctly

---

## Troubleshooting Deployment

### Build fails on deployment
```bash
npm run build  # Test locally first
npm run lint   # Check for errors
```

### Images not loading
- Check image paths in code
- Ensure images are in `src/assets/`
- Use relative paths

### Styles not applying
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)
- Check CSS file imports

### Form not working
- Verify EmailJS keys are set
- Check environment variables
- Test with console.log

### Domain not pointing correctly
- DNS propagation can take 24-48 hours
- Check DNS records are correct
- Use dig/nslookup to verify

---

## Recommended Setup

### Optimal Architecture
```
1. Code → GitHub Repository
2. GitHub → Push trigger
3. Vercel → Automatic build & deploy
4. Custom Domain → DNS pointing to Vercel
5. EmailJS → Handle form submissions
6. Google Analytics → Track visitors
```

### Total Cost (Monthly)
- Domain: $0-15
- Hosting (Vercel): **Free**
- EmailJS: **Free** (100/month)
- Analytics: **Free**
- **Total: $0-15/month**

---

## Support Resources

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages: https://pages.github.com
- Vite Deployment: https://vitejs.dev/guide/static-deploy

---

## Quick Reference

| Platform | Setup Time | Cost | Recommendation |
|----------|-----------|------|----------------|
| Vercel | 2 min | Free | ⭐ Best |
| Netlify | 2 min | Free | ⭐ Good |
| GitHub Pages | 5 min | Free | Good |
| Firebase | 5 min | Free | Good |

---

**Your portfolio is ready to go live! Choose your platform and deploy! 🚀**
