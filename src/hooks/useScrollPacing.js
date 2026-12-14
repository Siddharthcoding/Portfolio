import { useEffect } from 'react'

// Limit fast wheel bursts at the input event, without queuing any motion.
export default function useScrollPacing(enabled) {
  useEffect(() => {
    if (!enabled) return

    let lastTime = -Infinity
    let direction = 0
    let allowance = 0

    function onWheel(event) {
      if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
          event.target.closest?.('dialog, input, textarea, select, .card-message, .chart-scroll')) return

      const height = window.innerHeight
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1
      const distance = Math.abs(event.deltaY) * unit
      const elapsed = Math.max(0, event.timeStamp - lastTime)
      lastTime = event.timeStamp

      // Give normal wheel steps and direction changes their full travel.
      const burst = height * .35
      if (direction !== Math.sign(event.deltaY)) allowance = burst
      direction = Math.sign(event.deltaY)
      allowance = Math.min(burst, allowance + height * 1.6 * elapsed / 1000)
      const step = Math.min(distance, allowance)
      allowance -= step
      if (step === distance) return

      event.preventDefault()
      window.scrollBy({ top: direction * step, behavior: 'instant' })
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [enabled])
}
