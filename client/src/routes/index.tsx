import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { orpc } from '../lib/orpc'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const result = await orpc.health.ping({ name: 'appointment-manager' })

        if (!cancelled) {
          setMessage(result.message)
        }
      }
      catch {
        if (!cancelled) {
          setMessage('Failed to reach RPC server')
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="p-2">
      <h3>Welcome Home!</h3>
      <p>{message}</p>
    </div>
  )
}
