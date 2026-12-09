import { CATEGORIES } from '../constants'

const controlClass =
  'flex-1 border border-[var(--border-color)] rounded-xl px-4 py-2.5 bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:ring-2 focus:ring-blue-500 outline-none transition-all touch-active'

export function FilterBar({ type, category, search, count, onTypeChange, onCategoryChange, onSearchChange, onClear }) {
  const hasActiveFilters = type !== 'all' || category !== 'all' || search.trim() !== ''
  const currentCategories = type === 'all'
    ? [...CATEGORIES.expense, ...CATEGORIES.income.filter(i => !CATEGORIES.expense.some(e => e.id === i.id))]
    : type === 'income' ? CATEGORIES.income : CATEGORIES.expense

  return (
    <div className="mirror-surface bg-[var(--bg-card)] p-4 rounded-2xl border border-[var(--border-color)]">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={type}
            onChange={onTypeChange}
            className={controlClass}
            aria-label="Фильтр по типу"
          >
            <option value="all">Все типы</option>
            <option value="income">Доходы</option>
            <option value="expense">Расходы</option>
          </select>

          <select
            value={category}
            onChange={onCategoryChange}
            className={controlClass}
            aria-label="Фильтр по категории"
          >
            <option value="all">Все категории</option>
            {currentCategories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.label}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={search}
            onChange={onSearchChange}
            placeholder="Поиск по описанию"
            className={controlClass}
            aria-label="Поиск по описанию"
          />
          {hasActiveFilters && (
            <button
              onClick={onClear}
              className="px-4 py-2.5 bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)] rounded-xl transition-all text-sm font-medium touch-active whitespace-nowrap"
            >
              Сбросить
            </button>
          )}
        </div>

        <div className="text-sm text-[var(--text-secondary)]">
          Найдено: {count}
        </div>
      </div>
    </div>
  )
}
