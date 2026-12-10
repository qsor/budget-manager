import { useVirtualizer } from '@tanstack/react-virtual'
import { useRef, memo } from 'react'
import TransactionItem from './TransactionItem'

// memo: список перерисовывается только при изменении данных/колбэков
export const TransactionList = memo(function TransactionList({ transactions, onDelete, precision = 2 }) {
  const parentRef = useRef()

  const rowVirtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 72,
    overscan: 5
  })

  if (transactions.length === 0) {
    return (
      <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-8 text-center">
        <p className="text-[var(--text-secondary)]">Операций не найдено</p>
        <p className="text-sm text-[var(--text-secondary)] mt-1">Добавьте первую операцию через форму выше</p>
      </div>
    )
  }

  return (
    <div
      ref={parentRef}
      className="mirror-surface bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-2 max-h-96 overflow-auto custom-scrollbar"
    >
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          width: '100%',
          position: 'relative'
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const tx = transactions[virtualRow.index]
          return (
            <div
              key={tx.id}
              data-index={virtualRow.index}
              ref={rowVirtualizer.measureElement}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualRow.start}px)`
              }}
            >
              <TransactionItem transaction={tx} onDelete={onDelete} precision={precision} />
            </div>
          )
        })}
      </div>
    </div>
  )
})
