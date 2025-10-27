# 🏋️ POWERFIT - Animated Gym Website

A professional, full-stack animated gym website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

### Frontend
- **Animated Hero Section** - Eye-catching hero with parallax effects and smooth transitions
- **Animated Trainer Cards** - 3D flip cards showcasing professional trainers with hover effects
- **Services Section** - Interactive service cards with icon animations
- **Pricing Plans** - Beautiful pricing cards with gradient effects
- **Contact Form** - Fully functional contact form with validation
- **Smooth Animations** - Scroll-triggered animations using Framer Motion
- **Responsive Design** - Mobile-first design that works on all devices
- **Modern UI** - Dark theme with vibrant red-orange gradient accents

### Backend
- **RESTful API Routes** - Built with Next.js API routes
- **Trainers API** - GET endpoint to fetch trainer data
- **Contact API** - POST endpoint for contact form submissions
- **Membership API** - POST endpoint for membership inquiries
- **Form Validation** - Server-side validation for all forms
- **TypeScript** - Full type safety across frontend and backend

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd gym-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
gym-website/
├── app/
│   ├── api/
│   │   ├── contact/route.ts      # Contact form API
│   │   ├── membership/route.ts   # Membership inquiry API
│   │   └── trainers/route.ts     # Trainers data API
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── Navigation.tsx            # Animated navigation bar
│   ├── Hero.tsx                  # Hero section with animations
│   ├── Trainers.tsx              # Animated trainer cards
│   ├── Services.tsx              # Services section
│   ├── Pricing.tsx               # Pricing plans
│   ├── Contact.tsx               # Contact form
│   └── Footer.tsx                # Footer component
├── types/
│   └── index.ts                  # TypeScript type definitions
└── package.json
```

## 🎨 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Fonts**: Inter & Montserrat (Google Fonts)

## 🔌 API Endpoints

### GET /api/trainers
Fetches all trainer profiles with their specialties, experience, and certifications.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Marcus Steel",
    "specialty": "Strength & Conditioning",
    "experience": "12 years experience",
    "bio": "Former Olympic weightlifter...",
    "certifications": ["NSCA Certified Strength Coach", ...]
  }
]
```

### POST /api/contact
Handles contact form submissions.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "message": "I'm interested in personal training..."
}
```

### POST /api/membership
Handles membership plan inquiries.

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1 (555) 987-6543",
  "plan": "Pro"
}
```

## 🎯 Key Features Explained

### Animated Trainer Cards
- 3D flip animation on hover
- Front side shows trainer photo, name, and specialty
- Back side reveals bio and certifications
- Smooth transitions using Framer Motion

### Scroll Animations
- Elements fade in and slide up as you scroll
- Staggered animations for card grids
- Smooth scroll behavior for navigation links

### Responsive Navigation
- Fixed navigation bar with scroll effect
- Mobile hamburger menu with smooth transitions
- Gradient logo and CTA button

### Form Validation
- Client-side validation for immediate feedback
- Server-side validation for security
- Success/error states with animations

## 🛠️ Build & Deploy

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel
```bash
vercel deploy
```

## 🎨 Customization

### Colors
The primary gradient uses red-orange colors. To customize, update the gradient classes:
- `from-red-500 to-orange-500` - Primary gradient
- Modify in components or add to Tailwind config

### Fonts
Currently using Inter and Montserrat. To change fonts:
1. Update imports in `app/layout.tsx`
2. Modify font variables in `app/globals.css`

### Trainers Data
Edit trainer profiles in `app/api/trainers/route.ts`

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔒 Security Features

- Server-side form validation
- Email format validation
- Input sanitization
- CORS protection (Next.js default)

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please use the contact form on the website.

---

Built with ❤️ using Next.js and Framer Motion
