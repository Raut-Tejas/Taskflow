import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import TaskCard from '../components/TaskCard'
import { taskApi, getApiErrorMessage } from '../services/api'

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', dueDate: '' })
  const [editingTask, setEditingTask] = useState(null)
  const [editForm, setEditForm] = useState(null)
  const [editSaving, setEditSaving] = useState(false)
  const [editError, setEditError] = useState('')
  const [editSuccess, setEditSuccess] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  async function loadTasks() {
    setLoading(true)
    try {
      const { data } = await taskApi.list()
      setTasks(data.tasks)
      setError('')
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Could not load your tasks. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    taskApi.list()
      .then(({ data }) => {
        if (active) {
          setTasks(data.tasks)
          setError('')
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Could not load your tasks. Please try again.'))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  function retryLoadTasks() {
    loadTasks()
  }

  const counts = useMemo(() => ({
    all: tasks.length,
    pending: tasks.filter((task) => task.status === 'pending').length,
    'in-progress': tasks.filter((task) => task.status === 'in-progress').length,
    completed: tasks.filter((task) => task.status === 'completed').length,
  }), [tasks])

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesFilter = activeFilter === 'all' || task.status === activeFilter
      const matchesSearch = !query ||
        task.title.toLowerCase().includes(query) ||
        (task.description || '').toLowerCase().includes(query)
      return matchesFilter && matchesSearch
    })
  }, [tasks, activeFilter, search])

  async function handleCreate(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const taskData = {
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      ...(form.dueDate ? { dueDate: new Date(`${form.dueDate}T12:00:00`).toISOString() } : {}),
    }
    try {
      const { data } = await taskApi.create(taskData)
      setTasks((current) => [data.task, ...current])
      setForm({ title: '', description: '', priority: 'medium', dueDate: '' })
      setShowForm(false)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Could not create the task. Please try again.'))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggle(task) {
    setError('')
    const status = task.status === 'completed' ? 'pending' : 'completed'
    try {
      const { data } = await taskApi.update(task._id, { status })
      setTasks((current) => current.map((item) => item._id === task._id ? data.task : item))
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Could not update the task. Please try again.'))
    }
  }

  async function handleDelete(task) {
    setError('')
    try {
      await taskApi.remove(task._id)
      setTasks((current) => current.filter((item) => item._id !== task._id))
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Could not delete the task. Please try again.'))
    }
  }

  function openEdit(task) {
    setEditingTask(task)
    setEditForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'pending',
      priority: task.priority || 'medium',
    })
    setEditError('')
    setEditSuccess('')
  }

  function closeEdit() {
    if (editSaving) return
    setEditingTask(null)
    setEditForm(null)
    setEditError('')
  }

  async function handleEditSubmit(event) {
    event.preventDefault()
    if (!editingTask || !editForm) return

    setEditError('')
    setEditSuccess('')
    setEditSaving(true)

    try {
      await taskApi.update(editingTask._id, {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        status: editForm.status,
        priority: editForm.priority,
      })

      const { data } = await taskApi.list()
      setTasks(data.tasks)
      setEditingTask(null)
      setEditForm(null)
      setEditSuccess('Task changes saved successfully.')
    } catch (requestError) {
      setEditError(getApiErrorMessage(requestError, 'Could not save your changes. Please try again.'))
    } finally {
      setEditSaving(false)
    }
  }

  const pageTitle = activeFilter === 'all'
    ? 'All tasks'
    : activeFilter === 'in-progress'
      ? 'In progress'
      : activeFilter === 'pending'
        ? 'To do'
        : 'Completed'

  return (
    <div className="dashboard-app">
      <Navbar onMenuClick={() => setMenuOpen(true)} />
      <div className="dashboard-body">
        <Sidebar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          counts={counts}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
        <main className="dashboard-main">
          <div className="dashboard-content">
            <div className="dashboard-heading-row">
              <div>
                <span className="eyebrow">YOUR WORKSPACE</span>
                <h1>{pageTitle}</h1>
                <p className="dashboard-subtitle">A little progress each day adds up.</p>
              </div>
              <button className="primary-button add-task-button" onClick={() => setShowForm(true)}>
                <Plus size={18} /> Add task
              </button>
            </div>

            {error && (
              <div className="dashboard-alert" role="alert">
                <span>{error}</span>
                {!loading && <button onClick={retryLoadTasks}>Retry</button>}
              </div>
            )}
            {editSuccess && <div className="dashboard-success" role="status">{editSuccess}</div>}

            {showForm && (
              <form className="task-form-card" onSubmit={handleCreate}>
                <div className="task-form-heading">
                  <div><h2>Create a task</h2><p>Write down the next thing you want to move forward.</p></div>
                  <button type="button" className="icon-button" onClick={() => setShowForm(false)} aria-label="Close form">
                    <X size={19} />
                  </button>
                </div>
                <label className="visually-hidden" htmlFor="task-title">Task title</label>
                <input
                  id="task-title"
                  className="task-title-input"
                  type="text"
                  placeholder="What needs to get done?"
                  value={form.title}
                  onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                  minLength={2}
                  maxLength={100}
                  required
                  autoFocus
                />
                <label className="visually-hidden" htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  placeholder="Add a few details (optional)"
                  value={form.description}
                  onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                  maxLength={500}
                  rows={2}
                />
                <div className="task-form-bottom">
                  <div className="task-form-options">
                    <label className="visually-hidden" htmlFor="task-priority">Priority</label>
                    <select
                      id="task-priority"
                      value={form.priority}
                      onChange={(event) => setForm((current) => ({ ...current, priority: event.target.value }))}
                    >
                      <option value="low">Low priority</option>
                      <option value="medium">Medium priority</option>
                      <option value="high">High priority</option>
                    </select>
                    <label className="visually-hidden" htmlFor="task-due-date">Due date</label>
                    <input
                      id="task-due-date"
                      type="date"
                      value={form.dueDate}
                      onChange={(event) => setForm((current) => ({ ...current, dueDate: event.target.value }))}
                    />
                  </div>
                  <button className="primary-button" type="submit" disabled={submitting}>
                    {submitting ? 'Saving…' : 'Save task'}
                  </button>
                </div>
              </form>
            )}

            <div className="task-toolbar">
              <div className="task-list-label">
                <h2>{activeFilter === 'all' ? 'Your tasks' : pageTitle}</h2>
                <span>{visibleTasks.length}</span>
              </div>
              <div className="search-field">
                <Search size={17} />
                <input
                  type="search"
                  aria-label="Search tasks"
                  placeholder="Search tasks"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>

            {loading ? (
              <div className="loading-state"><span className="spinner" />Loading your tasks…</div>
            ) : visibleTasks.length ? (
              <div className="task-list">
                {visibleTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggle={handleToggle}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon"><Plus size={23} /></span>
                <h3>{search ? 'No matching tasks' : 'Nothing on your list yet'}</h3>
                <p>{search ? 'Try a different search, or clear the search box.' : 'Add a task to get your day moving.'}</p>
                {!search && (
                  <button className="text-button" onClick={() => setShowForm(true)}>Create your first task <span>→</span></button>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
      {editingTask && editForm && (
        <div className="edit-modal-backdrop">
          <section
            className="edit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-task-heading"
          >
            <div className="task-form-heading">
              <div>
                <span className="eyebrow">TASK DETAILS</span>
                <h2 id="edit-task-heading">Edit task</h2>
                <p>Update your task details below.</p>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={closeEdit}
                aria-label="Close edit form"
                disabled={editSaving}
              >
                <X size={19} />
              </button>
            </div>
            {editError && <div className="form-alert" role="alert">{editError}</div>}
            <form className="edit-task-form" onSubmit={handleEditSubmit}>
              <label htmlFor="edit-task-title">Title</label>
              <input
                id="edit-task-title"
                className="task-title-input"
                type="text"
                value={editForm.title}
                onChange={(event) => setEditForm((current) => ({ ...current, title: event.target.value }))}
                minLength={2}
                maxLength={100}
                required
                autoFocus
              />
              <label htmlFor="edit-task-description">Description</label>
              <textarea
                id="edit-task-description"
                value={editForm.description}
                onChange={(event) => setEditForm((current) => ({ ...current, description: event.target.value }))}
                maxLength={500}
                rows={3}
              />
              <div className="edit-field-row">
                <div>
                  <label htmlFor="edit-task-status">Status</label>
                  <select
                    id="edit-task-status"
                    value={editForm.status}
                    onChange={(event) => setEditForm((current) => ({ ...current, status: event.target.value }))}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="edit-task-priority">Priority</label>
                  <select
                    id="edit-task-priority"
                    value={editForm.priority}
                    onChange={(event) => setEditForm((current) => ({ ...current, priority: event.target.value }))}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="edit-modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeEdit}
                  disabled={editSaving}
                >
                  Cancel
                </button>
                <button className="primary-button" type="submit" disabled={editSaving}>
                  {editSaving ? 'Saving changes…' : 'Save Changes'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default Dashboard
