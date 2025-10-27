# 🚀 Deployment Guide

Complete guide to deploying your POWERFIT gym website to production.

## Deployment Options

### 1. Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: POWERFIT gym website"
   git branch -M main
   git remote add origin https://github.com/yourusername/gym-website.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project:
     - Framework Preset: Next.js
     - Root Directory: ./
     - Build Command: `npm run build`
     - Output Directory: .next
   - Click "Deploy"

3. **Environment Variables** (Optional)
   - Go to Project Settings → Environment Variables
   - Add any required variables from `.env.example`

4. **Custom Domain** (Optional)
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

**Deployment Time**: ~2 minutes  
**Cost**: Free for personal projects

---

### 2. Netlify

Alternative deployment platform with similar features.

#### Steps:

1. **Build Configuration**
   Create `netlify.toml`:
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

2. **Deploy**
   - Visit [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select repository
   - Deploy

---

### 3. Docker

For self-hosting or cloud platforms.

#### Create Dockerfile:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### Update next.config.ts:

```typescript
const nextConfig = {
  output: 'standalone',
};

export default nextConfig;
```

#### Build and Run:

```bash
docker build -t gym-website .
docker run -p 3000:3000 gym-website
```

---

### 4. AWS (EC2 + PM2)

For traditional server deployment.

#### Steps:

1. **Setup EC2 Instance**
   - Launch Ubuntu 22.04 instance
   - Configure security group (allow port 80, 443)

2. **Install Dependencies**
   ```bash
   # SSH into instance
   ssh -i your-key.pem ubuntu@your-ip

   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PM2
   sudo npm install -g pm2
   ```

3. **Deploy Application**
   ```bash
   # Clone repository
   git clone https://github.com/yourusername/gym-website.git
   cd gym-website

   # Install and build
   npm install
   npm run build

   # Start with PM2
   pm2 start npm --name "gym-website" -- start
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx (Optional)**
   ```bash
   sudo apt install nginx
   ```

   Create `/etc/nginx/sites-available/gym-website`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   ```bash
   sudo ln -s /etc/nginx/sites-available/gym-website /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

5. **SSL Certificate**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## Pre-Deployment Checklist

- [ ] Run `npm run build` locally to verify build succeeds
- [ ] Run `npx tsc --noEmit` to check for TypeScript errors
- [ ] Test all API endpoints
- [ ] Test responsive design on multiple devices
- [ ] Update metadata in `app/layout.tsx`
- [ ] Add custom favicon to `public/` folder
- [ ] Configure environment variables
- [ ] Set up error tracking (Sentry, LogRocket)
- [ ] Configure analytics (Google Analytics, Plausible)
- [ ] Test contact form submissions
- [ ] Verify all animations work smoothly

---

## Post-Deployment

### Monitoring

1. **Vercel Analytics**
   - Automatically enabled on Vercel
   - View in project dashboard

2. **Custom Analytics**
   ```typescript
   // Add to app/layout.tsx
   import Script from 'next/script'

   // In component:
   <Script
     src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
     strategy="afterInteractive"
   />
   ```

### Performance Optimization

1. **Image Optimization**
   - Use Next.js Image component
   - Add actual trainer images to `/public/trainers/`

2. **Caching**
   - Configure CDN caching headers
   - Use ISR for dynamic content

3. **SEO**
   - Add sitemap.xml
   - Configure robots.txt
   - Add Open Graph images

### Maintenance

1. **Updates**
   ```bash
   npm update
   npm audit fix
   ```

2. **Monitoring**
   - Set up uptime monitoring (UptimeRobot, Pingdom)
   - Configure error alerts

3. **Backups**
   - Regular database backups (if using)
   - Version control for code

---

## Troubleshooting

### Build Fails on Vercel
- Check build logs in Vercel dashboard
- Verify all dependencies are in `package.json`
- Ensure Node.js version compatibility

### API Routes Not Working
- Check API route file naming (`route.ts`)
- Verify HTTP methods (GET, POST)
- Check CORS settings if calling from external domain

### Slow Performance
- Enable Next.js Image optimization
- Use CDN for static assets
- Implement caching strategies
- Optimize bundle size

---

## Support

For deployment issues:
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Support](https://vercel.com/support)
- [GitHub Issues](https://github.com/yourusername/gym-website/issues)

---

**Ready to deploy?** Start with Vercel for the easiest experience! 🚀
