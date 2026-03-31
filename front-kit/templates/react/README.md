# React + TypeScript + Vite Template

This is a modern React v19 template with TypeScript, Tailwind CSS, and essential libraries.

## Features

- **React 19** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** with CVA for styling
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **Data Fetching**: Axios + TanStack Query
- **Animation**: Framer Motion (optional)
- **Code Quality**: ESLint, Prettier, Husky, lint-staged

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint

# Format code
pnpm format
```

## Project Structure

```
src/
├── lib/
│   └── utils.ts      # Utility functions (cn helper)
├── App.tsx           # Root component
├── main.tsx          # Application entry point
└── index.css         # Global styles with Tailwind
```

## Important Notes

- All third-party utilities should be imported from `@my-kit/utils` (placeholder)
- TypeScript strict mode is enabled
- Tailwind CSS design system with CSS variables for theming
- ESLint and Prettier configured for code quality

## Scripts

- `dev` - Start development server
- `build` - Build for production
- `preview` - Preview production build
- `lint` - Run ESLint
- `format` - Format code with Prettier
- `prepare` - Setup Husky hooks

## Dependencies

### Core
- react, react-dom (v19)
- typescript

### Styling
- tailwindcss
- class-variance-authority (cva)
- tailwind-merge
- clsx

### State & Forms
- zustand
- react-hook-form
- zod

### Data Fetching
- axios
- @tanstack/react-query

### Optional
- framer-motion (for animations)

### Dev Tools
- vite
- eslint, prettier
- husky, lint-staged
