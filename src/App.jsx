import { useEffect, useState } from 'react'
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from 'react-router-dom'
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Columns3,
  Download,
  Edit3,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Settings,
  Target,
  Trash2,
  Upload,
  Users,
  X,
  CheckSquare,
} from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { supabase } from './supabaseClient'

const navigation = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Projects', path: '/projects', icon: FolderKanban },
  { label: 'Team', path: '/team', icon: Users },
  { label: 'Tasks', path: '/tasks', icon: CheckSquare },
  { label: 'Kanban', path: '/kanban', icon: Columns3 },
  { label: 'Chat', path: '/chat', icon: MessageCircle },
  { label: 'Notifications', path: '/notifications', icon: Bell },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Profile & Settings', path: '/settings', icon: Settings },
]

function AuthPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ fullName: '', email: '', password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const changeMode = (nextMode) => {
    setMode(nextMode)
    setMessage('')
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (mode === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            data: { full_name: form.fullName },
          },
        })
        if (signUpError) throw signUpError
        setMessage('Account created. Check your email to confirm your address.')
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        })
        if (signInError) throw signInError
        navigate('/dashboard', { replace: true })
      }
    } catch (authError) {
      setError(authError.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[#171b2d] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-32 -top-32 h-[430px] w-[430px] rounded-full bg-[#7568e8]/20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#7065df] text-lg font-bold">P</div>
          <span className="text-xl font-semibold tracking-tight">ProjectHub</span>
        </div>

        <div className="relative max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#aaa5ef]">Team workspace</p>
          <h1 className="max-w-lg text-5xl leading-[1.08] font-semibold tracking-tight">
            Plan smarter.
            <br />
            Deliver faster.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-[#adb3c7]">
            Bring projects, conversations, and your team together in one focused workspace.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[
                ['AM', '#df9873'],
                ['JD', '#7d8bd1'],
                ['SK', '#65b19e'],
                ['LN', '#c486a6'],
              ].map(([initials, color]) => (
                <div
                  key={initials}
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#171b2d] text-xs font-bold"
                  style={{ backgroundColor: color }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <div>
              <div className="text-sm tracking-[0.12em] text-[#f6be68]">★★★★★</div>
              <p className="mt-1 text-xs text-[#adb3c7]">Trusted by 2,000+ teams</p>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-[#777f98]">© 2026 ProjectHub Inc.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[430px]">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#7065df] text-sm font-bold text-white">P</div>
            <span className="text-lg font-semibold text-[#202638]">ProjectHub</span>
          </div>

          <p className="mb-2 text-sm font-medium text-[#7065df]">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </p>
          <h2 className="text-[32px] leading-tight font-semibold tracking-tight text-[#182033]">
            {mode === 'login' ? 'Sign in to ProjectHub' : 'Start using ProjectHub'}
          </h2>
          <p className="mt-3 text-sm text-[#7d8494]">
            {mode === 'login'
              ? 'Enter your details to access your workspace.'
              : 'Create an account for you and your team.'}
          </p>

          <div className="mb-6 mt-8 grid grid-cols-2 rounded-xl bg-[#eceef5] p-1">
            {[
              ['login', 'Log in'],
              ['signup', 'Sign up'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => changeMode(value)}
                className={`h-10 rounded-lg text-sm font-semibold transition ${
                  mode === value
                    ? 'bg-white text-[#252a3a] shadow-sm'
                    : 'text-[#8a8fa0] hover:text-[#626879]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#343a4a]">Full name</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={form.fullName}
                  onChange={updateField('fullName')}
                  placeholder="Alex Morgan"
                  className="h-12 w-full rounded-xl border border-[#dde0e8] bg-white px-4 text-sm outline-none transition placeholder:text-[#adb2bf] focus:border-[#8175e8] focus:ring-4 focus:ring-[#8175e8]/10"
                />
              </label>
            )}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#343a4a]">Email address</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={updateField('email')}
                placeholder="you@company.com"
                className="h-12 w-full rounded-xl border border-[#dde0e8] bg-white px-4 text-sm outline-none transition placeholder:text-[#adb2bf] focus:border-[#8175e8] focus:ring-4 focus:ring-[#8175e8]/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex justify-between text-sm font-medium text-[#343a4a]">
                Password
                {mode === 'login' && (
                  <button type="button" className="text-[#7065df] hover:text-[#6257cd]">
                    Forgot password?
                  </button>
                )}
              </span>
              <input
                type="password"
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={form.password}
                onChange={updateField('password')}
                placeholder="••••••••"
                className="h-12 w-full rounded-xl border border-[#dde0e8] bg-white px-4 text-sm outline-none transition placeholder:text-[#adb2bf] focus:border-[#8175e8] focus:ring-4 focus:ring-[#8175e8]/10"
              />
            </label>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
            )}
            {message && (
              <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 h-12 w-full rounded-xl bg-[#7065df] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(112,101,223,.22)] transition hover:bg-[#6257cd] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

function Sidebar({ open, onClose, session, unreadCount }) {
  const navigate = useNavigate()
  const fullName =
    session?.user?.user_metadata?.full_name ||
    session?.user?.email?.split('@')[0] ||
    'Alex Morgan'
  const email = session?.user?.email || 'alex@projecthub.io'
  const initials = fullName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const signOut = async () => {
    await supabase.auth.signOut()
    navigate('/auth', { replace: true })
  }

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#101426]/30 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-[#eaecf2] bg-white transition-transform lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[72px] items-center justify-between px-6">
          <NavLink to="/dashboard" className="flex items-center gap-3" onClick={onClose}>
            <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#7065df] text-sm font-bold text-white">P</div>
            <span className="text-[17px] font-bold tracking-tight text-[#202638]">ProjectHub</span>
          </NavLink>
          <button type="button" onClick={onClose} className="text-[#9297a7] lg:hidden" aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#adb2bf]">Workspace</p>
          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
              className={({ isActive }) =>
                `mb-1 flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#f0effc] text-[#6257cd]'
                    : 'text-[#73798a] hover:bg-[#f7f7fa] hover:text-[#252b3b]'
                }`
              }
            >
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
              {path === '/notifications' && unreadCount > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-[#7065df] px-1 text-[10px] text-white">
                  {unreadCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#edf0f5] p-3">
          <button
            type="button"
            onClick={signOut}
            className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-[#73798a] hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={18} />
            Log out
          </button>
          <div className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dfe4fb] text-xs font-bold text-[#5d65a9]">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#292f3d]">{fullName}</p>
              <p className="truncate text-xs text-[#9ba0ae]">{email}</p>
            </div>
            <ChevronDown className="ml-auto text-[#a0a5b2]" size={15} />
          </div>
        </div>
      </aside>
    </>
  )
}

function Dashboard({ session }) {
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const [projectResult, taskResult, memberResult] = await Promise.all([
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('tasks').select('*'),
        supabase.from('project_members').select('id'),
      ])
      setProjects(projectResult.data || [])
      setTasks(taskResult.data || [])
      setMembers(memberResult.data || [])
      setLoading(false)
    }
    load()

    const channel = supabase.channel('dashboard-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, load)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, load)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'project_members' }, load)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [])

  const activeTasks = tasks.filter((task) => task.status !== 'Completed')
  const completedTasks = tasks.filter((task) => task.status === 'Completed').length
  const completion = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const overdueTasks = tasks.filter((task) => task.status !== 'Completed' && task.due_date && new Date(`${task.due_date}T00:00:00`) < today).length
  const toDo = tasks.filter((task) => task.status === 'To Do').length
  const inProgress = tasks.filter((task) => task.status === 'In Progress').length
  const fullName = session?.user?.user_metadata?.full_name?.split(' ')[0] || 'Alex'

  const metrics = [
    { label: 'Total Projects', value: projects.length, icon: FolderKanban, color: 'bg-[#f0effc] text-[#7065df]' },
    { label: 'Active Tasks', value: activeTasks.length, icon: CheckCircle2, color: 'bg-[#edf8f4] text-[#58a58e]' },
    { label: 'Team Members', value: members.length, icon: Users, color: 'bg-[#edf3fb] text-[#628bb8]' },
    { label: 'Completion', value: `${completion}%`, icon: Target, color: 'bg-[#fff4ed] text-[#d29264]' },
    { label: 'Overdue Tasks', value: overdueTasks, icon: CalendarDays, color: 'bg-[#fff1ed] text-[#d47a68]' },
  ]

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-7">
        <p className="text-sm text-[#969baa]">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Good morning, {fullName}</h1>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-[#eceef3] bg-white p-5">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}><Icon size={19} /></div>
            <p className="mt-5 text-sm font-medium text-[#858b9b]">{label}</p>
            <p className="mt-1 text-[28px] font-semibold leading-none text-[#252b3b]">{loading ? '—' : value}</p>
          </div>
        ))}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-[#eceef3] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="text-base font-semibold text-[#272d3c]">Live Task Board</h2><p className="mt-1 text-xs text-[#9aa0ae]">Current task distribution</p></div><NavLink to="/kanban" className="text-xs font-semibold text-[#7065df]">Open board</NavLink></div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[['To Do', toDo, '#8f96a8'], ['In Progress', inProgress, '#7065df'], ['Completed', completedTasks, '#57a58e']].map(([label, value, color]) => (
              <div key={label} className="rounded-xl bg-[#f7f8fa] p-4"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} /><p className="mt-3 text-2xl font-semibold text-[#303645]">{value}</p><p className="mt-1 text-xs text-[#969baa]">{label}</p></div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[#eceef3] bg-white p-5 sm:p-6">
          <h2 className="text-base font-semibold text-[#272d3c]">Team Progress</h2>
          <p className="mt-1 text-xs text-[#9aa0ae]">Overall project completion</p>
          <div className="mt-6 flex items-center gap-5">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(#7065df ${completion * 3.6}deg, #edf0f4 0deg)` }}><div className="grid h-16 w-16 place-items-center rounded-full bg-white text-lg font-semibold text-[#303645]">{completion}%</div></div>
            <div><p className="text-sm font-semibold text-[#303645]">{members.length} members</p><p className="mt-1 text-xs text-[#969baa]">{completedTasks} of {tasks.length} tasks completed</p></div>
          </div>
        </div>
      </section>

      <section className="mt-5 overflow-hidden rounded-2xl border border-[#eceef3] bg-white">
        <div className="flex items-center justify-between border-b border-[#edf0f4] px-5 py-5 sm:px-6">
          <div><h2 className="text-base font-semibold text-[#272d3c]">Projects</h2><p className="mt-1 text-xs text-[#9aa0ae]">Progress across active workspaces</p></div>
          <a href="/projects" className="flex items-center gap-1 text-xs font-semibold text-[#7065df]">View all <ArrowUpRight size={14} /></a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-[#fafbfc] text-[11px] uppercase tracking-[0.08em] text-[#9ba0ae]">
              <tr><th className="px-6 py-3 font-semibold">Project</th><th className="px-6 py-3 font-semibold">Status</th><th className="px-6 py-3 font-semibold">Progress</th><th className="px-6 py-3 font-semibold">Due date</th></tr>
            </thead>
            <tbody className="divide-y divide-[#edf0f4]">
              {projects.slice(0, 8).map((project) => (
                <tr key={project.id}>
                  <td className="px-6 py-4"><p className="text-sm font-semibold text-[#303645]">{project.title}</p><p className="mt-1 max-w-xs truncate text-xs text-[#9ba0ae]">{project.description || 'No description'}</p></td>
                  <td className="px-6 py-4"><span className="rounded-full bg-[#f0effc] px-2.5 py-1 text-xs font-medium text-[#6257cd]">{project.status || 'Active'}</span></td>
                  <td className="w-[220px] px-6 py-4"><div className="flex items-center gap-3"><div className="h-2 flex-1 overflow-hidden rounded-full bg-[#eff1f5]"><div className="h-full rounded-full bg-[#7065df]" style={{ width: `${project.progress || 0}%` }} /></div><span className="w-9 text-xs font-semibold text-[#697083]">{project.progress || 0}%</span></div></td>
                  <td className="px-6 py-4 text-xs text-[#858b9a]">{project.due_date ? new Date(`${project.due_date}T00:00:00`).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
              {!loading && projects.length === 0 && <tr><td colSpan="4" className="px-6 py-12 text-center text-sm text-[#969baa]">No projects yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function ProjectsPage({ session }) {
  const [projects, setProjects] = useState([])
  const [selected, setSelected] = useState(null)
  const [files, setFiles] = useState([])
  const [showCreate, setShowCreate] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', start_date: '', due_date: '', status: 'Active', progress: 0, memberIds: [] })
  const [editForm, setEditForm] = useState({ title: '', description: '', start_date: '', due_date: '', status: 'Active', progress: 0, memberIds: [] })
  const [profiles, setProfiles] = useState([])
  const [currentRole, setCurrentRole] = useState('Member')
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [savingProject, setSavingProject] = useState(false)

  useEffect(() => {
    if (!showCreate && !showEdit && !showDelete) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [showCreate, showEdit, showDelete])

  const loadProjects = async () => {
    const [projectResult, profileResult] = await Promise.all([
      supabase.from('projects').select('*').order('created_at', { ascending: false }),
      supabase.from('profiles').select('id,email,full_name,avatar_url').order('full_name'),
    ])
    const { data, error: loadError } = projectResult
    if (!loadError) setProjects(data || [])
    setProfiles(profileResult.data || [])
  }

  const loadFiles = async (project) => {
    if (!project) return setFiles([])
    const { data, error: storageError } = await supabase.storage.from('project-files').list(project.id, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } })
    if (!storageError) setFiles(data || [])
  }

  useEffect(() => {
    loadProjects()
    const channel = supabase.channel('projects-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, loadProjects)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [])

  useEffect(() => {
    loadFiles(selected)
    if (!selected) return
    supabase
      .from('project_members')
      .select('user_id,role')
      .eq('project_id', selected.id)
      .then(async ({ data }) => {
        const own = data?.find((member) => member.user_id === session.user.id)
        setCurrentRole(own?.role || 'Member')
        setEditForm((current) => ({
          ...current,
          memberIds: data?.map((member) => member.user_id).filter((id) => id !== session.user.id) || [],
        }))
      })
  }, [selected])

  const createProject = async (event) => {
    event.preventDefault()
    setError('')

    const { data: createdProject, error: createError } = await supabase
      .from('projects')
      .insert({
        title: form.name,
        description: form.description,
        start_date: form.start_date || null,
        status: form.status,
        due_date: form.due_date || null,
        progress: Number(form.progress) || 0,
        created_by: session.user.id,
      })
      .select('*')
      .single()

    if (createError) {
      setError(createError.message)
      return
    }

    const { error: memberError } = await supabase
      .from('project_members')
      .insert({
        project_id: createdProject.id,
        user_id: session.user.id,
        role: 'Admin',
      })

    if (memberError) {
      await supabase.from('projects').delete().eq('id', createdProject.id)
      setError(memberError.message)
      return
    }

    const additionalMembers = form.memberIds
      .filter((id) => id !== session.user.id)
      .map((id) => ({ project_id: createdProject.id, user_id: id, role: 'Member' }))
    if (additionalMembers.length) {
      const { error: teamError } = await supabase.from('project_members').insert(additionalMembers)
      if (teamError) setError(teamError.message)
    }

    await loadProjects()
    setSelected(createdProject)
    setForm({ name: '', description: '', start_date: '', due_date: '', status: 'Active', progress: 0, memberIds: [] })
    setShowCreate(false)
  }

  const openEdit = () => {
    if (!selected) return
    setEditForm({
      title: selected.title || '',
      description: selected.description || '',
      start_date: selected.start_date || '',
      status: selected.status || 'Active',
      due_date: selected.due_date || '',
      progress: selected.progress || 0,
      memberIds: [],
    })
    setShowMenu(false)
    setShowEdit(true)
  }

  const openDelete = () => {
    setShowMenu(false)
    setShowDelete(true)
  }

  const updateProject = async (event) => {
    event.preventDefault()
    console.log('Edit Project submit triggered', {
      projectId: selected?.id,
      editForm,
      authUserId: session?.user?.id,
      currentRole,
    })

    if (!selected?.id) {
      const message = 'Cannot update project: no project ID is selected.'
      console.error(message)
      setError(message)
      return
    }

    if (!editForm.title.trim()) {
      const message = 'Project title is required.'
      console.error(message)
      setError(message)
      return
    }

    setError('')
    setSavingProject(true)

    try {
      const { data: authData, error: authError } = await supabase.auth.getUser()
      if (authError || !authData.user) {
        console.error('Edit Project authentication error:', authError)
        throw authError || new Error('You must be signed in to update a project.')
      }

      const payload = {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        start_date: editForm.start_date || null,
        status: editForm.status,
        due_date: editForm.due_date || null,
        progress: Math.min(100, Math.max(0, Number(editForm.progress) || 0)),
      }
      console.log('Updating project:', selected.id, payload)

      const { data, error: updateError } = await supabase
        .from('projects')
        .update(payload)
        .eq('id', selected.id)
        .select('*')
        .single()

      if (updateError) {
        console.error('Supabase project update failed:', updateError)
        throw updateError
      }

      console.log('Project update succeeded:', data)

      const { error: removeMembersError } = await supabase
        .from('project_members')
        .delete()
        .neq('user_id', authData.user.id)
        .eq('project_id', selected.id)

      if (removeMembersError) {
        console.error('Supabase project member cleanup failed:', removeMembersError)
        setError(`Project updated, but team assignments could not be removed: ${removeMembersError.message}`)
      } else if (editForm.memberIds.length) {
        const membersPayload = editForm.memberIds.map((id) => ({
          project_id: selected.id,
          user_id: id,
          role: 'Member',
        }))
        const { error: addMembersError } = await supabase
          .from('project_members')
          .insert(membersPayload)
        if (addMembersError) {
          console.error('Supabase project member insert failed:', addMembersError)
          setError(`Project updated, but team assignments could not be saved: ${addMembersError.message}`)
        }
      }

      setSelected(data)
      await loadProjects()
      setShowMenu(false)
      setShowEdit(false)
      console.log('Edit modal closed after successful project update')
    } catch (updateException) {
      console.error('Unexpected project update error:', updateException)
      setError(updateException?.message || 'Could not update the project.')
    } finally {
      setSavingProject(false)
    }
  }

  const deleteProject = async () => {
    setError('')
    const { data: projectFiles } = await supabase.storage
      .from('project-files')
      .list(selected.id, { limit: 1000 })
    if (projectFiles?.length) {
      await supabase.storage
        .from('project-files')
        .remove(projectFiles.map((file) => `${selected.id}/${file.name}`))
    }
    const { error: deleteError } = await supabase
      .from('projects')
      .delete()
      .eq('id', selected.id)

    if (deleteError) {
      setError(deleteError.message)
      return
    }
    setSelected(null)
    setShowDelete(false)
    await loadProjects()
  }

  const uploadFile = async (event) => {
    const file = event.target.files?.[0]
    if (!file || !selected) return
    setUploading(true)
    setError('')
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const path = `${selected.id}/${Date.now()}-${safeName}`
    const { error: uploadError } = await supabase.storage.from('project-files').upload(path, file, { upsert: false })
    if (uploadError) setError(uploadError.message)
    else await loadFiles(selected)
    setUploading(false)
  }

  const downloadFile = async (file) => {
    const path = `${selected.id}/${file.name}`
    const { data, error: downloadError } = await supabase.storage.from('project-files').createSignedUrl(path, 60)
    if (downloadError) setError(downloadError.message)
    else window.open(data.signedUrl, '_blank', 'noopener,noreferrer')
  }

  const deleteFile = async (file) => {
    if (!selected) return
    setError('')
    const { error: removeError } = await supabase.storage
      .from('project-files')
      .remove([`${selected.id}/${file.name}`])
    if (removeError) setError(removeError.message)
    else await loadFiles(selected)
  }

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div><p className="text-sm text-[#969baa]">Workspace / Projects</p><h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Projects</h1></div>
        <button type="button" onClick={() => setShowCreate(true)} className="flex h-10 items-center gap-2 rounded-xl bg-[#7065df] px-4 text-sm font-semibold text-white"><Plus size={17} /> New project</button>
      </div>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <button type="button" key={project.id} onClick={() => setSelected(project)} className={`rounded-2xl border bg-white p-5 text-left transition ${selected?.id === project.id ? 'border-[#7065df] ring-4 ring-[#7065df]/10' : 'border-[#eceef3] hover:border-[#d8dae5]'}`}>
              <div className="flex items-start justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-[#f0effc] text-sm font-bold text-[#7065df]">{project.title?.slice(0, 2).toUpperCase()}</div><span className="rounded-full bg-[#f5f6f9] px-2.5 py-1 text-[11px] font-medium text-[#747a8a]">{project.status || 'Active'}</span></div>
              <h2 className="mt-4 text-base font-semibold text-[#303645]">{project.title}</h2><p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-[#969baa]">{project.description || 'No description'}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#eff1f5]"><div className="h-full rounded-full bg-[#7065df]" style={{ width: `${project.progress || 0}%` }} /></div>
              <div className="mt-2 flex justify-between text-[11px] text-[#969baa]"><span>{project.progress || 0}% complete</span><span>{project.due_date ? new Date(`${project.due_date}T00:00:00`).toLocaleDateString() : 'No due date'}</span></div>
            </button>
          ))}
          {projects.length === 0 && <div className="col-span-full grid min-h-64 place-items-center rounded-2xl border border-dashed border-[#dfe2e9] bg-white text-sm text-[#969baa]">Create your first project.</div>}
        </div>

        <aside className="h-fit rounded-2xl border border-[#eceef3] bg-white p-5">
          {selected ? (
            <>
              <div className="relative flex items-start justify-between">
                <div><p className="text-xs font-medium text-[#7065df]">Project details</p><h2 className="mt-1 text-lg font-semibold text-[#303645]">{selected.title}</h2></div>
                <button
                  type="button"
                  onClick={() => setShowMenu((current) => !current)}
                  aria-label="Project actions"
                  aria-expanded={showMenu}
                  className="grid h-8 w-8 place-items-center rounded-lg text-[#adb1bd] hover:bg-[#f5f6f9]"
                >
                  <MoreHorizontal size={18} />
                </button>
                {showMenu && (
                  <div className="absolute right-0 top-9 z-20 w-44 overflow-hidden rounded-xl border border-[#e7e9ef] bg-white py-1 shadow-[0_12px_30px_rgba(36,42,66,.14)]">
                    {['Admin', 'Manager'].includes(currentRole) && <button type="button" onClick={openEdit} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-[#555d6f] hover:bg-[#f7f7fa]"><Edit3 size={15} /> Edit Project</button>}
                    {['Admin', 'Manager'].includes(currentRole) && <button type="button" onClick={openDelete} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"><Trash2 size={15} /> Delete Project</button>}
                  </div>
                )}
              </div>
              <p className="mt-3 text-sm leading-6 text-[#7e8494]">{selected.description || 'No description provided.'}</p>
              <div className="mt-5 border-t border-[#edf0f4] pt-5"><div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-semibold text-[#303645]">Files</h3><label className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#f0effc] px-3 py-2 text-xs font-semibold text-[#6257cd]"><Upload size={14} /> Upload<input type="file" className="hidden" onChange={uploadFile} disabled={uploading} /></label></div>
                {uploading && <p className="mb-2 text-xs text-[#7065df]">Uploading...</p>}
                <div className="space-y-2">{files.map((file) => <div key={file.id || file.name} className="flex items-center gap-2 rounded-xl border border-[#edf0f4] px-3 py-2"><button type="button" onClick={() => downloadFile(file)} className="flex min-w-0 flex-1 items-center gap-3 text-left"><FolderKanban size={16} className="shrink-0 text-[#7065df]" /><span className="min-w-0 flex-1 truncate text-xs font-medium text-[#555d6f]">{file.name}</span><Download size={15} className="text-[#969baa]" /></button>{['Admin', 'Manager'].includes(currentRole) && <button type="button" onClick={() => deleteFile(file)} aria-label={`Delete ${file.name}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-red-500 hover:bg-red-50"><Trash2 size={14} /></button>}</div>)}
                  {files.length === 0 && <p className="rounded-xl bg-[#fafbfc] px-3 py-5 text-center text-xs text-[#a0a5b2]">No files uploaded.</p>}
                </div>
              </div>
            </>
          ) : <div className="grid min-h-72 place-items-center text-center"><div><FolderKanban className="mx-auto text-[#c1c4cf]" /><p className="mt-3 text-sm text-[#969baa]">Select a project to view details.</p></div></div>}
        </aside>
      </div>

      {showCreate && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-[#101426]/30">
          <form onSubmit={createProject} className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#303645]">Create project</h2>
              <button type="button" onClick={() => setShowCreate(false)} aria-label="Close create project modal"><X size={19} /></button>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium">Project name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
              <label className="block text-sm font-medium">Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="mt-2 min-h-24 w-full rounded-xl border border-[#dde0e8] px-3 py-3 text-sm" /></label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="text-sm font-medium">Start date<input type="date" value={form.start_date} onChange={(event) => setForm({ ...form, start_date: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
                <label className="text-sm font-medium">End date<input type="date" value={form.due_date} onChange={(event) => setForm({ ...form, due_date: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="text-sm font-medium">Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm"><option>Active</option><option>In Review</option><option>On Hold</option><option>Completed</option></select></label>
                <label className="text-sm font-medium">Progress %<input type="number" min="0" max="100" value={form.progress} onChange={(event) => setForm({ ...form, progress: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
              </div>
              <fieldset><legend className="mb-2 text-sm font-medium">Assigned team members</legend><div className="max-h-32 space-y-2 overflow-y-auto rounded-xl border border-[#e7e9ef] p-3">{profiles.filter((profile) => profile.id !== session.user.id).map((profile) => <label key={profile.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.memberIds.includes(profile.id)} onChange={(event) => setForm({ ...form, memberIds: event.target.checked ? [...form.memberIds, profile.id] : form.memberIds.filter((id) => id !== profile.id) })} /><span>{profile.full_name || profile.email}</span></label>)}</div></fieldset>
            </div>
            <button type="submit" className="mt-6 h-11 w-full rounded-xl bg-[#7065df] text-sm font-semibold text-white">Create project</button>
          </form>
        </div>
      )}

      {showEdit && selected && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-[#101426]/30">
          <form onSubmit={updateProject} className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#303645]">Edit project</h2>
              <button type="button" onClick={() => setShowEdit(false)} aria-label="Close edit project modal"><X size={19} /></button>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium">Project title
                <input required value={editForm.title} onChange={(event) => setEditForm({ ...editForm, title: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" />
              </label>
              <label className="block text-sm font-medium">Description
                <textarea value={editForm.description} onChange={(event) => setEditForm({ ...editForm, description: event.target.value })} className="mt-2 min-h-24 w-full rounded-xl border border-[#dde0e8] px-3 py-3 text-sm" />
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="text-sm font-medium">Start date<input type="date" value={editForm.start_date} onChange={(event) => setEditForm({ ...editForm, start_date: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
                <label className="text-sm font-medium">End date<input type="date" value={editForm.due_date} onChange={(event) => setEditForm({ ...editForm, due_date: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="text-sm font-medium">Status<select value={editForm.status} onChange={(event) => setEditForm({ ...editForm, status: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm"><option>Active</option><option>In Review</option><option>On Hold</option><option>Completed</option></select></label>
                <label className="text-sm font-medium">Progress %<input type="number" min="0" max="100" value={editForm.progress} onChange={(event) => setEditForm({ ...editForm, progress: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
              </div>
              <fieldset><legend className="mb-2 text-sm font-medium">Assigned team members</legend><div className="max-h-32 space-y-2 overflow-y-auto rounded-xl border border-[#e7e9ef] p-3">{profiles.filter((profile) => profile.id !== session.user.id).map((profile) => <label key={profile.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editForm.memberIds.includes(profile.id)} onChange={(event) => setEditForm({ ...editForm, memberIds: event.target.checked ? [...editForm.memberIds, profile.id] : editForm.memberIds.filter((id) => id !== profile.id) })} /><span>{profile.full_name || profile.email}</span></label>)}</div></fieldset>
            </div>
            <button type="submit" disabled={savingProject} className="mt-6 h-11 w-full rounded-xl bg-[#7065df] text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">
              {savingProject ? 'Saving...' : 'Save changes'}
            </button>
          </form>
        </div>
      )}

      {showDelete && selected && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-[#101426]/30">
          <div className="w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-red-600"><Trash2 size={20} /></div>
            <h2 className="mt-4 text-lg font-semibold text-[#303645]">Delete project?</h2>
            <p className="mt-2 text-sm leading-6 text-[#7d8494]">This will permanently delete <strong>{selected.title}</strong> and its related data. This action cannot be undone.</p>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={() => setShowDelete(false)} className="h-11 flex-1 rounded-xl border border-[#e1e4eb] text-sm font-semibold text-[#626879]">Cancel</button>
              <button type="button" onClick={deleteProject} className="h-11 flex-1 rounded-xl bg-red-600 text-sm font-semibold text-white">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function TeamPage({ session }) {
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState('')
  const [members, setMembers] = useState([])
  const [profiles, setProfiles] = useState([])
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [currentRole, setCurrentRole] = useState('Member')

  useEffect(() => {
    const load = async () => {
      const [projectResult, profileResult] = await Promise.all([
        supabase.from('projects').select('id,title').order('title'),
        supabase.from('profiles').select('id,email,full_name').order('full_name'),
      ])
      setProjects(projectResult.data || [])
      setProfiles(profileResult.data || [])
      if (projectResult.data?.length) {
        setProjectId((current) => current || projectResult.data[0].id)
      }
    }
    load()
  }, [])

  useEffect(() => {
    if (!projectId) return
    const loadMembers = async () => {
      const { data, error: memberError } = await supabase.from('project_members').select('id,user_id,role').eq('project_id', projectId)
      if (memberError) { setError(memberError.message); return }
      setMembers(data || [])
      setCurrentRole(data?.find((member) => member.user_id === session.user.id)?.role || 'Member')
    }
    loadMembers()
  }, [projectId])

  const inviteMember = async (event) => {
    event.preventDefault()
    setError('')
    const profile = profiles.find((item) => item.email?.toLowerCase() === email.trim().toLowerCase())
    if (!profile) { setError('No profile found with that email.'); return }
    if (!projectId) { setError('Select a project first.'); return }
    const { error: insertError } = await supabase.from('project_members').upsert(
      { project_id: projectId, user_id: profile.id, role: 'Member' },
      { onConflict: 'project_id,user_id' },
    )
    if (insertError) setError(insertError.message)
    else {
      setEmail('')
      const { data } = await supabase.from('project_members').select('id,user_id,role').eq('project_id', projectId)
      setMembers(data || [])
    }
  }

  const updateRole = async (memberId, role) => {
    setError('')
    const { error: updateError } = await supabase.from('project_members').update({ role }).eq('id', memberId)
    if (updateError) setError(updateError.message)
    else setMembers((current) => current.map((member) => member.id === memberId ? { ...member, role } : member))
  }

  const removeMember = async (memberId) => {
    setError('')
    const { error: removeError } = await supabase.from('project_members').delete().eq('id', memberId)
    if (removeError) setError(removeError.message)
    else setMembers((current) => current.filter((member) => member.id !== memberId))
  }

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm text-[#969baa]">Workspace / Team</p><h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Team & Permissions</h1></div><select value={projectId} onChange={(event) => setProjectId(event.target.value)} className="h-10 rounded-xl border border-[#e1e4eb] bg-white px-3 text-sm"><option value="">Select project</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select></div>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <section className="rounded-2xl border border-[#eceef3] bg-white">
        {['Admin', 'Manager'].includes(currentRole) && <form onSubmit={inviteMember} className="flex flex-col gap-3 border-b border-[#edf0f4] p-5 sm:flex-row"><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="member@company.com" className="h-11 flex-1 rounded-xl border border-[#dde0e8] px-4 text-sm" /><button type="submit" className="h-11 rounded-xl bg-[#7065df] px-5 text-sm font-semibold text-white">Invite member</button></form>}
        <div className="divide-y divide-[#edf0f4]">{members.map((member) => { const profile = profiles.find((item) => item.id === member.user_id); const name = profile?.full_name || profile?.email || member.user_id; const canManage = ['Admin', 'Manager'].includes(currentRole); return <div key={member.id} className="flex items-center gap-3 px-5 py-4"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#dfe4fb] text-xs font-bold text-[#5d65a9]">{name.slice(0, 2).toUpperCase()}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-[#303645]">{name}</p><p className="truncate text-xs text-[#969baa]">{profile?.email || 'No email'}</p></div>{canManage ? <select value={member.role} onChange={(event) => updateRole(member.id, event.target.value)} className="h-9 rounded-lg border border-[#e1e4eb] bg-white px-3 text-xs font-medium text-[#626879]"><option>Admin</option><option>Manager</option><option>Member</option></select> : <span className="rounded-full bg-[#f5f6f9] px-2.5 py-1 text-xs font-medium text-[#626879]">{member.role}</span>}{canManage && member.user_id !== session.user.id && <button type="button" onClick={() => removeMember(member.id)} aria-label={`Remove ${name}`} className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>}</div> })}{members.length === 0 && <p className="px-5 py-12 text-center text-sm text-[#969baa]">No members in this project.</p>}</div>
      </section>
    </div>
  )
}

function TasksPage() {
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState('')
  const [tasks, setTasks] = useState([])
  const [members, setMembers] = useState([])
  const [profiles, setProfiles] = useState([])
  const [showCreate, setShowCreate] = useState(false)
  const [filters, setFilters] = useState({ status: 'All', priority: 'All', search: '' })
  const [form, setForm] = useState({
    title: '',
    description: '',
    assignee_id: '',
    priority: 'Medium',
    due_date: '',
    status: 'To Do',
  })
  const [error, setError] = useState('')

  useEffect(() => {
    if (!showCreate) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [showCreate])

  const loadTasks = async (id = projectId) => {
    if (!id) return setTasks([])
    const { data, error: taskError } = await supabase
      .from('tasks')
      .select('*')
      .eq('project_id', id)
      .order('created_at', { ascending: false })
    if (taskError) setError(taskError.message)
    else setTasks(data || [])
  }

  useEffect(() => {
    const load = async () => {
      const [projectResult, profileResult] = await Promise.all([
        supabase.from('projects').select('id,title').order('title'),
        supabase.from('profiles').select('id,email,full_name').order('full_name'),
      ])
      setProjects(projectResult.data || [])
      setProfiles(profileResult.data || [])
      if (projectResult.data?.length) setProjectId(projectResult.data[0].id)
    }
    load()
  }, [])

  useEffect(() => {
    if (!projectId) return
    loadTasks(projectId)

    const memberChannel = supabase.channel(`task-members-${projectId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'project_members', filter: `project_id=eq.${projectId}` },
        async () => {
          const { data } = await supabase
            .from('project_members')
            .select('user_id,role')
            .eq('project_id', projectId)
          setMembers(data || [])
        },
      )
      .subscribe()

    supabase
      .from('project_members')
      .select('user_id,role')
      .eq('project_id', projectId)
      .then(({ data }) => setMembers(data || []))

    const taskChannel = supabase.channel(`tasks-live-${projectId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks', filter: `project_id=eq.${projectId}` },
        () => loadTasks(projectId),
      )
      .subscribe()

    return () => {
      supabase.removeChannel(memberChannel)
      supabase.removeChannel(taskChannel)
    }
  }, [projectId])

  const createTask = async (event) => {
    event.preventDefault()
    setError('')
    const { error: createError } = await supabase.from('tasks').insert({
      project_id: projectId,
      title: form.title,
      description: form.description,
      assignee_id: form.assignee_id || null,
      priority: form.priority,
      due_date: form.due_date || null,
      status: form.status,
    })
    if (createError) setError(createError.message)
    else {
      setForm({ title: '', description: '', assignee_id: '', priority: 'Medium', due_date: '', status: 'To Do' })
      setShowCreate(false)
      await loadTasks(projectId)
    }
  }

  const updateTask = async (taskId, changes) => {
    setError('')
    const { error: updateError } = await supabase.from('tasks').update(changes).eq('id', taskId)
    if (updateError) setError(updateError.message)
  }

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = filters.status === 'All' || task.status === filters.status
    const priorityMatch = filters.priority === 'All' || task.priority === filters.priority
    const searchMatch = !filters.search || task.title?.toLowerCase().includes(filters.search.toLowerCase())
    return statusMatch && priorityMatch && searchMatch
  })

  const profileMap = new Map(profiles.map((profile) => [profile.id, profile]))
  const assignees = members
    .map((member) => profileMap.get(member.user_id))
    .filter(Boolean)

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-[#969baa]">Workspace / Tasks</p>
          <h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Task Management</h1>
        </div>
        <div className="flex gap-2">
          <select value={projectId} onChange={(event) => setProjectId(event.target.value)} className="h-10 rounded-xl border border-[#e1e4eb] bg-white px-3 text-sm">
            <option value="">Select project</option>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}
          </select>
          <button type="button" disabled={!projectId} onClick={() => setShowCreate(true)} className="flex h-10 items-center gap-2 rounded-xl bg-[#7065df] px-4 text-sm font-semibold text-white disabled:opacity-50">
            <Plus size={17} /> New task
          </button>
        </div>
      </div>

      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <section className="overflow-hidden rounded-2xl border border-[#eceef3] bg-white">
        <div className="grid gap-3 border-b border-[#edf0f4] p-4 sm:grid-cols-3">
          <input value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} placeholder="Search tasks..." className="h-10 rounded-xl border border-[#e1e4eb] px-3 text-sm" />
          <select value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })} className="h-10 rounded-xl border border-[#e1e4eb] bg-white px-3 text-sm">
            {['All', 'To Do', 'In Progress', 'Completed'].map((value) => <option key={value}>{value}</option>)}
          </select>
          <select value={filters.priority} onChange={(event) => setFilters({ ...filters, priority: event.target.value })} className="h-10 rounded-xl border border-[#e1e4eb] bg-white px-3 text-sm">
            {['All', 'Low', 'Medium', 'High', 'Urgent'].map((value) => <option key={value}>{value}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-[#fafbfc] text-[11px] uppercase tracking-[0.08em] text-[#9ba0ae]">
              <tr><th className="px-5 py-3 font-semibold">Task</th><th className="px-5 py-3 font-semibold">Assignee</th><th className="px-5 py-3 font-semibold">Priority</th><th className="px-5 py-3 font-semibold">Due date</th><th className="px-5 py-3 font-semibold">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-[#edf0f4]">
              {filteredTasks.map((task) => {
                return (
                  <tr key={task.id}>
                    <td className="px-5 py-4 text-sm font-semibold text-[#303645]">{task.title}</td>
                    <td className="px-5 py-4">
                      <select value={task.assignee_id || ''} onChange={(event) => updateTask(task.id, { assignee_id: event.target.value || null })} className="h-9 max-w-44 rounded-lg border border-[#e1e4eb] bg-white px-2 text-xs">
                        <option value="">Unassigned</option>
                        {assignees.map((profile) => <option key={profile.id} value={profile.id}>{profile.full_name || profile.email}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-4"><select value={task.priority} onChange={(event) => updateTask(task.id, { priority: event.target.value })} className="h-9 rounded-lg border border-[#e1e4eb] bg-white px-2 text-xs"><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></td>
                    <td className="px-5 py-4"><input type="date" value={task.due_date || ''} onChange={(event) => updateTask(task.id, { due_date: event.target.value || null })} className="h-9 rounded-lg border border-[#e1e4eb] px-2 text-xs" /></td>
                    <td className="px-5 py-4"><select value={task.status} onChange={(event) => updateTask(task.id, { status: event.target.value })} className="h-9 rounded-lg border border-[#e1e4eb] bg-white px-2 text-xs font-medium"><option>To Do</option><option>In Progress</option><option>Completed</option></select></td>
                  </tr>
                )
              })}
              {filteredTasks.length === 0 && <tr><td colSpan="5" className="px-5 py-14 text-center text-sm text-[#969baa]">{projectId ? 'No tasks match this view.' : 'Select a project to view tasks.'}</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showCreate && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-[#101426]/30">
          <form onSubmit={createTask} className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold text-[#303645]">Create task</h2><button type="button" onClick={() => setShowCreate(false)} aria-label="Close create task modal"><X size={19} /></button></div>
            <div className="space-y-4">
              <label className="block text-sm font-medium">Title<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
              <label className="block text-sm font-medium">Assignee<select value={form.assignee_id} onChange={(event) => setForm({ ...form, assignee_id: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] bg-white px-3 text-sm"><option value="">Unassigned</option>{assignees.map((profile) => <option key={profile.id} value={profile.id}>{profile.full_name || profile.email}</option>)}</select></label>
              <div className="grid grid-cols-2 gap-3"><label className="text-sm font-medium">Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] bg-white px-3 text-sm"><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select></label><label className="text-sm font-medium">Due date<input type="date" value={form.due_date} onChange={(event) => setForm({ ...form, due_date: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label></div>
              <label className="block text-sm font-medium">Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="mt-2 min-h-20 w-full rounded-xl border border-[#dde0e8] px-3 py-3 text-sm" /></label>
              <label className="block text-sm font-medium">Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] bg-white px-3 text-sm"><option>To Do</option><option>In Progress</option><option>Completed</option></select></label>
            </div>
            <button type="submit" className="mt-6 h-11 w-full rounded-xl bg-[#7065df] text-sm font-semibold text-white">Create task</button>
          </form>
        </div>
      )}
    </div>
  )
}

function KanbanPage() {
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState('')
  const [tasks, setTasks] = useState([])
  const [profiles, setProfiles] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      const [projectResult, profileResult] = await Promise.all([
        supabase.from('projects').select('id,title').order('title'),
        supabase.from('profiles').select('id,email,full_name'),
      ])
      setProjects(projectResult.data || [])
      setProfiles(profileResult.data || [])
      if (projectResult.data?.length) setProjectId((current) => current || projectResult.data[0].id)
    }
    load()
  }, [])

  useEffect(() => {
    if (!projectId) return
    const loadTasks = async () => {
      const { data, error: taskError } = await supabase
        .from('tasks')
        .select('*')
        .eq('project_id', projectId)
        .order('created_at', { ascending: true })
      if (taskError) setError(taskError.message)
      else setTasks(data || [])
    }
    loadTasks()
    const channel = supabase.channel(`kanban-live-${projectId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks', filter: `project_id=eq.${projectId}` }, loadTasks)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [projectId])

  const moveTask = async (taskId, status) => {
    setTasks((current) => current.map((task) => task.id === taskId ? { ...task, status } : task))
    const { error: updateError } = await supabase.from('tasks').update({ status }).eq('id', taskId)
    if (updateError) setError(updateError.message)
  }

  const profileMap = new Map(profiles.map((profile) => [profile.id, profile]))
  const columns = [
    { label: 'To Do', status: 'To Do', color: 'bg-[#8f96a8]' },
    { label: 'In Progress', status: 'In Progress', color: 'bg-[#7065df]' },
    { label: 'Completed', status: 'Completed', color: 'bg-[#57a58e]' },
  ]

  const dropTask = (event, status) => {
    event.preventDefault()
    const taskId = event.dataTransfer.getData('text/plain')
    if (taskId) moveTask(taskId, status)
  }

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-[#969baa]">Workspace / Kanban</p><h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Kanban Board</h1></div>
        <select value={projectId} onChange={(event) => setProjectId(event.target.value)} className="h-10 rounded-xl border border-[#e1e4eb] bg-white px-3 text-sm">
          <option value="">Select project</option>
          {projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}
        </select>
      </div>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <section className="grid gap-4 lg:grid-cols-3">
        {columns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.status)
          return (
            <div
              key={column.status}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => dropTask(event, column.status)}
              className="min-h-[520px] rounded-2xl border border-[#e9ecf2] bg-[#f4f5f8] p-3"
            >
              <div className="mb-3 flex items-center gap-2 px-1 py-2">
                <span className={`h-2 w-2 rounded-full ${column.color}`} />
                <h2 className="text-sm font-semibold text-[#3b4151]">{column.label}</h2>
                <span className="ml-auto grid h-6 min-w-6 place-items-center rounded-full bg-white px-1 text-xs text-[#969baa]">{columnTasks.length}</span>
              </div>
              <div className="space-y-3">
                {columnTasks.map((task) => {
                  const assignee = profileMap.get(task.assignee_id)
                  return (
                    <article
                      key={task.id}
                      draggable
                      onDragStart={(event) => event.dataTransfer.setData('text/plain', task.id)}
                      className="cursor-grab rounded-xl border border-[#e8eaf0] bg-white p-4 shadow-sm active:cursor-grabbing"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm font-semibold leading-5 text-[#303645]">{task.title}</h3>
                        <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${
                          task.priority === 'Urgent' ? 'bg-red-50 text-red-600'
                            : task.priority === 'High' ? 'bg-orange-50 text-orange-600'
                              : 'bg-[#f0effc] text-[#6257cd]'
                        }`}>{task.priority}</span>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="grid h-7 w-7 place-items-center rounded-full bg-[#dfe4fb] text-[10px] font-bold text-[#5d65a9]">
                          {(assignee?.full_name || assignee?.email || 'U').slice(0, 2).toUpperCase()}
                        </div>
                        {task.due_date && <span className="text-[11px] text-[#969baa]">{new Date(`${task.due_date}T00:00:00`).toLocaleDateString()}</span>}
                      </div>
                    </article>
                  )
                })}
                {columnTasks.length === 0 && <div className="grid h-28 place-items-center rounded-xl border border-dashed border-[#dfe2e9] text-xs text-[#a0a5b2]">Drop tasks here</div>}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}

function ChatPage({ session }) {
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState('')
  const [messages, setMessages] = useState([])
  const [profiles, setProfiles] = useState([])
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [editingMessageId, setEditingMessageId] = useState(null)
  const [editingText, setEditingText] = useState('')

  useEffect(() => {
    const load = async () => {
      const [projectResult, profileResult] = await Promise.all([
        supabase.from('projects').select('id,title').order('title'),
        supabase.from('profiles').select('id,email,full_name'),
      ])
      setProjects(projectResult.data || [])
      setProfiles(profileResult.data || [])
      if (projectResult.data?.length) setProjectId((current) => current || projectResult.data[0].id)
    }
    load()
  }, [])

  useEffect(() => {
    if (!projectId) return
    const loadMessages = async () => {
      const { data, error: messageError } = await supabase
        .from('messages')
        .select('*')
        .eq('project_id', projectId)
        .order('created_at', { ascending: true })
        .limit(200)
      if (messageError) setError(messageError.message)
      else setMessages(data || [])
    }
    loadMessages()
    const channel = supabase.channel(`chat-live-${projectId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `project_id=eq.${projectId}` }, (payload) => {
        setMessages((current) => current.some((message) => message.id === payload.new.id) ? current : [...current, payload.new])
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'messages', filter: `project_id=eq.${projectId}` }, (payload) => {
        setMessages((current) =>
          current.map((message) =>
            message.id === payload.new.id ? payload.new : message,
          ),
        )
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages', filter: `project_id=eq.${projectId}` }, (payload) => {
        setMessages((current) =>
          current.filter((message) => message.id !== payload.old.id),
        )
      })
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [projectId])

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!text.trim() || !projectId) return
    setError('')
    const { error: sendError } = await supabase.from('messages').insert({
      project_id: projectId,
      sender_id: session.user.id,
      content: text.trim(),
    })
    if (sendError) setError(sendError.message)
    else setText('')
  }

  const startEditing = (message) => {
    setEditingMessageId(message.id)
    setEditingText(message.content)
  }

  const cancelEditing = () => {
    setEditingMessageId(null)
    setEditingText('')
  }

  const saveEditedMessage = async (messageId) => {
    const content = editingText.trim()
    if (!content) {
      setError('A message cannot be empty.')
      return
    }

    setError('')
    const updatedAt = new Date().toISOString()
    const { data, error: updateError } = await supabase
      .from('messages')
      .update({
        content,
        updated_at: updatedAt,
      })
      .eq('id', messageId)
      .eq('sender_id', session.user.id)
      .select('*')
      .single()

    if (updateError) {
      console.error('Failed to edit message:', updateError)
      setError(updateError.message)
      return
    }

    setMessages((current) =>
      current.map((message) =>
        message.id === messageId ? data : message,
      ),
    )
    cancelEditing()
  }

  const deleteMessage = async (message) => {
    if (!window.confirm('Delete this message?')) return

    setError('')
    const { error: deleteError } = await supabase
      .from('messages')
      .delete()
      .eq('id', message.id)
      .eq('sender_id', session.user.id)

    if (deleteError) {
      console.error('Failed to delete message:', deleteError)
      setError(deleteError.message)
      return
    }

    setMessages((current) =>
      current.filter((item) => item.id !== message.id),
    )
  }

  const profileMap = new Map(profiles.map((profile) => [profile.id, profile]))

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-[#969baa]">Workspace / Chat</p><h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Team Chat</h1></div>
        <select value={projectId} onChange={(event) => setProjectId(event.target.value)} className="h-10 rounded-xl border border-[#e1e4eb] bg-white px-3 text-sm">
          <option value="">Select project</option>
          {projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}
        </select>
      </div>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <section className="flex h-[620px] flex-col overflow-hidden rounded-2xl border border-[#eceef3] bg-white">
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-7">
          {messages.map((message) => {
            const profile = profileMap.get(message.sender_id)
            const name = profile?.full_name || profile?.email || 'Project member'
            const ownMessage = message.sender_id === session.user.id
            return (
              <div key={message.id} className={`group flex gap-3 ${ownMessage ? 'flex-row-reverse' : ''}`}>
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#dfe4fb] text-[11px] font-bold text-[#5d65a9]">{name.slice(0, 2).toUpperCase()}</div>
                <div className={`max-w-[75%] ${ownMessage ? 'text-right' : ''}`}>
                  <div className="mb-1 flex items-center gap-2 text-[11px] text-[#969baa]"><span className="font-semibold text-[#626879]">{ownMessage ? 'You' : name}</span><span>{new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></div>
                  {editingMessageId === message.id ? (
                    <div className="min-w-[260px] rounded-2xl bg-[#f3f4f8] p-3 text-left">
                      <input
                        autoFocus
                        value={editingText}
                        onChange={(event) => setEditingText(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === 'Escape') cancelEditing()
                          if (event.key === 'Enter') saveEditedMessage(message.id)
                        }}
                        className="h-10 w-full rounded-xl border border-[#dfe2e9] bg-white px-3 text-sm outline-none focus:border-[#8175e8]"
                      />
                      <div className="mt-2 flex justify-end gap-2">
                        <button type="button" onClick={cancelEditing} className="h-8 rounded-lg px-3 text-xs font-semibold text-[#73798a] hover:bg-white">Cancel</button>
                        <button type="button" onClick={() => saveEditedMessage(message.id)} className="h-8 rounded-lg bg-[#7065df] px-3 text-xs font-semibold text-white">Save</button>
                      </div>
                    </div>
                  ) : (
                    <div className={`inline-flex items-end gap-2 ${ownMessage ? 'flex-row-reverse' : ''}`}>
                      <p className={`inline-block rounded-2xl px-4 py-3 text-left text-sm leading-5 ${ownMessage ? 'rounded-tr-md bg-[#7065df] text-white' : 'rounded-tl-md bg-[#f3f4f8] text-[#454b5a]'}`}>
                        {message.content}
                        {message.updated_at && <span className={`ml-2 text-[10px] ${ownMessage ? 'text-white/70' : 'text-[#969baa]'}`}>(edited)</span>}
                      </p>
                      {ownMessage && (
                        <div className="mb-2 flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                          <button type="button" onClick={() => startEditing(message)} aria-label="Edit message" className="grid h-7 w-7 place-items-center rounded-lg text-[#969baa] hover:bg-[#f3f4f8] hover:text-[#7065df]"><Edit3 size={13} /></button>
                          <button type="button" onClick={() => deleteMessage(message)} aria-label="Delete message" className="grid h-7 w-7 place-items-center rounded-lg text-[#969baa] hover:bg-red-50 hover:text-red-600"><Trash2 size={13} /></button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
          {messages.length === 0 && <div className="grid h-full place-items-center text-sm text-[#969baa]">Start the project conversation.</div>}
        </div>
        <form onSubmit={sendMessage} className="flex gap-3 border-t border-[#edf0f4] p-4">
          <input value={text} onChange={(event) => setText(event.target.value)} disabled={!projectId} placeholder="Write a message..." className="h-11 flex-1 rounded-xl border border-[#e1e4eb] px-4 text-sm outline-none focus:border-[#8175e8]" />
          <button type="submit" disabled={!text.trim() || !projectId} aria-label="Send message" className="grid h-11 w-11 place-items-center rounded-xl bg-[#7065df] text-white disabled:opacity-50"><Send size={18} /></button>
        </form>
      </section>
    </div>
  )
}

function NotificationsPage({ session, onUnreadChange }) {
  const [notifications, setNotifications] = useState([])
  const [error, setError] = useState('')
  const [markingAllRead, setMarkingAllRead] = useState(false)

  const loadNotifications = async () => {
    const { data, error: loadError } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
    if (loadError) setError(loadError.message)
    else {
      setNotifications(data || [])
      onUnreadChange((data || []).filter((item) => !item.read).length)
    }
  }

  useEffect(() => {
    loadNotifications()
    const channel = supabase.channel(`notifications-live-${session.user.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications', filter: `user_id=eq.${session.user.id}` }, loadNotifications)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [session.user.id])

  const markAsRead = async (notification) => {
    if (notification.read) return
    setError('')

    setNotifications((current) =>
      current.map((item) =>
        item.id === notification.id ? { ...item, read: true } : item,
      ),
    )
    onUnreadChange((current) => Math.max(0, current - 1))

    const { error: updateError } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', notification.id)
      .eq('user_id', session.user.id)
      .select('id')

    if (updateError) {
      console.error('Failed to mark notification as read:', updateError)
      setError(updateError.message)
      setNotifications((current) =>
        current.map((item) =>
          item.id === notification.id ? { ...item, read: false } : item,
        ),
      )
      onUnreadChange((current) => current + 1)
    }
  }

  const markAllRead = async () => {
    setError('')
    setMarkingAllRead(true)

    const previousNotifications = notifications
    setNotifications((current) =>
      current.map((notification) => ({ ...notification, read: true })),
    )
    onUnreadChange(0)

    try {
      const { data: authData, error: authError } = await supabase.auth.getUser()
      if (authError || !authData?.user) {
        console.error('Failed to authenticate before marking notifications as read:', authError)
        throw authError || new Error('You must be signed in.')
      }

      console.log('Marking notifications as read for user:', authData.user.id)

      const { data, error: updateError } = await supabase
        .from('notifications')
        .update({ read: true })
        .eq('user_id', authData.user.id)
        .eq('read', false)
        .select('id')

      if (updateError) {
        console.error('Failed to mark all notifications as read:', updateError)
        throw updateError
      }

      console.log('Notifications marked as read:', data)
      setNotifications((current) =>
        current.map((notification) => ({ ...notification, read: true })),
      )
      onUnreadChange(0)
    } catch (updateException) {
      console.error('Unexpected mark-all-as-read error:', updateException)
      setNotifications(previousNotifications)
      onUnreadChange(
        previousNotifications.filter((notification) => !notification.read).length,
      )
      setError(updateException?.message || 'Could not mark notifications as read.')
    } finally {
      setMarkingAllRead(false)
    }
  }

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div><p className="text-sm text-[#969baa]">Workspace / Notifications</p><h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Notifications</h1></div>
        <button
          type="button"
          onClick={markAllRead}
          disabled={markingAllRead}
          className="h-10 rounded-xl border border-[#e1e4eb] bg-white px-4 text-sm font-semibold text-[#626879] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {markingAllRead ? 'Marking read...' : 'Mark all as read'}
        </button>
      </div>
      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <section className="overflow-hidden rounded-2xl border border-[#eceef3] bg-white">
        {notifications.map((notification) => (
          <button
            type="button"
            key={notification.id}
            onClick={() => markAsRead(notification)}
            className={`flex w-full items-start gap-4 border-b border-[#edf0f4] px-5 py-5 text-left last:border-b-0 ${notification.read ? 'bg-white' : 'bg-[#fafaff]'}`}
          >
            <div className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${notification.read ? 'bg-[#dfe2e9]' : 'bg-[#7065df]'}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#303645]">{notification.title}</p>
              <p className="mt-1 text-sm text-[#7d8494]">{notification.message}</p>
              <p className="mt-2 text-[11px] text-[#a0a5b2]">{new Date(notification.created_at).toLocaleString()}</p>
            </div>
            {!notification.read && <span className="mt-1 rounded-full bg-[#f0effc] px-2 py-1 text-[10px] font-semibold text-[#6257cd]">Unread</span>}
          </button>
        ))}
        {notifications.length === 0 && <div className="grid min-h-72 place-items-center text-sm text-[#969baa]">You’re all caught up.</div>}
      </section>
    </div>
  )
}

function AnalyticsPage() {
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const [projectResult, taskResult, memberResult] = await Promise.all([
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('tasks').select('*'),
        supabase.from('project_members').select('user_id'),
      ])
      setProjects(projectResult.data || [])
      setTasks(taskResult.data || [])
      setMembers(memberResult.data || [])
      setLoading(false)
    }
    load()
  }, [])

  const completedTasks = tasks.filter((task) => task.status === 'Completed').length
  const completionRate = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const overdueTasks = tasks.filter((task) => task.status !== 'Completed' && task.due_date && new Date(`${task.due_date}T00:00:00`) < today).length
  const activeMembers = new Set(members.map((member) => member.user_id)).size

  const weeklyData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))
    const label = date.toLocaleDateString('en-US', { weekday: 'short' })
    const key = date.toISOString().slice(0, 10)
    const count = tasks.filter((task) => task.status === 'Completed' && task.created_at?.slice(0, 10) === key).length
    return { day: label, completed: count }
  })

  const cards = [
    { label: 'Tasks Completed', value: completedTasks, icon: CheckCircle2, color: 'bg-[#edf8f4] text-[#58a58e]' },
    { label: 'Completion Rate', value: `${completionRate}%`, icon: Target, color: 'bg-[#f0effc] text-[#7065df]' },
    { label: 'Overdue Tasks', value: overdueTasks, icon: CalendarDays, color: 'bg-[#fff1ed] text-[#d47a68]' },
    { label: 'Active Members', value: activeMembers, icon: Users, color: 'bg-[#edf3fb] text-[#628bb8]' },
  ]

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6"><p className="text-sm text-[#969baa]">Workspace / Analytics</p><h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Project Analytics</h1></div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-[#eceef3] bg-white p-5">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}><Icon size={19} /></div>
            <p className="mt-5 text-sm font-medium text-[#858b9b]">{label}</p>
            <p className="mt-1 text-[28px] font-semibold leading-none text-[#252b3b]">{loading ? '—' : value}</p>
          </div>
        ))}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <div className="rounded-2xl border border-[#eceef3] bg-white p-5 sm:p-6">
          <h2 className="text-base font-semibold text-[#272d3c]">Weekly task completion</h2>
          <p className="mt-1 text-xs text-[#9aa0ae]">Completed tasks over the last 7 days</p>
          <div className="mt-7 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f4" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9ba0ae', fontSize: 12 }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: '#9ba0ae', fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="completed" stroke="#7065df" strokeWidth={3} dot={{ fill: '#7065df', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#eceef3] bg-white p-5 sm:p-6">
          <h2 className="text-base font-semibold text-[#272d3c]">Project progress</h2>
          <p className="mt-1 text-xs text-[#9aa0ae]">Current completion breakdown</p>
          <div className="mt-6 space-y-5">
            {projects.slice(0, 6).map((project) => (
              <div key={project.id}>
                <div className="mb-2 flex justify-between text-xs"><span className="font-semibold text-[#555d6f]">{project.title}</span><span className="text-[#969baa]">{project.progress || 0}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-[#eff1f5]"><div className="h-full rounded-full bg-[#7065df]" style={{ width: `${project.progress || 0}%` }} /></div>
              </div>
            ))}
            {projects.length === 0 && <p className="py-16 text-center text-sm text-[#969baa]">No project data yet.</p>}
          </div>
        </div>
      </section>
    </div>
  )
}

function SettingsPage({ session }) {
  const [profile, setProfile] = useState({ full_name: '', avatar_url: '', email: '' })
  const [role, setRole] = useState('Member')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      const { data, error: profileError } = await supabase
        .from('profiles')
        .select('full_name,email,avatar_url')
        .eq('id', session.user.id)
        .single()
      if (profileError) {
        setProfile({
          full_name: session.user.user_metadata?.full_name || '',
          avatar_url: '',
          email: session.user.email || '',
        })
      } else setProfile(data || {})

      const { data: membership } = await supabase
        .from('project_members')
        .select('role')
        .eq('user_id', session.user.id)
        .limit(1)
        .maybeSingle()
      setRole(membership?.role || 'Member')
    }
    load()
  }, [session.user.id])

  const saveProfile = async (event) => {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ full_name: profile.full_name, avatar_url: profile.avatar_url || null })
      .eq('id', session.user.id)
    if (updateError) setError(updateError.message)
    else {
      await supabase.auth.updateUser({ data: { full_name: profile.full_name, avatar_url: profile.avatar_url || null } })
      setMessage('Profile updated successfully.')
    }
    setSaving(false)
  }

  return (
    <div className="p-4 sm:p-7 lg:p-8">
      <div className="mb-6"><p className="text-sm text-[#969baa]">Workspace / Profile & Settings</p><h1 className="mt-1 text-[28px] font-semibold tracking-tight text-[#202637]">Profile & Settings</h1></div>
      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <form onSubmit={saveProfile} className="rounded-2xl border border-[#eceef3] bg-white p-5 sm:p-6">
          {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          {message && <p className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}
          <div className="flex items-center gap-4">
            {profile.avatar_url ? <img src={profile.avatar_url} alt="" className="h-16 w-16 rounded-full object-cover" /> : <div className="grid h-16 w-16 place-items-center rounded-full bg-[#dfe4fb] text-lg font-bold text-[#5d65a9]">{(profile.full_name || 'User').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</div>}
            <div><h2 className="text-base font-semibold text-[#303645]">Profile details</h2><p className="mt-1 text-xs text-[#969baa]">{profile.email}</p></div>
          </div>
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-medium">Full name<input required value={profile.full_name} onChange={(event) => setProfile({ ...profile, full_name: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
            <label className="block text-sm font-medium">Avatar URL<input type="url" value={profile.avatar_url || ''} onChange={(event) => setProfile({ ...profile, avatar_url: event.target.value })} placeholder="https://..." className="mt-2 h-11 w-full rounded-xl border border-[#dde0e8] px-3 text-sm" /></label>
          </div>
          <button type="submit" disabled={saving} className="mt-6 h-11 rounded-xl bg-[#7065df] px-5 text-sm font-semibold text-white disabled:opacity-50">{saving ? 'Saving...' : 'Save changes'}</button>
        </form>
        <aside className="h-fit rounded-2xl border border-[#eceef3] bg-white p-5">
          <p className="text-xs font-medium text-[#969baa]">Current role</p>
          <div className="mt-3 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#f0effc] text-[#7065df]"><Users size={18} /></div><div><p className="text-sm font-semibold text-[#303645]">{role}</p><p className="mt-1 text-xs text-[#969baa]">Workspace permission</p></div></div>
        </aside>
      </div>
    </div>
  )
}

function AppLayout({ session }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [notificationMenuOpen, setNotificationMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [recentNotifications, setRecentNotifications] = useState([])
  const [headerProfile, setHeaderProfile] = useState({
    full_name: session?.user?.user_metadata?.full_name || '',
    email: session?.user?.email || '',
    avatar_url: session?.user?.user_metadata?.avatar_url || '',
  })
  const [avatarUploading, setAvatarUploading] = useState(false)
  const [headerError, setHeaderError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!sidebarOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [sidebarOpen])

  useEffect(() => {
    const loadUnread = async () => {
      const { data, error } = await supabase
        .from('notifications')
        .select('id,title,message,created_at,read', { count: 'exact' })
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })
        .limit(5)
      if (error) {
        console.error('Failed to load header notifications:', error)
        setHeaderError(error.message)
        return
      }
      setRecentNotifications(data || [])
      const unreadCountResult = await supabase
        .from('notifications')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', session.user.id)
        .eq('read', false)
      setUnreadCount(unreadCountResult.count || 0)
    }
    loadUnread()
    const channel = supabase.channel(`sidebar-notifications-${session.user.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications', filter: `user_id=eq.${session.user.id}` }, loadUnread)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [session.user.id])

  useEffect(() => {
    const loadProfile = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('full_name,email,avatar_url')
        .eq('id', session.user.id)
        .single()
      if (error) {
        console.error('Failed to load header profile:', error)
        setHeaderError(error.message)
        return
      }
      if (data) setHeaderProfile(data)
    }
    loadProfile()
  }, [session.user.id])

  useEffect(() => {
    const closeMenus = (event) => {
      if (!event.target.closest('[data-header-menu]')) {
        setNotificationMenuOpen(false)
        setProfileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', closeMenus)
    return () => document.removeEventListener('mousedown', closeMenus)
  }, [])

  const initials = (headerProfile.full_name || headerProfile.email || 'User')
    .split(/[\s@]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const uploadAvatar = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setAvatarUploading(true)
    setHeaderError('')

    try {
      if (!file.type.startsWith('image/')) throw new Error('Please select an image file.')

      const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
      const path = `${session.user.id}/${Date.now()}.${extension}`
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(path, file, { cacheControl: '3600', upsert: true })
      if (uploadError) throw uploadError

      const { data: publicData } = supabase.storage
        .from('avatars')
        .getPublicUrl(path)
      const avatarUrl = publicData.publicUrl

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: avatarUrl })
        .eq('id', session.user.id)
      if (updateError) throw updateError

      await supabase.auth.updateUser({
        data: { avatar_url: avatarUrl },
      })

      setHeaderProfile((current) => ({ ...current, avatar_url: avatarUrl }))
      console.log('Profile avatar uploaded:', avatarUrl)
    } catch (uploadException) {
      console.error('Failed to upload profile avatar:', uploadException)
      setHeaderError(uploadException?.message || 'Could not upload profile photo.')
    } finally {
      setAvatarUploading(false)
      event.target.value = ''
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Failed to sign out:', error)
      setHeaderError(error.message)
      return
    }
    navigate('/auth', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#f7f8fb]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} session={session} unreadCount={unreadCount} />
      <main className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center border-b border-[#eaecf2] bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-8">
          <button
            type="button"
            aria-label="Open sidebar"
            onClick={() => setSidebarOpen(true)}
            className="mr-3 grid h-10 w-10 place-items-center rounded-xl border border-[#e7e9ef] lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="relative hidden w-full max-w-[390px] md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaaeba]" size={17} />
            <input
              type="search"
              placeholder="Search workspace..."
              className="h-10 w-full rounded-xl border border-transparent bg-[#f5f6f9] pl-10 pr-4 text-sm outline-none focus:border-[#dfe1ea] focus:bg-white"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            {headerError && <span className="hidden max-w-48 truncate text-xs text-red-600 sm:block" title={headerError}>{headerError}</span>}
            <div className="relative" data-header-menu>
              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationMenuOpen}
                onClick={() => {
                  setNotificationMenuOpen((current) => !current)
                  setProfileMenuOpen(false)
                }}
                className="relative grid h-10 w-10 place-items-center rounded-xl text-[#747a8a] hover:bg-[#f5f6f9]"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute right-[8px] top-[7px] h-2.5 w-2.5 rounded-full border-2 border-white bg-[#7065df]" />
                )}
              </button>
              {notificationMenuOpen && (
                <div className="absolute right-0 top-12 z-50 w-[340px] overflow-hidden rounded-2xl border border-[#e7e9ef] bg-white shadow-[0_16px_40px_rgba(36,42,66,.16)]">
                  <div className="flex items-center justify-between border-b border-[#edf0f4] px-4 py-3">
                    <p className="text-sm font-semibold text-[#303645]">Notifications</p>
                    {unreadCount > 0 && <span className="rounded-full bg-[#f0effc] px-2 py-1 text-[10px] font-semibold text-[#6257cd]">{unreadCount} unread</span>}
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {recentNotifications.map((notification) => (
                      <button
                        type="button"
                        key={notification.id}
                        onClick={() => {
                          setNotificationMenuOpen(false)
                          navigate('/notifications')
                        }}
                        className={`flex w-full gap-3 border-b border-[#f0f1f5] px-4 py-3 text-left last:border-b-0 ${notification.read ? 'bg-white' : 'bg-[#fafaff]'}`}
                      >
                        <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${notification.read ? 'bg-[#dfe2e9]' : 'bg-[#7065df]'}`} />
                        <div className="min-w-0"><p className="truncate text-sm font-semibold text-[#303645]">{notification.title}</p><p className="mt-1 line-clamp-2 text-xs leading-5 text-[#7d8494]">{notification.message}</p></div>
                      </button>
                    ))}
                    {recentNotifications.length === 0 && <p className="px-4 py-8 text-center text-sm text-[#969baa]">No notifications yet.</p>}
                  </div>
                  <button type="button" onClick={() => { setNotificationMenuOpen(false); navigate('/notifications') }} className="h-11 w-full border-t border-[#edf0f4] text-xs font-semibold text-[#7065df] hover:bg-[#fafaff]">View all</button>
                </div>
              )}
            </div>

            <div className="relative" data-header-menu>
              <button
                type="button"
                aria-label="Open profile menu"
                aria-expanded={profileMenuOpen}
                onClick={() => {
                  setProfileMenuOpen((current) => !current)
                  setNotificationMenuOpen(false)
                }}
                className="grid h-10 w-10 overflow-hidden place-items-center rounded-full bg-[#dfe4fb] text-xs font-bold text-[#5d65a9]"
              >
                {headerProfile.avatar_url ? (
                  <img src={headerProfile.avatar_url} alt={headerProfile.full_name || 'Profile'} className="h-full w-full object-cover rounded-full" />
                ) : initials}
              </button>
              {profileMenuOpen && (
                <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-2xl border border-[#e7e9ef] bg-white p-2 shadow-[0_16px_40px_rgba(36,42,66,.16)]">
                  <div className="flex items-center gap-3 px-2 py-3">
                    <div className="grid h-11 w-11 shrink-0 overflow-hidden place-items-center rounded-full bg-[#dfe4fb] text-xs font-bold text-[#5d65a9]">
                      {headerProfile.avatar_url ? <img src={headerProfile.avatar_url} alt="" className="h-full w-full object-cover rounded-full" /> : initials}
                    </div>
                    <div className="min-w-0"><p className="truncate text-sm font-semibold text-[#303645]">{headerProfile.full_name || 'User'}</p><p className="truncate text-xs text-[#969baa]">{headerProfile.email}</p></div>
                  </div>
                  <label className="mx-1 mt-1 flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#f0effc] px-3 text-xs font-semibold text-[#6257cd] hover:bg-[#eae8fb]">
                    {avatarUploading ? 'Uploading...' : 'Upload / Change Profile Photo'}
                    <input type="file" accept="image/*" className="hidden" onChange={uploadAvatar} disabled={avatarUploading} />
                  </label>
                  <button type="button" onClick={signOut} className="mt-1 flex h-10 w-full items-center gap-2 rounded-xl px-3 text-sm font-medium text-red-600 hover:bg-red-50"><LogOut size={16} /> Logout / Sign Out</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/dashboard" element={<Dashboard session={session} />} />
          <Route path="/projects" element={<ProjectsPage session={session} />} />
          <Route path="/team" element={<TeamPage session={session} />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/kanban" element={<KanbanPage />} />
          <Route path="/chat" element={<ChatPage session={session} />} />
          <Route path="/notifications" element={<NotificationsPage session={session} onUnreadChange={setUnreadCount} />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/settings" element={<SettingsPage session={session} />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session)
        setLoading(false)
      }
    })

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) setSession(nextSession)
    })

    return () => {
      mounted = false
      data.subscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f7f8fb]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#dedfec] border-t-[#7065df]" />
      </div>
    )
  }

  return (
    <Routes>
      <Route
        path="/auth"
        element={session ? <Navigate to="/dashboard" replace /> : <AuthPage />}
      />
      {session ? (
        <Route path="/*" element={<AppLayout session={session} />} />
      ) : (
        <Route path="*" element={<Navigate to="/auth" replace />} />
      )}
    </Routes>
  )
}
