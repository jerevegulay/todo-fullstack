import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'http://127.0.0.1:8000/api/tasks/'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('med')
  const [editId, setEditId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [filter, setFilter] = useState('all')

  const fetchTasks = () => axios.get(API).then(r => setTasks(r.data))
  useEffect(() => { fetchTasks() }, [])

  const addTask = async () => {
    if (!title.trim()) return
    await axios.post(API, { title, description, done: false, priority })
    setTitle('')
    setDescription('')
    fetchTasks()
  }

  const toggleDone = async (task) => {
    await axios.put(`${API}${task.id}/`, { ...task, done: !task.done })
    fetchTasks()
  }

  const deleteTask = async (id) => {
    await axios.delete(`${API}${id}/`)
    fetchTasks()
  }

  const startEdit = (task) => {
    setEditId(task.id)
    setEditTitle(task.title)
    setEditDesc(task.description || '')
  }

  const saveEdit = async (task) => {
    await axios.put(`${API}${task.id}/`, {
      ...task,
      title: editTitle,
      description: editDesc,
    })
    setEditId(null)
    fetchTasks()
  }

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  })

  const visible = tasks.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  )

  const done = tasks.filter(t => t.done).length
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0

  const badgeStyle = {
    high: { background: 'rgba(248,113,113,0.25)', color: '#fca5a5' },
    med:  { background: 'rgba(196,168,255,0.25)', color: '#ddd6fe' },
    low:  { background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)' },
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#2e1065 0%,#4c1d95 30%,#6d28d9 60%,#8b5cf6 85%,#c4b5fd 100%)',
      fontFamily: "'Nunito', sans-serif",
      color: '#fff',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>

        {/* HERO */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>Good day!</div>
          <div style={{ fontSize: '2.4rem', fontWeight: 800, lineHeight: 1.15,
            background: 'linear-gradient(90deg,#fff 60%,#c4b5fd)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            My Tasks
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 6 }}>{today}</div>
        </div>

        {/* STATS */}
        <div style={{ display: 'flex', gap: 12, marginBottom: '2rem' }}>
          {[['Total', tasks.length], ['Done', done], ['Left', tasks.length - done]].map(([l, n]) => (
            <div key={l} style={{ flex: 1, background: 'rgba(255,255,255,0.13)',
              border: '1px solid rgba(255,255,255,0.22)', borderRadius: 20,
              padding: '14px 16px', textAlign: 'center', backdropFilter: 'blur(8px)' }}>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{n}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)',
                marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* PROGRESS */}
        <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 999,
          height: 6, marginBottom: '2rem', overflow: 'hidden' }}>
          <div style={{ height: '100%', borderRadius: 999, width: pct + '%',
            background: 'linear-gradient(90deg,#fff,#c4b5fd)', transition: 'width .4s' }} />
        </div>

        {/* FILTER PILLS */}
        <div style={{ display: 'flex', gap: 8, marginBottom: '1.5rem' }}>
          {['all','active','done'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '7px 20px', borderRadius: 999, fontSize: 12, fontWeight: 700,
              cursor: 'pointer', fontFamily: 'Nunito, sans-serif', letterSpacing: '0.3px',
              border: '1.5px solid rgba(255,255,255,0.3)', transition: 'all .2s',
              background: filter === f ? 'rgba(255,255,255,0.22)' : 'transparent',
              color: filter === f ? '#fff' : 'rgba(255,255,255,0.65)',
              borderColor: filter === f ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.3)',
            }}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
          ))}
        </div>

        {/* ADD CARD */}
        <div style={{ background: 'rgba(255,255,255,0.18)', border: '1.5px solid rgba(255,255,255,0.22)',
          borderRadius: 24, padding: '1.25rem', marginBottom: '1.5rem', backdropFilter: 'blur(12px)' }}>
          <input value={title} onChange={e => setTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            placeholder="Task title..."
            style={{ width: '100%', background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14,
              color: '#fff', fontFamily: 'Nunito,sans-serif', fontSize: 13,
              padding: '10px 14px', outline: 'none', marginBottom: 10 }} />
          <textarea value={description} onChange={e => setDescription(e.target.value)}
            placeholder="Description (optional)..."
            rows={2}
            style={{ width: '100%', background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14,
              color: '#fff', fontFamily: 'Nunito,sans-serif', fontSize: 13,
              padding: '10px 14px', outline: 'none', resize: 'none', marginBottom: 10 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <select value={priority} onChange={e => setPriority(e.target.value)}
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 12, color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: 600,
                fontFamily: 'Nunito,sans-serif', padding: '7px 10px', cursor: 'pointer', outline: 'none' }}>
              <option value="high" style={{background:'#4c1d95'}}>High</option>
              <option value="med" style={{background:'#4c1d95'}}>Med</option>
              <option value="low" style={{background:'#4c1d95'}}>Low</option>
            </select>
            <button onClick={addTask} style={{
              marginLeft: 'auto', background: 'rgba(255,255,255,0.92)', color: '#5b21b6',
              border: 'none', borderRadius: 14, padding: '9px 22px', fontSize: 13, fontWeight: 800,
              cursor: 'pointer', fontFamily: 'Nunito,sans-serif', letterSpacing: '0.3px' }}>
              + Add Task
            </button>
          </div>
        </div>

        {/* TASK LIST */}
        <div style={{ fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.6)', marginBottom: 10, paddingLeft: 4, fontWeight: 700 }}>
          {{ all: 'All tasks', active: 'Active tasks', done: 'Completed tasks' }[filter]}
        </div>

        {visible.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 0',
            color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>No tasks here yet ✦</div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visible.map(t => (
            <div key={t.id} style={{
              background: 'rgba(255,255,255,0.18)', border: '1.5px solid rgba(255,255,255,0.22)',
              borderRadius: 20, padding: '14px 16px', backdropFilter: 'blur(12px)',
              opacity: t.done ? 0.55 : 1 }}>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                {/* checkbox */}
                <div onClick={() => toggleDone(t)} style={{
                  width: 24, height: 24, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                  border: '2px solid rgba(255,255,255,0.6)', cursor: 'pointer',
                  background: t.done ? 'rgba(255,255,255,0.9)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12,
                  color: '#6d28d9', fontWeight: 800 }}>
                  {t.done && '✓'}
                </div>

                {/* content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', lineHeight: 1.3,
                    textDecoration: t.done ? 'line-through' : 'none',
                    wordBreak: 'break-word' }}>{t.title}</div>
                  {t.description && (
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 4,
                      lineHeight: 1.5, textDecoration: t.done ? 'line-through' : 'none',
                      wordBreak: 'break-word' }}>{t.description}</div>
                  )}
                </div>

                {/* right side */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <span style={{ fontSize: 10, padding: '3px 10px', borderRadius: 999,
                    fontWeight: 700, ...badgeStyle[t.priority] }}>
                    {t.priority.charAt(0).toUpperCase() + t.priority.slice(1)}
                  </span>
                  <button onClick={() => startEdit(t)} style={{
                    background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.65)',
                    cursor: 'pointer', fontSize: 14, padding: '3px 5px',
                    borderRadius: 8, fontFamily: 'inherit' }}>✎</button>
                  <button onClick={() => deleteTask(t.id)} style={{
                    background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.65)',
                    cursor: 'pointer', fontSize: 14, padding: '3px 5px',
                    borderRadius: 8, fontFamily: 'inherit' }}>✕</button>
                </div>
              </div>

              {/* EDIT FORM */}
              {editId === t.id && (
                <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <input value={editTitle} onChange={e => setEditTitle(e.target.value)}
                    placeholder="Task title..."
                    style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.35)',
                      borderRadius: 12, color: '#fff', fontFamily: 'Nunito,sans-serif',
                      fontSize: 13, padding: '8px 12px', outline: 'none', width: '100%' }} />
                  <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)}
                    placeholder="Description..."
                    rows={2}
                    style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.35)',
                      borderRadius: 12, color: '#fff', fontFamily: 'Nunito,sans-serif',
                      fontSize: 13, padding: '8px 12px', outline: 'none',
                      resize: 'none', width: '100%' }} />
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    <button onClick={() => setEditId(null)} style={{
                      background: 'rgba(255,255,255,0.12)', color: '#fff', border: 'none',
                      borderRadius: 10, padding: '6px 14px', fontSize: 12, fontWeight: 600,
                      cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>Cancel</button>
                    <button onClick={() => saveEdit(t)} style={{
                      background: 'rgba(255,255,255,0.9)', color: '#5b21b6', border: 'none',
                      borderRadius: 10, padding: '6px 16px', fontSize: 12, fontWeight: 800,
                      cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>Save</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}