import { useEffect, useRef } from 'react'

export default function useScrollReveals(enabled, { selector = '[data-reveal]', revision } = {}) {
  const root = useRef(null)
  const seenCards = useRef(new Set())

  useEffect(() => {
    if (!enabled || !window.IntersectionObserver) return
    const container = root.current
    const pending = new Map()

    // Keep prerendered cards in place on hydration and restored scroll positions.
    // The URL survives filter changes, even when React remounts the link.
    const nodes = container.querySelectorAll(selector)
    for (const node of nodes) {
      const card = node.dataset.reveal === 'card'
      if (card && seenCards.current.has(node.href)) continue
      if (node.getBoundingClientRect().top < window.innerHeight) {
        if (card) seenCards.current.add(node.href)
        continue
      }
      pending.set(node, null)
    }

    function reveal(node, animate) {
      clearTimeout(pending.get(node))
      pending.delete(node)
      observer.unobserve(node)
      if (node.dataset.reveal === 'card') seenCards.current.add(node.href)
      node.classList.remove('awaiting-reveal')
      node.classList.toggle(node.dataset.reveal ? 'arriving' : 'revealed', animate)
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!pending.has(target)) continue
        // A fling can cross a whole section in a few frames. Save its entrance
        // for the next visit if it leaves before the animation starts.
        clearTimeout(pending.get(target))
        const timer = isIntersecting ? setTimeout(() => reveal(target, true), 90) : null
        pending.set(target, timer)
      }
    })

    function onFocus({ target }) {
      const node = target.closest(selector)
      if (node) reveal(node, false)
    }

    for (const node of pending.keys()) {
      node.classList.add('awaiting-reveal')
      observer.observe(node)
    }
    container.addEventListener('focusin', onFocus)
    return () => {
      observer.disconnect()
      pending.forEach(timer => clearTimeout(timer))
      pending.clear()
      container.removeEventListener('focusin', onFocus)
      nodes.forEach(node => node.classList.remove('awaiting-reveal', 'arriving', 'revealed'))
    }
  }, [enabled, selector, revision])
  return root
}
