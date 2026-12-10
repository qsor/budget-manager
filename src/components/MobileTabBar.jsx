import { memo } from 'react'
import { HomeIcon, ChartIcon, SettingsIcon, DocIcon } from './icons'

// Пункты «парящей» нижней Tab Bar (стиль iOS Liquid Glass / Telegram для iPhone).
// Иконки — минималистичные линейные SVG.
const TABS = [
  { id: 'home', label: 'Главная', Icon: HomeIcon },
  { id: 'analytics', label: 'Аналитика', Icon: ChartIcon },
  { id: 'settings', label: 'Настройки', Icon: SettingsIcon },
  { id: 'docs', label: 'Документация', Icon: DocIcon },
]

/**
 * Зафиксированная внизу капсула с жидким стеклом:
 * - отступы 16px по бокам и снизу + safe-area-inset-bottom;
 * - backdrop-filter: blur(24px) saturate(180%);
 * - активная вкладка подсвечивается полупрозрачной пилюлей, которая
 *   пружинисто переезжает между вкладками (left/width через spring-кривую);
 * - при нажатии иконка слегка уменьшается (:active scale).
 */
export const MobileTabBar = memo(function MobileTabBar({ active, onChange }) {
  const activeIndex = Math.max(0, TABS.findIndex((t) => t.id === active))

  return (
    <nav className="tabbar" aria-label="Основная навигация">
      {/* Пружинистая подложка-пилюля активной вкладки */}
      <span
        className="tabbar-pill"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
        aria-hidden="true"
      />
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-current={active === id ? 'page' : undefined}
          className={`tabbar-item ${active === id ? 'is-active' : ''}`}
        >
          <Icon className="tabbar-icon w-[22px] h-[22px]" />
          <span className="tabbar-label">{label}</span>
        </button>
      ))}
    </nav>
  )
})
