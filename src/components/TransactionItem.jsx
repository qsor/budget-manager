import { memo } from 'react'
import { formatCurrency } from '../utils/formatCurrency'
import { CATEGORIES } from '../constants'

const TransactionItem = memo(function TransactionItem({ transaction, onDelete, precision = 2 }) {
  const isIncome = transaction.type === 'income'
  const categoryLabel =
    CATEGORIES[transaction.type]?.find(c => c.id === transaction.category)?.label || transaction.category

  return (
    <div className="group flex justify-between items-center bg-[var(--bg-card)] p-4 rounded-xl border border-[var(--border-color)] hover:bg-[var(--bg-primary)] transition-all touch-active">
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
        <button
          onClick={() => onDelete(transaction.id)}
          className="opacity-0 group-hover:opacity-100 focus:opacity-100 sm:opacity-100 text-[var(--text-secondary)] hover:text-red-500 transition-all text-xl leading-none touch-active px-1"
          aria-label={`Удалить операцию: ${transaction.description}`}
        >
          &times;
        </button>
      </div>
    </div>
  )
})

export default TransactionItem
