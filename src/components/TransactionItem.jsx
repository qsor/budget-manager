import { memo } from 'react'
import { formatCurrency } from '../utils/formatCurrency'
import { CATEGORIES } from '../constants'
import { usePressFlash } from '../hooks/usePressFlash'

const TransactionItem = memo(function TransactionItem({ transaction, onDelete, precision = 2 }) {
  const isIncome = transaction.type === 'income'
  const categoryLabel =
    CATEGORIES[transaction.type]?.find(c => c.id === transaction.category)?.label || transaction.category
  const pressFlash = usePressFlash()

  return (
    <div className="group flex justify-between items-center bg-[var(--bg-card)] p-4 rounded-xl border border-[var(--border-color)] hover:bg-[var(--bg-primary)] transition-colors">
      <div className="min-w-0 mr-3">
        <p className="font-medium truncate">{transaction.description}</p>
        <p className="text-xs text-[var(--text-secondary)]">
          {new Date(transaction.date).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          })} · {categoryLabel}
        </p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className={`font-semibold tabular-nums ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount, precision)}
        </span>
        {/* Кнопка удаления: не двигается, hover — красная подсветка, press — вспышка */}
        <button
          {...pressFlash}
          onClick={() => onDelete(transaction.id)}
          className="btn w-8 h-8 text-lg leading-none text-[var(--text-secondary)] hover:!text-red-500 hover:!bg-red-500/10 opacity-100"
          aria-label={`Удалить операцию: ${transaction.description}`}
        >
          &times;
        </button>
      </div>
    </div>
  )
})

export default TransactionItem
export { TransactionItem }
