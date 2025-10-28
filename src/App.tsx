import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-slate-950 px-6 py-16 text-center text-slate-100">
      <div className="flex items-center gap-8">
        <a
          href="https://vitejs.dev"
          target="_blank"
          rel="noreferrer"
          className="transition-transform hover:-translate-y-1"
        >
          <img
            src={viteLogo}
            className="h-24 w-24 drop-shadow-none transition hover:drop-shadow-vite"
            alt="Vite logo"
          />
        </a>
        <a
          href="https://react.dev"
          target="_blank"
          rel="noreferrer"
          className="transition-transform hover:-translate-y-1"
        >
          <img
            src={reactLogo}
            className="h-24 w-24 drop-shadow-none transition hover:drop-shadow-react motion-safe:animate-spin-slow"
            alt="React logo"
          />
        </a>
      </div>
      <h1 className="text-4xl font-semibold sm:text-5xl">Vite + React</h1>
      <section className="flex flex-col items-center gap-4 rounded-2xl border border-slate-800/70 bg-slate-900/60 px-10 py-8 shadow-lg">
        <button
          type="button"
          onClick={() => setCount((value) => value + 1)}
          className="rounded-lg bg-slate-800 px-6 py-2 text-lg font-medium transition hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        >
          count is {count}
        </button>
        <p className="text-base text-slate-400">
          Edit <code className="font-mono text-sky-400">src/App.tsx</code> and save to test HMR
        </p>
      </section>
      <p className="max-w-md text-sm text-slate-500">
        Click on the Vite and React logos to learn more
      </p>
    </main>
  )
}

export default App
