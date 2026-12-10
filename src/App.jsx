import { useState, useMemo, useCallback, memo } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useSettings } from './hooks/useSettings'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { Summary } from './components/Summary'
import { FilterBar } from './components/FilterBar'
import { TransactionChart } from './components/TransactionChart'
import { Settings } from './components/Settings'
import { Documentation } from './components/Documentation'
import { MobileTabBar } from './components/MobileTabBar'
import { Segmented } from './components/Segmented'
import { HomeIcon, ChartIcon, SettingsIcon, DocIcon } from './components/icons'
import { exportTransactions } from './utils/exportData'

// ---- Мемоизированные панели: не перерисовываются, пока не изменились их пропсы ----
const MemoSummaryPanel = memo(function SummaryPanel({ summary, precision }) {
  return (
    <Summary
      income={summary.income}
      expense={summary.expense}
      balance={summary.balance}
      precision={precision}
    />
  )
})

const ChartPanel = memo(function ChartPanel({ transactions, chartType, onChartTypeChange }) {
  return (
    <div className="mirror-surface bg-[var(--bg-card)] p-4 rounded-2xl border border-[var(--border-color)]">
      <div className="mb-4">
        <Segmented
          options={[
            { value: 'expense', label: 'Расходы' },
            { value: 'income', label: 'Доходы' },
          ]}
          value={chartType}
          onChange={onChartTypeChange}
        />
      </div>
      <TransactionChart transactions={transactions} chartType={chartType} />
    </div>
  )
})

const ExportPanel = memo(function ExportPanel({ disabled, format, onFormatChange, onExport }) {
  return (
    <div className="mirror-surface bg-[var(--bg-card)] p-4 rounded-2xl border border-[var(--border-color)]">
      <h3 className="text-sm font-medium mb-3 text-[var(--text-secondary)]">Экспорт данных</h3>
      <div className="flex gap-2">
        <select
          value={format}
          onChange={(e) => onFormatChange(e.target.value)}
          className="flex-1 border border-[var(--border-color)] rounded-xl px-3 py-2 bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          aria-label="Формат экспорта"
        >
          <option value="csv">CSV (Excel)</option>
          <option value="json">JSON</option>
          <option value="txt">TXT</option>
        </select>
        <button
          onClick={onExport}
          disabled={disabled}
          className="btn btn-solid px-4 py-2 text-sm"
        >
          Скачать
        </button>
      </div>
    </div>
  )
})

const NAV_TABS = [
  { id: 'home', label: 'Главная', Icon: HomeIcon },
  { id: 'analytics', label: 'Аналитика', Icon: ChartIcon },
  { id: 'settings', label: 'Настройки', Icon: SettingsIcon },
  { id: 'docs', label: 'Документация', Icon: DocIcon },
]

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [transactions, setTransactions] = useLocalStorage('transactions', [])
  const [filter, setFilter] = useState({ type: 'all', category: 'all', search: '' })
  const [chartType, setChartType] = useState('expense')
  const [exportFormat, setExportFormat] = useState('csv')
  // Настройки загружаются один раз на уровне приложения — классы тем/эффектов
  // применяются к <html> сразу, а Settings использует те же значения из localStorage
  const { settings } = useSettings()

  const addTransaction = useCallback((newTx) => {
    setTransactions((prev) => [newTx, ...prev])
  }, [setTransactions])

  const deleteTransaction = useCallback((id) => {
    if (window.confirm('Удалить операцию?')) {
      setTransactions((prev) => prev.filter((tx) => tx.id !== id))
    }
  }, [setTransactions])

  const handleExport = useCallback(() => {
    exportTransactions(transactions, exportFormat)
  }, [transactions, exportFormat])

  const handleTypeChange = useCallback((e) => {
    setFilter(prev => ({ ...prev, type: e.target.value, category: 'all' }))
  }, [])
  const handleCategoryChange = useCallback((e) => {
    setFilter(prev => ({ ...prev, category: e.target.value }))
  }, [])
  const handleSearchChange = useCallback((e) => {
    setFilter(prev => ({ ...prev, search: e.target.value }))
  }, [])
  const clearFilters = useCallback(() => {
    setFilter({ type: 'all', category: 'all', search: '' })
  }, [])
  const handleChartTypeChange = useCallback(setChartType, [])
  const handleFormatChange = useCallback(setExportFormat, [])

  const activeNavIndex = Math.max(0, NAV_TABS.findIndex(t => t.id === activeTab))

  const filteredTransactions = useMemo(() => {
    const query = filter.search.trim().toLowerCase()
    return transactions.filter((tx) => {
      const matchesType = filter.type === 'all' || tx.type === filter.type
      const matchesCategory = filter.category === 'all' || tx.category === filter.category
      const matchesSearch = !query || (tx.description || '').toLowerCase().includes(query)
      return matchesType && matchesCategory && matchesSearch
    })
  }, [transactions, filter])

  const summary = useMemo(() => {
    const income = transactions.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0)
    const expense = transactions.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0)
    return { income, expense, balance: income - expense }
  }, [transactions])

  const chartData = useMemo(() =>
    transactions.filter(tx => tx.type === chartType),
  [transactions, chartType])

  return (
    <div className="min-h-screen flex flex-col">
      {/* ===== Верхнее навигационное меню — только ПК ===== */}
      <header className="desktop-only border-b border-[var(--border-color)] bg-[var(--bg-card)] sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 h-16">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight truncate">Budget Manager</h1>
            <nav
              className="nav-capsule flex-shrink-0"
              aria-label="Основная навигация"
              style={{ '--nav-count': NAV_TABS.length, '--nav-active': activeNavIndex }}
            >
              <span className="nav-capsule-pill" aria-hidden="true" />
              {NAV_TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  aria-current={activeTab === id ? 'page' : undefined}
                  className={`nav-capsule-btn ${activeTab === id ? 'is-active' : ''}`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-8 space-y-6">
                <TransactionForm onAdd={addTransaction} />

                <FilterBar
                  type={filter.type}
                  category={filter.category}
                  search={filter.search}
                  count={filteredTransactions.length}
                  onTypeChange={handleTypeChange}
                  onCategoryChange={handleCategoryChange}
                  onSearchChange={handleSearchChange}
                  onClear={clearFilters}
                />

                <TransactionList
                  transactions={filteredTransactions}
                  onDelete={deleteTransaction}
                  precision={settings.precision}
                />
              </div>

              <div className="lg:col-span-4 space-y-6">
                <MemoSummaryPanel summary={summary} precision={settings.precision} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-7 space-y-6">
                <MemoSummaryPanel summary={summary} precision={settings.precision} />
                <ExportPanel
                  disabled={transactions.length === 0}
                  format={exportFormat}
                  onFormatChange={handleFormatChange}
                  onExport={handleExport}
                />
              </div>
              <div className="lg:col-span-5">
                <ChartPanel
                  transactions={chartData}
                  chartType={chartType}
                  onChartTypeChange={handleChartTypeChange}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Settings />
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Documentation />
          </div>
        )}
      </main>

      {/* ===== Парящая нижняя Tab Bar — только телефоны ===== */}
      <MobileTabBar active={activeTab} onChange={setActiveTab} />
    </div>
  )
}

export default App
