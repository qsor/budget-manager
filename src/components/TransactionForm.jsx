import { useState, useMemo, useCallback, memo } from 'react'
import { CATEGORIES } from '../constants'

const inputClass =
  'border border-[var(--border-color)] rounded-xl px-4 py-3 bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all'

// memo: форма не перерисовывается при изменениях списка/фильтров —
// onAdd стабилен (useCallback в App)
export const TransactionForm = memo(function TransactionForm({ onAdd }) {
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('other')

  const currentCategories = useMemo(() =>
    type === 'income' ? CATEGORIES.income : CATEGORIES.expense,
  [type])

  const isValid = useMemo(() => {
    const num = parseFloat(amount)
    return num > 0 && description.trim().length >= 2
  }, [amount, description])

  const handleTypeChange = useCallback((e) => {
    setType(e.target.value)
    setCategory(e.target.value === 'income' ? 'salary' : 'other')
  }, [])
  const handleAmountChange = useCallback((e) => setAmount(e.target.value), [])
  const handleCategorySelect = useCallback((e) => setCategory(e.target.value), [])
  const handleDescriptionChange = useCallback((e) => setDescription(e.target.value), [])

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    if (!isValid) return

    onAdd({
      id: crypto.randomUUID(),
      type,
      amount: parseFloat(amount),
      description: description.trim(),
      category,
      date: new Date().toISOString()
    })

    setAmount('')
    setDescription('')
    setCategory(type === 'income' ? 'salary' : 'other')
  }, [isValid, onAdd, type, amount, description, category])

  return (
    <form onSubmit={handleSubmit} className="mirror-surface bg-[var(--bg-card)] p-4 sm:p-6 rounded-2xl border border-[var(--border-color)]">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
        <select
          value={type}
          onChange={handleTypeChange}
          className={inputClass}
          aria-label="Тип операции"
        >
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
        <input
          type="number"
          step="0.01"
          min="0"
          inputMode="decimal"
          placeholder="Сумма"
          value={amount}
          onChange={handleAmountChange}
          className={inputClass}
          aria-label="Сумма"
          required
        />
      </div>

      <select
        value={category}
        onChange={handleCategorySelect}
        className={`w-full mb-4 ${inputClass}`}
        aria-label="Категория"
      >
        {currentCategories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.label}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Описание (минимум 2 символа)"
        value={description}
        onChange={handleDescriptionChange}
        className={`w-full mb-5 ${inputClass}`}
        aria-label="Описание"
        required
      />

      {/* Кнопка не двигается при hover/press; после нажатия — короткая вспышка */}
      <button
        type="submit"
        disabled={!isValid}
        className={`btn w-full font-semibold py-3 ${isValid ? 'btn-solid' : ''}`}
      >
        Добавить операцию
      </button>
    </form>
  )
})
