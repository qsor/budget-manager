import { useCallback, useEffect, useRef } from 'react'

/**
 * Хук «вспышки нажатия»: вешает на кнопку класс `is-flashing` сразу после
 * pointerup — CSS-анимация кратко подсвечивает активный цвет и тут же гаснет.
 * Сама кнопка при этом не двигается (никаких transform/scale).
 *
 * Использование: <button {...usePressFlash()}> … </button>
 */
export function usePressFlash() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let timer
    const flash = () => {
      if (el.disabled) return
      el.classList.remove('is-flashing')
      // Форсируем перезапуск анимации при быстрых повторных нажатиях
      void el.offsetWidth
      el.classList.add('is-flashing')
      clearTimeout(timer)
      timer = setTimeout(() => el.classList.remove('is-flashing'), 240)
    }

    const onPointerUp = (e) => {
      if (e.button === 0 || e.pointerType !== 'mouse') flash()
    }
    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') flash()
    }

    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(timer)
      el.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const setRef = useCallback((node) => {
    ref.current = node
  }, [])

  return { ref: setRef }
}
