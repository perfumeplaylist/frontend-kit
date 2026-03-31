import { useState } from 'react';
import { cn } from '@my-kit/utils';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full p-8 space-y-6">
        <h1 className="text-4xl font-bold text-center text-foreground">
          React + TypeScript
        </h1>

        <div className="flex flex-col items-center space-y-4">
          <button
            onClick={() => setCount((count) => count + 1)}
            className={cn(
              'px-6 py-3 rounded-lg font-medium',
              'bg-primary text-primary-foreground',
              'hover:bg-primary/90 transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
            )}
          >
            count is {count}
          </button>

          <p className="text-muted-foreground text-sm text-center">
            Edit <code className="bg-muted px-2 py-1 rounded">src/App.tsx</code> and save to test HMR
          </p>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Click on the Vite and React logos to learn more
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
