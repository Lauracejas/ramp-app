import React, { useEffect, useState, useRef } from 'react'

export default function App() {
  const [flagUrl, setFlagUrl] = useState(null)
  const [flag, setFlag] = useState(null)
  const [loading, setLoading] = useState(true)
  const [displayChars, setDisplayChars] = useState([])
  const typedOnce = useRef(false)

  useEffect(() => {
    // Replace this with the real URL obtained by your script.
    const urlProvider = async () => {
        const simulatedFlagUrl = 'https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/626c65';
        setFlagUrl(simulatedFlagUrl)
    }
    urlProvider()
  }, [])

  // Once we have flagUrl, fetch the flag
  useEffect(() => {
    if (!flagUrl) return
    let cancelled = false

    const fetchFlag = async () => {
      setLoading(true)
      try {
        const res = await fetch(flagUrl)
        const text = await res.text()
        if (!cancelled) {
          setFlag(text)
          setLoading(false)
        }
      } catch (e) {
        if (!cancelled) {
          setFlag('')
          setLoading(false)
        }
      }
    }

    fetchFlag()
    return () => { cancelled = true }
  }, [flagUrl])

  // Typewriter effect: when flag becomes available, reveal chars one by one at 500ms interval
  useEffect(() => {
    if (!flag) return
    if (typedOnce.current) return // run only once

    typedOnce.current = true
    setDisplayChars([])

    const chars = Array.from(flag)
    let mounted = true

    // reveal next char at delay ms
    const delay = 500
    const timers = []

    chars.forEach((ch, idx) => {
      const t = setTimeout(() => {
        if (!mounted) return
        setDisplayChars(prev => [...prev, ch])
      }, delay * (idx + 1))
      timers.push(t)
    })

    return () => {
      mounted = false
      timers.forEach(t => clearTimeout(t))
    }
  }, [flag])

  return (
    <div>
      {loading && <div>Loading...</div>}
      {!loading && (
        <ul>
          {displayChars.map((ch, idx) => (
            <li key={idx}>{ch}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
