import { memo } from 'react'

/**
 * iOS-style segmented control: пилюля-подложка пружинисто переезжает,
 * сами кнопки статичны (hover — подсветка, press — короткая вспышка).
 */
export const Segmented = memo(function Segmented({ options, value, onChange }) {
  const activeIndex = Math.max(0, options.findIndex((o) => o.value === value))

  return (
    <div
      className="segmented"
      role="tablist"
      style={{ '--seg-count': options.length, '--seg-active': activeIndex }}
    >
      <span className="segmented-pill" aria-hidden="true" />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={`segmented-btn ${value === o.value ? 'is-active' : ''}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
})
