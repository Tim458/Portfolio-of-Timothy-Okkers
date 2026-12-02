import { useEffect, useMemo, useState } from 'react'

const today = new Date()
const localDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
const offsetDate = (offset) => {
  const date = new Date(today)
  date.setDate(date.getDate() + offset)
  return localDate(date)
}

const starterTasks = [
  { id: 1, title: 'Review the Q4 product roadmap', project: 'Product launch', dueDate: offsetDate(0), priority: 'High', completed: false },
  { id: 2, title: 'Send the updated brief to the team', project: 'Marketing', dueDate: offsetDate(0), priority: 'Medium', completed: false },
  { id: 3, title: 'Prepare notes for the design sync', project: 'Website redesign', dueDate: offsetDate(0), priority: 'Low', completed: true },
  { id: 4, title: 'Finalize homepage wireframes', project: 'Website redesign', dueDate: offsetDate(1), priority: 'High', completed: false },
  { id: 5, title: 'Share campaign performance report', project: 'Marketing', dueDate: offsetDate(2), priority: 'Medium', completed: false },
  { id: 6, title: 'Book a room for the planning session', project: 'Product launch', dueDate: offsetDate(4), priority: 'Low', completed: false },
]

const views = [
  { id: 'all', label: 'All tasks', icon: 'inbox' },
  { id: 'today', label: 'Today', icon: 'sun' },
  { id: 'upcoming', label: 'Upcoming', icon: 'calendar' },
  { id: 'completed', label: 'Completed', icon: 'check' },
]

const iconShapes = {
  inbox: <><path d="M4 4h16v16H4z" /><path d="M4 13h4l2 3h4l2-3h4" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  plus: <path d="M12 5v14m-7-7h14" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  trash: <><path d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6" /></>,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
}

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconShapes[name]}
    </svg>
  )
}

function readTasks() {
  const saved = window.localStorage.getItem('task-manager-tasks')
  if (!saved) return starterTasks
  try {
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : starterTasks
  } catch (error) {
    console.error('Could not load saved tasks:', error)
    return starterTasks
  }
}

