# front-kit

🚀 Frontend scaffolding CLI tool for React, Next.js, and Expo projects.

## Features

- ✨ Interactive CLI with beautiful prompts
- 📦 Monorepo or multirepo setup
- ⚛️ React 19 + Vite
- 🔥 Next.js 15+ with App Router
- 📱 Expo + React Native
- 🎨 Tailwind CSS + CVA
- 📝 TypeScript strict mode
- 🔄 Zustand for state management
- 📋 React Hook Form + Zod validation
- 🌐 Axios + TanStack Query
- 🎭 Framer Motion (optional)
- 🔧 ESLint + Prettier + Lefthook
- 📦 Centralized `@my-kit/utils` package

## Quick Start

```bash
npx front-kit
```

Follow the interactive prompts to:
1. Name your project
2. Choose repository structure (monorepo or multirepo)
3. Select package manager (pnpm, yarn, or npm)
4. Select frameworks (React, Next.js, Expo)
5. Choose optional libraries

## Project Structure

### Monorepo

```
my-project/
├── apps/
│   ├── web/          # React app
│   ├── next/         # Next.js app
│   └── mobile/       # Expo app
├── packages/
│   └── utils/        # @my-kit/utils
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

### Multirepo

```
my-project/
├── src/
├── packages/
│   └── utils/        # @my-kit/utils (local)
├── package.json
└── ...
```

## Tech Stack

### Core
- **React 19**: Latest React with concurrent features
- **Next.js 15+**: App Router with server components
- **Expo**: React Native with expo-router

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **CVA**: Class variance authority for component variants
- **tailwind-merge + clsx**: Smart class merging

### State & Forms
- **Zustand**: Lightweight state management
- **React Hook Form**: Performant form library
- **Zod**: TypeScript-first schema validation

### Data Fetching
- **Axios**: HTTP client
- **TanStack Query**: Async state management

### Animation (Optional)
- **Framer Motion**: Production-ready animations

### Developer Experience
- **TypeScript**: Type safety
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Husky + lint-staged**: Git hooks
- **Turbo**: Monorepo build system

## Architecture

All third-party library imports go through `@my-kit/utils` for centralized management:

```typescript
// ❌ DON'T
import axios from 'axios'
import { create } from 'zustand'

// ✅ DO
import { httpClient, createStore } from '@my-kit/utils'
```

This pattern provides:
- Single source of truth for library configurations
- Easier library upgrades
- Consistent API across all apps
- Tree-shaking support

## Available Scripts

### Monorepo
```bash
pnpm dev          # Start all apps
pnpm build        # Build all apps
pnpm lint         # Lint all apps
pnpm type-check   # Type check all apps
pnpm format       # Format all files
```

### Single App
```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm lint         # Run ESLint
pnpm format       # Format code
```

## Package Managers

- **pnpm** (recommended): Fast, efficient, strict
- **yarn**: Classic, reliable
- **npm**: Built-in, universal

## Framework-Specific Notes

### React
- Uses Vite for fast development
- Includes design system with CSS variables
- Hot module replacement (HMR)

### Next.js
- App Router only (no Pages Router)
- Server components by default
- Optimized for production
- Optional: NextAuth.js v5, next-intl

### Expo
- File-based routing with expo-router
- NativeWind for Tailwind CSS
- Complete native module setup
- React Native Reanimated 3

## Development

```bash
# Clone the repository
git clone <repo-url>
cd create-front-kit

# Install dependencies
pnpm install

# Build the CLI
pnpm build

# Test locally
pnpm dev
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## License

MIT © [Your Name]

## Credits

Built with:
- [@clack/prompts](https://github.com/natemoo-re/clack)
- [Turbo](https://turbo.build)
- And many other amazing open-source projects

---

**Happy coding! 🚀**
