import { cn } from '@my-kit/utils'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className={cn('text-center', 'space-y-4')}>
        <h1 className="text-4xl font-bold">
          Welcome to Next.js
        </h1>
        <p className="text-lg text-gray-600">
          Get started by editing{' '}
          <code className="font-mono bg-gray-100 px-2 py-1 rounded">
            app/page.tsx
          </code>
        </p>
      </div>
    </main>
  )
}