function formatDueDate(dateString) {
  if (dateString === localDate(today)) return 'Today'
  const date = new Date(`${dateString}T12:00:00`)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function App() {
  const [tasks, setTasks] = useState(readTasks)
  const [activeView, setActiveView] = useState('all')
  const [search, setSearch] = useState('')
  const [isAddingTask, setIsAddingTask] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem('task-manager-tasks', JSON.stringify(tasks))
    } catch (error) {
      console.error('Could not save tasks:', error)
    }
  }, [tasks])

  const counts = useMemo(() => ({
    all: tasks.filter((task) => !task.completed).length,
    today: tasks.filter((task) => !task.completed && task.dueDate === localDate(today)).length,
    upcoming: tasks.filter((task) => !task.completed && task.dueDate > localDate(today)).length,
    completed: tasks.filter((task) => task.completed).length,
  }), [tasks])

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase()
    return tasks
      .filter((task) => {
        if (activeView === 'today') return !task.completed && task.dueDate === localDate(today)
        if (activeView === 'upcoming') return !task.completed && task.dueDate > localDate(today)
        if (activeView === 'completed') return task.completed
        return true
      })
      .filter((task) => `${task.title} ${task.project}`.toLowerCase().includes(query))
      .sort((a, b) => a.completed - b.completed || a.dueDate.localeCompare(b.dueDate))
  }, [activeView, search, tasks]) 

  const activeLabel = views.find((view) => view.id === activeView)?.label ?? 'All tasks'

  function addTask(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const title = formData.get('title').trim()
    if (!title) return
    setTasks((current) => [{
      id: `${Date.now()}-${Math.random()}`,
      title,
      project: formData.get('project'),
      dueDate: formData.get('dueDate'),
      priority: formData.get('priority'),
      completed: false,
    }, ...current])
    setIsAddingTask(false)
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => (
      task.id === id ? { ...task, completed: !task.completed } : task
    )))
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#20211f]">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-63 flex-col border-r border-[#e9e9e5] bg-white px-5 py-7 md:flex">
        <a href="#" className="mb-12 flex items-center gap-3 px-2 text-[17px] font-semibold tracking-[-0.04em]">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e9eddf] text-[#536340]">
            <Icon name="check" size={20} />
          </span>
          daymark task manager
        </a>

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a2a39e]">Workspace</p>
        <nav className="space-y-1" aria-label="Task views">
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              onClick={() => setActiveView(view.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${
                activeView === view.id
                  ? 'bg-[#f0f2eb] font-semibold text-[#465536]'
                  : 'text-[#777872] hover:bg-[#f7f7f5] hover:text-[#282923]'
              }`}
            >
              <Icon name={view.icon} size={17} />
              <span className="flex-1">{view.label}</span>
              <span className={`text-xs ${activeView === view.id ? 'text-[#687a53]' : 'text-[#a5a59f]'}`}>
                {counts[view.id]}
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-10">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a2a39e]">Projects</p>
          <div className="space-y-1 text-[13px] text-[#777872]">
            <div className="flex items-center gap-3 rounded-lg px-3 py-2.5"><span className="h-2 w-2 rounded-full bg-[#d6a475]" />Product launch</div>
            <div className="flex items-center gap-3 rounded-lg px-3 py-2.5"><span className="h-2 w-2 rounded-full bg-[#8b9b70]" />Website redesign</div>
            <div className="flex items-center gap-3 rounded-lg px-3 py-2.5"><span className="h-2 w-2 rounded-full bg-[#9a8caf]" />Marketing</div>
          </div>
        </div>

        <div className="mt-auto rounded-xl bg-[#f7f7f3] p-4">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold">
            <span className="text-[#52534e]">Weekly progress</span>
            <span className="text-[#82916c]">62%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#e6e7df]">
            <div className="h-full w-[62%] rounded-full bg-[#84936e]" />
          </div>
          <p className="mt-2 text-[11px] text-[#92938c]">You’re making good progress.</p>
        </div>
      </aside>

      <main className="min-h-screen md:ml-63">
        <header className="flex items-center justify-between border-b border-[#e9e9e5] bg-white px-5 py-4 md:hidden">
          <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e9eddf] text-[#536340]"><Icon name="check" size={18} /></span>
            daymark
          </a>
          <button type="button" onClick={() => setIsAddingTask(true)} className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#536340] text-white" aria-label="Add task"><Icon name="plus" /></button>
        </header>
        <nav className="flex gap-1 overflow-x-auto border-b border-[#e9e9e5] bg-white px-4 py-2 md:hidden" aria-label="Task views">
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              onClick={() => setActiveView(view.id)}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                activeView === view.id ? 'bg-[#f0f2eb] font-semibold text-[#465536]' : 'text-[#777872]'
              }`}
            >
              <Icon name={view.icon} size={15} />
              {view.label}
              <span className="text-[10px] opacity-70">{counts[view.id]}</span>
            </button>
          ))}
        </nav>

        <div className="mx-auto max-w-280 px-5 pb-12 pt-8 sm:px-8 md:px-12 md:pt-12">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-2 text-[12px] font-medium text-[#92938c]">
                {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
              <h1 className="text-[30px] font-semibold tracking-[-0.055em] sm:text-[36px]">
                {activeView === 'today' ? 'Today’s focus' : activeView === 'upcoming' ? 'Coming up' : activeView === 'completed' ? 'All caught up' : 'A little more clarity.'}
              </h1>
              <p className="mt-2 text-[13px] text-[#85867f]">
                {activeView === 'all' ? 'Make room for what matters.' : `${activeLabel} · ${filteredTasks.length} ${filteredTasks.length === 1 ? 'task' : 'tasks'}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsAddingTask(true)}
              className="hidden items-center gap-2 rounded-lg bg-[#536340] px-4 py-2.5 text-[13px] font-medium text-white shadow-sm transition hover:bg-[#445333] focus:outline-none focus:ring-2 focus:ring-[#84936e] focus:ring-offset-2 md:flex"
            >
              <Icon name="plus" size={17} />
              New task
            </button>
          </div>

          <section className="mb-9 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Task summary">
            <div className="rounded-xl border border-[#e9e9e5] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[#85867f]">Due today</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f4eee5] text-[#b1804e]"><Icon name="sun" size={15} /></span>
              </div>
              <p className="mt-3 text-[25px] font-semibold tracking-tight">{counts.today}</p>
              <p className="mt-0.5 text-[11px] text-[#a1a29b]">tasks to keep moving</p>
            </div>
            <div className="rounded-xl border border-[#e9e9e5] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[#85867f]">In progress</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef1e8] text-[#71815a]"><Icon name="inbox" size={15} /></span>
              </div>
              <p className="mt-3 text-[25px] font-semibold tracking-tight">{counts.all}</p>
              <p className="mt-0.5 text-[11px] text-[#a1a29b]">across all projects</p>
            </div>
            <div className="rounded-xl border border-[#e9e9e5] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-[#85867f]">Completed</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f0edf3] text-[#82738f]"><Icon name="check" size={15} /></span>
              </div>
              <p className="mt-3 text-[25px] font-semibold tracking-tight">{counts.completed}</p>
              <p className="mt-0.5 text-[11px] text-[#a1a29b]">nice work so far</p>
            </div>
          </section>

          <section>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h2 className="text-[15px] font-semibold tracking-tight">{activeLabel}</h2>
                <span className="rounded-full bg-[#eeefeb] px-2 py-0.5 text-[10px] font-medium text-[#777872]">{filteredTasks.length}</span>
              </div>
              <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-[#e8e8e3] bg-white px-3 text-[#a1a29b] sm:w-56">
                <Icon name="search" size={16} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search tasks"
                  className="w-full bg-transparent text-xs text-[#33342f] outline-none placeholder:text-[#a1a29b]"
                  aria-label="Search tasks"
                />
              </label>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#e8e8e3] bg-white">
              {filteredTasks.length > 0 ? filteredTasks.map((task, index) => (
                <article
                  key={task.id}
                  className={`group flex items-center gap-3 px-4 py-4 transition hover:bg-[#fbfbf9] sm:px-5 ${index ? 'border-t border-[#f0f0ec]' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    aria-label={task.completed ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}
                    className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition ${
                      task.completed ? 'border-[#84936e] bg-[#84936e] text-white' : 'border-[#d2d3cc] text-transparent hover:border-[#84936e]'
                    }`}
                  >
                    {task.completed && <Icon name="check" size={12} />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-[13px] font-medium ${task.completed ? 'text-[#a1a29b] line-through' : 'text-[#34352f]'}`}>{task.title}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#9a9b94]">
                      <span>{task.project}</span>
                      <span className="text-[#d5d5cf]">·</span>
                      <span className={task.dueDate < localDate(today) && !task.completed ? 'text-[#b96d58]' : ''}>{formatDueDate(task.dueDate)}</span>
                    </div>
                  </div>
                  <span className={`hidden rounded-full px-2.5 py-1 text-[10px] font-medium sm:inline-flex ${
                    task.priority === 'High' ? 'bg-[#f7eeea] text-[#ac705c]' : task.priority === 'Medium' ? 'bg-[#f4f0e5] text-[#a08348]' : 'bg-[#eef1e9] text-[#74805f]'
                  }`}>
                    {task.priority}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[#b1b2ac] opacity-100 transition hover:bg-[#f7eeea] hover:text-[#ac705c] sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
                    aria-label={`Delete ${task.title}`}
                  >
                    <Icon name="trash" size={15} />
                  </button>
                </article>
              )) : (
                <div className="flex flex-col items-center px-6 py-14 text-center">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2eb] text-[#71815a]"><Icon name="check" size={20} /></span>
                  <p className="text-sm font-medium text-[#45463f]">{search ? 'No matching tasks' : 'Nothing on your list'}</p>
                  <p className="mt-1 text-xs text-[#999a93]">{search ? 'Try another search.' : 'Enjoy the breathing room, or add a new task.'}</p>
                </div>
              )}
              <button
                type="button"
                onClick={() => setIsAddingTask(true)}
                className="flex w-full items-center gap-3 border-t border-[#f0f0ec] px-5 py-3.5 text-left text-[12px] font-medium text-[#92938c] transition hover:bg-[#fbfbf9] hover:text-[#536340]"
              >
                <Icon name="plus" size={16} />
                Add a task
              </button>
            </div>
          </section>

          <footer className="mt-8 flex items-center justify-between text-[11px] text-[#a2a39d]">
            <span>A calmer way to get things done.</span>
            <span className="hidden items-center gap-1 sm:flex">daymark <Icon name="arrow" size={12} /></span>
          </footer>
        </div>
      </main>

      {isAddingTask && (
        <div
          className="fixed inset-0 z-20 flex items-center justify-center bg-[#24251f]/35 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsAddingTask(false)
          }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="dialog-title" className="w-full max-w-110 rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 id="dialog-title" className="text-lg font-semibold tracking-tight">Create a task</h2>
                <p className="mt-1 text-xs text-[#92938c]">A small step is still a step.</p>
              </div>
              <button type="button" onClick={() => setIsAddingTask(false)} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#92938c] hover:bg-[#f5f5f2] hover:text-[#33342f]" aria-label="Close dialog">
                <Icon name="close" size={17} />
              </button>
            </div>
            <form onSubmit={addTask} className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-[#60615b]">Task name</span>
                <input autoFocus required name="title" placeholder="What needs to get done?" className="h-10 w-full rounded-lg border border-[#e5e5df] px-3 text-sm outline-none transition placeholder:text-[#b2b3ad] focus:border-[#84936e] focus:ring-2 focus:ring-[#84936e]/15" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#60615b]">Project</span>
                  <select name="project" className="h-10 w-full rounded-lg border border-[#e5e5df] bg-white px-3 text-xs text-[#5f605a] outline-none focus:border-[#84936e]">
                    <option>Product launch</option>
                    <option>Website redesign</option>
                    <option>Marketing</option>
                    <option>Personal</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#60615b]">Due date</span>
                  <input type="date" name="dueDate" defaultValue={localDate(today)} className="h-10 w-full rounded-lg border border-[#e5e5df] bg-white px-3 text-xs text-[#5f605a] outline-none focus:border-[#84936e]" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-[#60615b]">Priority</span>
                <select name="priority" className="h-10 w-full rounded-lg border border-[#e5e5df] bg-white px-3 text-xs text-[#5f605a] outline-none focus:border-[#84936e]">
                  <option>Medium</option>
                  <option>High</option>
                  <option>Low</option>
                </select>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsAddingTask(false)} className="rounded-lg px-4 py-2.5 text-xs font-medium text-[#777872] transition hover:bg-[#f5f5f2]">Cancel</button>
                <button type="submit" className="rounded-lg bg-[#536340] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#445333]">Create task</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
