import { memo } from 'react'
import { formatCurrency } from '../utils/formatCurrency'

// memo: карточка перерисовывается только при изменении своей транзакции
export const Summary = memo(function Summary({ income, expense, balance, precision = 2 }) {
  const total = income + expense
  const incomePercent = total > 0 ? Math.round((income / total) * 100) : 0
  const expensePercent = total > 0 ? Math.round((expense / total) * 100) : 0

  return (
    <div className="mirror-surface bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)] space-y-4">
      <div>
        <p className="text-[var(--text-secondary)] text-sm mb-1">Доходы</p>
        <p className="text-green-600 dark:text-green-400 font-bold text-2xl tabular-nums">{formatCurrency(income, precision)}</p>
        <div className="mt-2 h-2 bg-[var(--bg-primary)] rounded-full overflow-hidden">
          <div className="h-full bg-green-500 rounded-full transition-all duration-500" style={{ width: `${incomePercent}%` }}></div>
        </div>
      </div>
      <div>
        <p className="text-[var(--text-secondary)] text-sm mb-1">Расходы</p>
        <p className="text-red-600 dark:text-red-400 font-bold text-2xl tabular-nums">{formatCurrency(expense, precision)}</p>
        <div className="mt-2 h-2 bg-[var(--bg-primary)] rounded-full overflow-hidden">
          <div className="h-full bg-red-500 rounded-full transition-all duration-500" style={{ width: `${expensePercent}%` }}></div>
        </div>
      </div>
      <div className="pt-2 border-t border-[var(--border-color)]">
        <p className="text-[var(--text-secondary)] text-sm mb-1">Баланс</p>
        <p className={`font-bold text-2xl tabular-nums ${balance >= 0 ? 'text-[var(--accent)]' : 'text-red-600 dark:text-red-400'}`}>
          {formatCurrency(balance, precision)}
        </p>
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          {balance >= 0 ? 'Профицит' : 'Дефицит'}
        </p>
      </div>
    </div>
  )
})
