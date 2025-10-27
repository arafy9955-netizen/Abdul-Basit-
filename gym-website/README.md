# FitZone - Modern Gym Website

A beautiful, responsive gym website built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, clean design with smooth animations
- 📱 Fully responsive across all devices
- ⚡ Built with Next.js 15 for optimal performance
- 🎯 TypeScript for type safety
- 💅 Styled with Tailwind CSS
- 🏋️ Sections include:
  - Hero with call-to-action
  - Features showcase
  - Class offerings
  - Trainer profiles
  - Pricing plans
  - Contact form
  - Footer with links

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** Google Fonts (Inter, Bebas Neue)

## Project Structure

```
gym-website/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Classes.tsx
│   ├── Trainers.tsx
│   ├── Pricing.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── public/
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Customization

- **Colors:** Edit `tailwind.config.ts` to change the color scheme
- **Content:** Update component files in the `components/` directory
- **Fonts:** Modify font imports in `app/globals.css`

## License

MIT
