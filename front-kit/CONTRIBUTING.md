# Contributing to create-front-kit

Thank you for considering contributing to create-front-kit! 🎉

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Setup

1. Fork the repository
2. Clone your fork
3. Install dependencies

```bash
git clone https://github.com/your-username/create-front-kit.git
cd create-front-kit
pnpm install
```

## Project Structure

```
create-front-kit/
├── src/                    # CLI source code
│   ├── index.ts           # Entry point
│   ├── prompts.ts         # Interactive prompts
│   ├── generator.ts       # Project generator
│   ├── installer.ts       # Dependency installer
│   └── types.ts           # TypeScript types
├── templates/             # Project templates
│   ├── react/            # React template
│   ├── next/             # Next.js template
│   ├── expo/             # Expo template
│   └── monorepo/         # Monorepo config
├── packages/             # Shared packages
│   └── utils/            # @my-kit/utils
└── package.json
```

## Development Workflow

### Running Locally

```bash
# Run CLI in development mode
pnpm dev

# Build for production
pnpm build

# Type check
pnpm type-check
```

### Testing Changes

1. Make your changes
2. Run `pnpm dev` to test the CLI
3. Generate a test project
4. Verify the generated project works

```bash
# In a temporary directory
npx tsx ../create-front-kit/src/index.ts
cd test-project
pnpm install
pnpm dev
```

## Code Guidelines

### TypeScript

- Use TypeScript strict mode
- Add types for all function parameters and returns
- Avoid `any` unless absolutely necessary

### Formatting

- Use Prettier (configured in `.prettierrc`)
- 2 spaces for indentation
- No semicolons
- Single quotes

```bash
pnpm format
```

### Linting

- Follow ESLint rules
- Fix all linting errors before committing

```bash
pnpm lint
```

### Commit Messages

Follow conventional commits:

```
feat: add support for Remix framework
fix: resolve path resolution issue on Windows
docs: update README with new examples
chore: upgrade dependencies
```

## Adding a New Template

### 1. Create Template Directory

```bash
mkdir -p templates/your-framework
```

### 2. Add Template Files

Create all necessary files for the framework:
- `package.json`
- `tsconfig.json`
- Source files
- Configuration files

### 3. Follow @my-kit/utils Pattern

All third-party imports must go through `@my-kit/utils`:

```typescript
// ❌ DON'T
import axios from 'axios'

// ✅ DO
import { httpClient } from '@my-kit/utils'
```

### 4. Update Generator

Edit `src/generator.ts` to handle the new framework.

### 5. Update Prompts

Edit `src/prompts.ts` to add the framework option.

### 6. Update Types

Edit `src/types.ts` to include the framework type.

### 7. Test Thoroughly

- Generate project with new framework
- Install dependencies
- Run dev server
- Build for production

## Adding a New Library to @my-kit/utils

### 1. Install the Library

```bash
cd packages/utils
pnpm add library-name
```

### 2. Create Module

```bash
mkdir -p src/library-name
touch src/library-name/index.ts
```

### 3. Implement Wrapper

```typescript
// packages/utils/src/library-name/index.ts
import { something } from 'library-name'

// Re-export or wrap the library
export { something }

// Or create a wrapper
export const wrapper = () => {
  return something()
}
```

### 4. Export from Index

```typescript
// packages/utils/src/index.ts
export * from './library-name/index.js'
```

### 5. Update Templates

Update template files to import from `@my-kit/utils`.

## Review Process

1. Fork and create a feature branch
2. Make your changes
3. Ensure all tests pass
4. Push to your fork
5. Open a pull request

### PR Checklist

- [ ] Code follows style guidelines
- [ ] TypeScript compiles without errors
- [ ] All templates generate successfully
- [ ] Generated projects run without errors
- [ ] Documentation updated
- [ ] Commit messages follow conventions

## Questions?

Feel free to open an issue for:
- Bug reports
- Feature requests
- Questions about contributing

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🙌
