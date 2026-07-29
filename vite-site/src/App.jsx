import { useEffect, useState } from 'react'
import heroImg from './assets/hero.jpg'
import './App.css'

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/hello')
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        if (!cancelled) setData(json)
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to reach backend')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="page">
      <img className="hero" src={heroImg} alt="" />
      <div className="content">
        <p className="brand">I'm awesome ❤️</p>
        <h1>Frontend + Backend</h1>
        <p className="lede">
          React on port <code>5173</code>, Express on port <code>3001</code>.
        </p>

        <section className="status" aria-live="polite">
          {loading && <p className="muted">Talking to the backend…</p>}
          {error && (
            <p className="error">
              Backend unreachable: {error}
            </p>
          )}
          {data && (
            <p className="message">{data.message}</p>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
