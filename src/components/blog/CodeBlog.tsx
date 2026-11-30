
'use client'

import { useRef, useState, type ComponentPropsWithoutRef } from 'react'

type CodeBlockProps = ComponentPropsWithoutRef<'pre'> & {
  'data-language'?: string
}

export function CodeBlock({
  children,
  className,
  'data-language': language,
  ...props
}: CodeBlockProps) {

  const codeRef = useRef<HTMLPreElement>(null)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  const handleCopy = async () => {
    const text = codeRef.current?.textContent

    if (!text) return

    try {
      await navigator.clipboard.writeText(text)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <div className="my-8 overflow-hidden rounded-lg bg-[#0A1225]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="text-xs font-semibold tracking-widest text-slate-400">
            {(language ?? 'texto').toUpperCase()}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer text-sm text-slate-300 transition-colors hover:text-white"
        >
          {copyState === 'copied'
            ? 'Copiado'
            : copyState === 'error'
              ? 'Error al copiar'
              : 'Copiar'}
        </button>
      </div>

      <pre
        {...props}
        ref={codeRef}
        className={`overflow-x-auto p-5 text-sm leading-7 text-slate-100 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit ${className ?? ''}`}
      >
        {children}
      </pre>
    </div>
  )
}
