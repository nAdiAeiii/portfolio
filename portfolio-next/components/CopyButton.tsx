'use client'

import { useEffect, useRef, useState } from 'react'

/** Copies the email address. Disabled for a placeholder address or before JavaScript runs. */
export default function CopyButton({ email }: { email: string }) {
  const placeholder = /@example\./.test(email)
  const [ready, setReady] = useState(false)
  const [label, setLabel] = useState('Copy')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => { setReady(true); return () => clearTimeout(timer.current) }, [])
  const done = (msg: string) => {
    setLabel(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLabel('Copy'), 1800)
  }
  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(() => done('Copied'), () => done('Copy failed'))
    else done('Copy failed')
  }
  return (
    <button
      className="copy"
      type="button"
      disabled={!ready || placeholder}
      title={placeholder ? 'Add a real address first' : undefined}
      onClick={copy}
    >
      {label}
    </button>
  )
}
