import { Check, Clock3, Pencil, Trash2 } from 'lucide-react'

function formatDueDate(date) {
  if (!date) return null
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return null
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(parsed)
}

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const completed = task.status === 'completed'
  const dueDate = formatDueDate(task.dueDate)

  return (
    <article className={`task-card${completed ? ' task-completed' : ''}`}>
      <button
        className={`task-check${completed ? ' checked' : ''}`}
        onClick={() => onToggle(task)}
        aria-label={completed ? 'Mark task as pending' : 'Mark task as completed'}
      >
        {completed && <Check size={14} />}
      </button>
      <div className="task-card-content">
        <h3>{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`priority-badge priority-${task.priority || 'medium'}`}>
            <span className="priority-dot" />
            {task.priority || 'medium'}
          </span>
          {task.status === 'in-progress' && <span className="status-label">In progress</span>}
          {dueDate && (
            <span className="due-date"><Clock3 size={14} />{dueDate}</span>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button
          className="task-action-button"
          onClick={() => onEdit(task)}
          aria-label={`Edit ${task.title}`}
          title="Edit task"
        >
          <Pencil size={16} />
        </button>
        <button
          className="task-action-button delete-action"
          onClick={() => onDelete(task)}
          aria-label={`Delete ${task.title}`}
          title="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  )
}

export default TaskCard
