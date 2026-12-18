import { CalendarDays, CheckCircle2, Circle, LayoutDashboard, ListTodo } from 'lucide-react'

const filters = [
  { id: 'all', label: 'All tasks', icon: LayoutDashboard },
  { id: 'pending', label: 'To do', icon: Circle },
  { id: 'in-progress', label: 'In progress', icon: ListTodo },
  { id: 'completed', label: 'Completed', icon: CheckCircle2 },
]

function Sidebar({ activeFilter, onFilterChange, counts, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close menu" />}
      <aside className={`sidebar${open ? ' sidebar-open' : ''}`}>
        <div className="sidebar-section">
          <p className="sidebar-heading">WORKSPACE</p>
          <nav className="sidebar-nav" aria-label="Task filters">
            {filters.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`sidebar-link${activeFilter === id ? ' active' : ''}`}
                onClick={() => {
                  onFilterChange(id)
                  onClose()
                }}
              >
                <Icon size={18} />
                <span>{label}</span>
                <span className="sidebar-count">{counts[id] ?? 0}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="sidebar-tip">
          <CalendarDays size={18} />
          <div>
            <strong>Make today count</strong>
            <p>Small steps add up to big things.</p>
          </div>
        </div>
        <div className="sidebar-footer">Stay focused. You’ve got this.</div>
      </aside>
    </>
  )
}

export default Sidebar
