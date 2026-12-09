const formatters = new Map()

function getFormatter(precision) {
  if (!formatters.has(precision)) {
    formatters.set(precision, new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision
    }))
  }
  return formatters.get(precision)
}

export function formatCurrency(amount, precision = 2) {
  if (!Number.isFinite(amount)) amount = 0
  return `${getFormatter(precision).format(amount)} ₽`
}
