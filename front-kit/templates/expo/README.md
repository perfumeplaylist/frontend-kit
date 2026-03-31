# Expo + React Native Template

A modern Expo React Native application template with a powerful tech stack.

## Stack

- **Expo SDK ~52.0.0** - Universal React Native platform
- **Expo Router ~4.0.0** - File-based routing
- **NativeWind 4.x** - Tailwind CSS for React Native
- **Zustand** - Lightweight state management
- **React Hook Form + Zod** - Form validation
- **React Native Reanimated** - Smooth animations
- **React Native Gesture Handler** - Touch gestures
- **Expo Image** - Optimized image component
- **Flash List** - Performant lists
- **WebView, Linking, Secure Store** - Native capabilities

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the app
pnpm start

# Run on specific platform
pnpm ios
pnpm android
pnpm web
```

## Project Structure

```
.
├── app/
│   ├── _layout.tsx    # Root layout with Expo Router
│   └── index.tsx      # Home screen
├── lib/
│   └── utils.ts       # @my-kit/utils placeholder
├── babel.config.js    # Babel config with NativeWind
├── tailwind.config.js # Tailwind configuration
└── tsconfig.json      # TypeScript config
```

## Key Rules

- **DO NOT** import third-party libraries directly
- **ALWAYS** import from `@my-kit/utils`
- Follow Expo Router file-based routing conventions

## Example Usage

```tsx
import { useStore, useForm } from '@my-kit/utils';

export default function Screen() {
  // Use centralized utilities
  const store = useStore();
  const form = useForm();

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-2xl font-bold">Hello Expo!</Text>
    </View>
  );
}
```

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [NativeWind](https://www.nativewind.dev/)
