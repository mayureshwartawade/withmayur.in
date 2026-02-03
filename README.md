# 🚀 Mayureshwar Tawade - Portfolio Website

A modern, responsive portfolio website showcasing my skills, projects, and achievements as a Full-Stack Developer specializing in the MERN stack.

![Portfolio Preview](./public/og-image.png)

## 🌟 Live Demo

**Visit:** [withmayur.in](https://withmayur.in)

## 📋 About

This portfolio website is built with cutting-edge web technologies to provide a seamless, elegant user experience. It features a premium glassmorphism design system inspired by modern fintech applications, with smooth animations and responsive layouts that work beautifully across all devices.

### ✨ Key Features

- **Modern Glassmorphism UI** - Premium design with backdrop filters and gradient overlays
- **Fully Responsive** - Mobile-first approach ensuring perfect rendering on all screen sizes
- **Dynamic Theme System** - Multiple color schemes (Midnight, Emerald, Sunset, Aurora)
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **SEO Optimized** - Complete meta tags, Open Graph, and Twitter Card support
- **PWA Ready** - Progressive Web App capabilities with manifest and service workers
- **Performance Optimized** - Lazy loading, code splitting, and optimized assets

## 🛠️ Technologies Used

### Frontend Stack
- **React 18** - Modern UI library with hooks and concurrent features
- **TypeScript** - Type-safe code for better developer experience
- **Vite** - Lightning-fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **shadcn/ui** - Beautiful, accessible component library
- **Framer Motion** - Production-ready animation library
- **React Router** - Client-side routing with smooth navigation
- **React Icons** - Comprehensive icon library

### Development Tools
- **ESLint** - Code linting and quality checks
- **Prettier** - Code formatting for consistency
- **Git** - Version control
- **npm** - Package management

## 📂 Project Structure

```
portfolio-website/
├── public/                      # Static assets
│   ├── favicon.svg             # Vector favicon
│   ├── favicon.ico             # ICO favicon
│   ├── apple-touch-icon.png    # iOS home screen icon
│   ├── manifest.json           # PWA manifest
│   └── og-image.png            # Social media preview image
├── src/
│   ├── components/             # Reusable React components
│   │   ├── ui/                # shadcn/ui components
│   │   ├── sections/          # Page sections (Hero, About, Projects, etc.)
│   │   └── layout/            # Layout components (Navbar, Footer)
│   ├── pages/                 # Route pages
│   ├── lib/                   # Utility functions and helpers
│   ├── hooks/                 # Custom React hooks
│   ├── assets/                # Images, fonts, and other assets
│   ├── styles/                # Global styles and Tailwind config
│   ├── App.tsx                # Root component with routing
│   └── main.tsx               # Application entry point
├── index.html                 # HTML template
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
└── package.json               # Project dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/mayureshwartawade/portfolio-website.git
cd portfolio-website
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to `http://localhost:5173` to see the portfolio in action!

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality
- `npm run type-check` - Run TypeScript compiler check

## 🎨 Design System

### Color Themes

The portfolio features four carefully crafted theme variants:

| Theme | Primary Color | Use Case |
|-------|--------------|----------|
| **Midnight** | Blue (#3b82f6) | Professional, trustworthy |
| **Emerald** | Green (#10b981) | Fresh, growth-oriented |
| **Sunset** | Rose (#f43f5e) | Creative, energetic |
| **Aurora** | Purple (#8b5cf6) | Innovative, premium |

### Typography
- **Headers**: Inter font family
- **Body**: System font stack for optimal performance
- **Code**: Fira Code for monospaced text

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Deployment Options

**Vercel** (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Netlify**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

**GitHub Pages**
```bash
npm run build
# Push dist folder to gh-pages branch
```

## 📱 PWA Features

This portfolio is a Progressive Web App with:
- ✅ Offline support
- ✅ Install to home screen
- ✅ Fast loading with caching strategies
- ✅ Responsive on all devices

## 🔧 Customization

### Update Personal Information

Edit `src/data/portfolio.ts` to update:
- Personal details (name, email, location)
- Social media links
- Skills and technologies
- Projects and achievements
- Work experience

### Modify Theme Colors

Update `tailwind.config.ts` to customize the color palette:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      // Add your custom colors
    }
  }
}
```

## 📈 Performance

- **Lighthouse Score**: 95+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Bundle Size**: Optimized with code splitting

## 🤝 Contributing

While this is a personal portfolio, suggestions and feedback are always welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

**Mayureshwar Tawade**
- 📧 Email: tawdemayureshwar@gmail.com
- 💼 LinkedIn: [linkedin.com/in/mayureshwartawade](https://linkedin.com/in/mayureshwartawade)
- 🐙 GitHub: [github.com/mayureshwartawade](https://github.com/mayureshwartawade)
- 🌐 Website: [withmayur.in](https://withmayur.in)

## 🙏 Acknowledgments

- Design inspiration from modern fintech applications
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

---

<div align="center">
  
### ⭐ Star this repo if you found it helpful!

**Built with ❤️ by Mayureshwar Tawade**

</div>
