import { useState, useEffect } from 'react'

const DEFAULTS = {
  darkMode: false,
  mirrorEffect: false,
  fontFamily: 'system',
  animations: true,
  precision: 2
}

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('app-settings')
      return saved ? { ...DEFAULTS, ...JSON.parse(saved) } : DEFAULTS
    } catch {
      return DEFAULTS
    }
  })

  useEffect(() => {
    localStorage.setItem('app-settings', JSON.stringify(settings))

    const root = document.documentElement
    root.classList.toggle('dark', settings.darkMode)
    // Зеркальный эффект работает только в черной теме
    root.classList.toggle('mirror', settings.darkMode && settings.mirrorEffect)
    root.classList.toggle('no-animations', !settings.animations)

    const fontMap = {
      system: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      inter: '"Inter", sans-serif',
      roboto: '"Roboto", sans-serif',
      mono: '"JetBrains Mono", monospace'
    }
    root.style.setProperty('--font-family', fontMap[settings.fontFamily] || fontMap.system)
  }, [settings])

  const update = (key, value) => setSettings(prev => ({ ...prev, [key]: value }))

  return { settings, update }
}
