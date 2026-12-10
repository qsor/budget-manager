import { memo, useCallback } from 'react'
import { useSettings } from '../hooks/useSettings'
import { usePressFlash } from '../hooks/usePressFlash'

const Toggle = memo(function Toggle({ checked, onChange, disabled = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={`w-12 h-6 rounded-full p-1 transition-colors flex-shrink-0 ${
        disabled
          ? 'bg-gray-200 dark:bg-neutral-800 cursor-not-allowed opacity-50'
          : checked
            ? 'bg-blue-600'
            : 'bg-gray-300 dark:bg-neutral-700'
      }`}
    >
      <div
        className={`w-4 h-4 bg-white rounded-full transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-0'
        }`}
      />
    </button>
  )
})

export const Settings = memo(function Settings() {
  const { settings, update } = useSettings()

  const toggleDark = useCallback(() => update('darkMode', !settings.darkMode), [update, settings.darkMode])
  const toggleMirror = useCallback(() => update('mirrorEffect', !settings.mirrorEffect), [update, settings.mirrorEffect])
  const toggleAnimations = useCallback(() => update('animations', !settings.animations), [update, settings.animations])
  const changeFont = useCallback((e) => update('fontFamily', e.target.value), [update])
  const changePrecision = useCallback((e) => update('precision', Number(e.target.value)), [update])

  const resetFlash = usePressFlash()
  const clearFlash = usePressFlash()

  const handleResetSettings = useCallback(() => {
    if (window.confirm('Сбросить все настройки к значениям по умолчанию?')) {
      localStorage.removeItem('app-settings')
      window.location.reload()
    }
  }, [])

  const handleClearData = useCallback(() => {
    if (window.confirm('Удалить все транзакции? Это действие нельзя отменить.')) {
      localStorage.removeItem('transactions')
      window.location.reload()
    }
  }, [])

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">Настройки</h2>

      <div className="mirror-surface bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)] space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-medium">Черная тема</h3>
            <p className="text-sm text-[var(--text-secondary)]">Переключает интерфейс на чисто черный фон</p>
          </div>
          <Toggle checked={settings.darkMode} onChange={toggleDark} />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-medium">Зеркальный эффект</h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {settings.darkMode
                ? 'Мягкие блики на карточках интерфейса'
                : 'Доступен только при включенной черной теме'}
            </p>
          </div>
          <Toggle
            checked={settings.darkMode && settings.mirrorEffect}
            onChange={toggleMirror}
            disabled={!settings.darkMode}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-medium">Шрифт интерфейса</h3>
            <p className="text-sm text-[var(--text-secondary)]">Выберите основной шрифт приложения</p>
          </div>
          <select
            value={settings.fontFamily}
            onChange={changeFont}
            className="border border-[var(--border-color)] rounded-xl px-4 py-2 bg-[var(--bg-primary)] text-[var(--text-primary)] focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="system">Системный</option>
            <option value="inter">Inter</option>
            <option value="roboto">Roboto</option>
            <option value="mono">JetBrains Mono</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-medium">Анимации</h3>
            <p className="text-sm text-[var(--text-secondary)]">Плавные переходы и эффекты нажатия</p>
          </div>
          <Toggle checked={settings.animations} onChange={toggleAnimations} />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-medium">Точность сумм</h3>
            <p className="text-sm text-[var(--text-secondary)]">Количество знаков после запятой</p>
          </div>
          <select
            value={settings.precision}
            onChange={changePrecision}
            className="border border-[var(--border-color)] rounded-xl px-4 py-2 bg-[var(--bg-primary)] text-[var(--text-primary)] focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value={0}>0 знаков</option>
            <option value={1}>1 знак</option>
            <option value={2}>2 знака</option>
          </select>
        </div>
      </div>

      <div className="mirror-surface bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)]">
        <h3 className="font-medium mb-4">Управление данными</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Кнопки статичны: hover — подсветка фона, press — короткая вспышка */}
          <button
            {...resetFlash}
            onClick={handleResetSettings}
            className="btn border border-[var(--border-color)] px-4 py-2"
          >
            Сбросить настройки
          </button>
          <button
            {...clearFlash}
            onClick={handleClearData}
            className="btn border border-red-500/30 text-red-600 dark:text-red-400 px-4 py-2 hover:!bg-red-500/10"
          >
            Очистить все данные
          </button>
        </div>
      </div>
    </div>
  )
})
