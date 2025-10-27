# 🚀 Quick Start Guide

Get your POWERFIT gym website up and running in minutes!

## Step 1: Install Dependencies

```bash
cd gym-website
npm install
```

## Step 2: Run Development Server

```bash
npm run dev
```

The website will be available at [http://localhost:3000](http://localhost:3000)

## Step 3: Explore the Features

### Navigation
- Click on navigation links to smoothly scroll to sections
- Try the mobile menu (resize your browser)

### Animated Sections
- **Hero**: Eye-catching animated hero with stats
- **Trainers**: Hover over trainer cards to see flip animation
- **Services**: Interactive service cards with icon animations
- **Pricing**: Choose from 3 membership plans
- **Contact**: Fill out the contact form (fully functional)

### Test the APIs

#### Get Trainers
```bash
curl http://localhost:3000/api/trainers
```

#### Submit Contact Form
```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "message": "I want to join!"
  }'
```

#### Membership Inquiry
```bash
curl -X POST http://localhost:3000/api/membership \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+1234567890",
    "plan": "Pro"
  }'
```

## Step 4: Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization Tips

### Change Colors
Look for gradient classes in components:
- `from-red-500 to-orange-500` - Change to your brand colors

### Update Trainers
Edit `app/api/trainers/route.ts` to add/modify trainer profiles

### Modify Content
- Hero text: `components/Hero.tsx`
- Services: `components/Services.tsx`
- Pricing: `components/Pricing.tsx`

### Add Your Logo
Replace "POWERFIT" text in `components/Navigation.tsx` with your logo image

## 📱 Testing Responsive Design

1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes:
   - Mobile: 375px
   - Tablet: 768px
   - Desktop: 1440px

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 🚀 Deploy to Vercel

1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with one click!

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

Need help? Check the main README.md for detailed documentation!
