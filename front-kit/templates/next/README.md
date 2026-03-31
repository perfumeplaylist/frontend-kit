# Next.js App Router Template

This is a [Next.js](https://nextjs.org) project bootstrapped with `create-front-kit`.

## Stack

- **Framework**: Next.js 15+ (App Router)
- **React**: React 19
- **Styling**: TailwindCSS, CVA, Tailwind Merge, Clsx
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **Data Fetching**: Axios + TanStack Query
- **Authentication**: NextAuth v5 (optional)
- **i18n**: next-intl (optional)
- **Code Quality**: TypeScript, ESLint, Prettier, Husky, lint-staged

## Getting Started

First, install dependencies:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Project Structure

```
├── app/                # App Router pages and layouts
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Home page
│   └── globals.css    # Global styles
├── lib/               # Utility functions
│   └── utils.ts       # Utilities from @my-kit/utils
├── public/            # Static assets
├── next.config.ts     # Next.js configuration
├── tailwind.config.ts # Tailwind CSS configuration
└── tsconfig.json      # TypeScript configuration
```

## Important Rules

- **DO NOT** import third-party libraries directly
- **ALWAYS** import from `@my-kit/utils` instead
- Example: `import { cn, useStore, httpClient } from '@my-kit/utils'`

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier
- `pnpm type-check` - Run TypeScript type checking

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
