# Elite Cricket Academy & Nutrition Website

A comprehensive, modern website for Elite Cricket Academy featuring professional cricket training programs and personalized sports nutrition guidance.

## 🏏 Features

- **Landing Page**: Hero section with call-to-action
- **Training Programs**: Multiple cricket training programs for all skill levels
- **Sports Nutrition**: Personalized nutrition plans and guidance
- **About Page**: Academy information, team, and achievements
- **Student Testimonials**: Real feedback from students
- **Enrollment System**: Easy student registration form
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Built with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (React framework)
- **Styling**: Tailwind CSS
- **Language**: TypeScript / JavaScript
- **Package Manager**: npm
- **Build Tool**: Next.js built-in

## 📁 Project Structure

```
cricket-academy-website/
├── src/
│   ├── app/              # Next.js app router
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   ├── about/        # About page
│   │   ├── programs/     # Programs page
│   │   ├── nutrition/    # Nutrition page
│   │   └── contact/      # Enrollment page
│   ├── components/       # Reusable React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Programs.tsx
│   │   ├── Nutrition.tsx
│   │   ├── Testimonials.tsx
│   │   └── CTASection.tsx
│   └── styles/          # Global styles
│       └── globals.css
├── public/              # Static assets
├── package.json         # Project dependencies
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.js   # Tailwind CSS config
├── next.config.js       # Next.js configuration
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to project directory**
   ```bash
   cd Cricket_project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Visit `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📄 Pages

### Home (`/`)
- Hero banner with academy introduction
- Quick overview of programs
- Nutrition section preview
- Student testimonials
- Call-to-action sections

### About (`/about`)
- Academy mission and vision
- Team member profiles
- Key statistics and achievements
- Why choose the academy

### Programs (`/programs`)
- Beginner Cricket Fundamentals
- Intermediate Skill Development
- Advanced Professional Academy
- Youth Development Program
- Detailed program features and pricing

### Nutrition (`/nutrition`)
- Nutrition plans (Basic, Performance, Professional)
- Essential nutrition tips
- Expert nutritionist profiles
- Personalized meal planning

### Contact & Enrollment (`/contact`)
- Enrollment form
- Contact information
- Why enroll benefits
- Special offers

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize colors:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#1e40af',    // Blue
      secondary: '#dc2626',  // Red
      accent: '#f59e0b',     // Orange
    },
  },
},
```

### Content

All text content can be modified by editing the respective page files in `src/app/` and component files in `src/components/`.

### Styling

- Global styles: `src/styles/globals.css`
- Tailwind CSS: Configured in `tailwind.config.js`
- Component-level styles: Inline Tailwind classes in components

## 📝 Forms

The contact form includes:
- Name, email, phone validation
- Age and cricket experience selection
- Program preference selection
- Message field
- Form submission handling

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel automatically deploys on push

### Deploy to Other Platforms

- **Netlify**: Build command: `npm run build`, Publish: `.next`
- **AWS Amplify**: Similar build configuration
- **Self-hosted**: Run `npm run build && npm start`

## 📧 Contact Information

- **Email**: info@elitecricketacademy.com
- **Phone**: +1 (555) 123-4567
- **Location**: 123 Cricket Lane, Sports City

## 📄 License

All rights reserved © 2024 Elite Cricket Academy

## 🤝 Support

For support or inquiries, contact us:
- Email: info@elitecricketacademy.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ for cricket enthusiasts and athletes.
