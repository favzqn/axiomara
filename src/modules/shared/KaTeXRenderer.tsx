import { useEffect, useRef } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface KaTeXRendererProps {
  math: string
  display?: boolean
  className?: string
}

export default function KaTeXRenderer({ math, display = false, className }: KaTeXRendererProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (ref.current) {
      try {
        katex.render(math, ref.current, {
          displayMode: display,
          throwOnError: false,
          strict: false,
        })
      } catch {
        if (ref.current) ref.current.textContent = math
      }
    }
  }, [math, display])

  return <span ref={ref} className={className} />
}
