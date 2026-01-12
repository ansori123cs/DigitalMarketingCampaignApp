# Digital Sat Marketig

A modern app for campaign tracer lead and some analytic stuff for digital marketing

## Technologies Used

- **React 18** - JavaScript library for building user interfaces
- **Vite** - Fast and modern build tool
- **React Router DOM** - Routing for React applications
- **Tailwind CSS** (optional) - Utility-first CSS framework
- **ESLint** + **Prettier** - Code linting and formatting

## Installation & Setup

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation Steps

1. Clone repository

```bash
git clone <repository-url>
cd <project-folder>
```

2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will run at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Configuration

### Vite Configuration

Full configuration available in `vite.config.js`. Some features already set up:

- **Alias imports** - `@/` points to `src/`
- **Hot Module Replacement** - Auto refresh during development
- **Optimized build** - Code splitting, minification, etc.

## Styling

This project uses:

### Tailwind CSS (Recommended)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Or CSS Modules

Component file: `Component.module.css`

### Or Styled Components

```bash
npm install styled-components
```

## Features

- [ ] Responsive design
- [ ] Dark/Light mode
- [ ] Internationalization (i18n)
- [ ] PWA support
- [ ] Unit testing
- [ ] E2E testing

## Testing

```bash
# Unit testing with Vitest
npm run test

# E2E testing with Playwright/Cypress
npm run test:e2e
```

## Build & Deploy

### Build for Production

```bash
npm run build
```

Build files will be available in the `dist/` folder

### Deploy to Vercel/Netlify

Project is ready to deploy to modern platforms:

```bash
# Deploy to Vercel
npm i -g vercel
vercel

# Deploy to Netlify
npm i -g netlify-cli
netlify deploy
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Create Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

Built using React + Vite
