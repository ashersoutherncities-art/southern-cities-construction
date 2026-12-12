'use client'

import type { MouseEvent } from 'react'

export default function SkipToContent() {
  function moveFocus(event: MouseEvent<HTMLAnchorElement>) {
    const candidates = Array.from(document.querySelectorAll<HTMLElement>('main, [role="main"]'))
    const target = candidates.find((element) => {
      const style = window.getComputedStyle(element)
      return !element.hidden && style.display !== 'none' && style.visibility !== 'hidden' && element.getClientRects().length > 0
    })
    if (!target) return
    event.preventDefault()
    if (!target.id) target.id = 'main-content'
    target.tabIndex = -1
    target.focus()
    window.history.replaceState(null, '', `#${target.id}`)
  }

  return (
    <a
      href="#main-content"
      onClick={moveFocus}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:shadow-lg focus:outline focus:outline-2 focus:outline-offset-2"
      style={{ color: '#132452' }}
    >
      Skip to main content
    </a>
  )
}
