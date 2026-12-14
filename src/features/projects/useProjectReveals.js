import { useEffect, useRef } from 'react'

export default function useProjectReveals(enabled, revision) {
  const root = useRef(null)
  const seenCards = useRef(new Set())

  useEffect(() => {
    if (!enabled || !window.IntersectionObserver) return
    const container = root.current
    const pending = new Set()

    // Keep prerendered cards in place on hydration and restored scroll positions.
    // The URL survives filter changes, even when React remounts the link.
    for (const node of container.querySelectorAll('[data-reveal]')) {
      if (node.dataset.reveal === 'card') {
        if (seenCards.current.has(node.href)) continue
        if (node.getBoundingClientRect().top < window.innerHeight) {
          seenCards.current.add(node.href)
          continue
        }
      }
      pending.add(node)
    }

    function reveal(node, animate) {
      pending.delete(node)
      observer.unobserve(node)
      if (node.dataset.reveal === 'card') seenCards.current.add(node.href)
      node.classList.remove('awaiting-reveal')
      node.classList.toggle('arriving', animate)
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && pending.has(target)) reveal(target, true)
      }
    })

    function onFocus({ target }) {
      const node = target.closest('[data-reveal]')
      if (!node) return
      if (node.dataset.reveal === 'card' || target.matches(':focus-visible')) reveal(node, false)
    }

    for (const node of pending) {
      if (node.dataset.reveal === 'card') node.classList.add('awaiting-reveal')
      observer.observe(node)
    }
    container.addEventListener('focusin', onFocus)
    return () => {
      observer.disconnect()
      pending.clear()
      container.removeEventListener('focusin', onFocus)
      container.querySelectorAll('.awaiting-reveal, .arriving').forEach(node => {
        node.classList.remove('awaiting-reveal', 'arriving')
      })
    }
  }, [enabled, revision])
  return root
}
