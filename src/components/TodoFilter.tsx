import type { Filter } from '../types/todo'

interface TodoFilterProps {
  filter: Filter
  activeCount: number
  completedCount: number
  onFilterChange: (filter: Filter) => void
  onClearCompleted: () => void
}

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export function TodoFilter({
  filter,
  activeCount,
  completedCount,
  onFilterChange,
  onClearCompleted,
}: TodoFilterProps) {
  return (
    <footer className="todo-footer">
      <span className="todo-count">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>

      <div className="todo-filters" role="group" aria-label="Filter todos">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`filter-btn ${filter === value ? 'active' : ''}`}
            onClick={() => onFilterChange(value)}
            aria-pressed={filter === value}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          type="button"
          className="clear-completed-btn"
          onClick={onClearCompleted}
        >
          Clear completed
        </button>
      )}
    </footer>
  )
}
