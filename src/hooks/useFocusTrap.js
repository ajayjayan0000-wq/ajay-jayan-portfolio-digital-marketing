import { useEffect } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'

/**
 * Keeps Tab focus inside `ref` while `active`, closes on Escape,
 * and returns focus to the element that was focused before (or `returnTo`).
 */
export function useFocusTrap(ref, active, { onEscape, initialFocus, returnTo } = {}) {
  useEffect(() => {
    if (!active || !ref.current) return
    const root = ref.current
    const previous = returnTo?.current ?? document.activeElement

    const list = () => [...root.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement)
    const first = initialFocus?.current ?? list()[0]
    requestAnimationFrame(() => first?.focus({ preventScroll: true }))

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onEscape?.()
        return
      }
      if (e.key !== 'Tab') return
      const items = list()
      if (!items.length) return e.preventDefault()
      const a = items[0]
      const z = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === a || !root.contains(document.activeElement))) {
        e.preventDefault(); z.focus()
      } else if (!e.shiftKey && (document.activeElement === z || !root.contains(document.activeElement))) {
        e.preventDefault(); a.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      const back = returnTo?.current ?? previous
      if (back && typeof back.focus === 'function') back.focus({ preventScroll: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])
}
