import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'http://127.0.0.1:8000/api/tasks/'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('med')

  const fetchTasks = () => axios.get(API).then(r => setTasks(r.data))

  useEffect(() => { fetchTasks() }, [])

  const addTask = async () => {
    if (!title.trim()) return
    await axios.post(API, { title, done: false, priority })
    setTitle('')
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

  return (
    <div style={{ minHeight:'100vh', background:'#1a1030', color:'#f5f2ff', 
                  fontFamily:'sans-serif', display:'flex', justifyContent:'center', padding:'2rem 1rem' }}>
      <div style={{ width:'100%', maxWidth:520 }}>
        <h1 style={{ fontFamily:'Georgia,serif', fontSize:'2rem', color:'#e0d8ff', 
                     textAlign:'center', marginBottom:'0.5rem' }}>My Tasks</h1>
        <p style={{ textAlign:'center', color:'#c4b8f0', fontSize:13, marginBottom:'2rem' }}>
          {tasks.length} tasks · {tasks.filter(t=>t.done).length} done
        </p>

        <div style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(180,150,255,0.2)',
                      borderRadius:16, padding:'1rem', display:'flex', gap:8, marginBottom:'1.5rem' }}>
          <input value={title} onChange={e=>setTitle(e.target.value)}
            onKeyDown={e=>e.key==='Enter'&&addTask()}
            placeholder="Add a new task..."
            style={{ flex:1, background:'transparent', border:'none', outline:'none',
                     color:'#f5f2ff', fontSize:14 }} />
          <select value={priority} onChange={e=>setPriority(e.target.value)}
            style={{ background:'transparent', border:'none', color:'#c4b8f0', fontSize:12, cursor:'pointer' }}>
            <option value="high">High</option>
            <option value="med">Med</option>
            <option value="low">Low</option>
          </select>
          <button onClick={addTask}
            style={{ background:'#7c5fdc', color:'#fff', border:'none', borderRadius:10,
                     padding:'6px 14px', cursor:'pointer', fontSize:13 }}>+ Add</button>
        </div>

        {tasks.map(t => (
          <div key={t.id} style={{ background:'rgba(255,255,255,0.06)',
            border:'1px solid rgba(180,150,255,0.18)', borderRadius:14,
            padding:'12px 14px', display:'flex', alignItems:'center', gap:12, marginBottom:8,
            opacity: t.done ? 0.55 : 1 }}>
            <div onClick={()=>toggleDone(t)}
              style={{ width:22, height:22, borderRadius:'50%', cursor:'pointer', flexShrink:0,
                       border:'2px solid #7c5fdc', background: t.done ? '#7c5fdc' : 'transparent',
                       display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:12 }}>
              {t.done && '✓'}
            </div>
            <span style={{ flex:1, fontSize:14, textDecoration: t.done ? 'line-through' : 'none',
                           color: t.done ? '#c4b8f0' : '#f5f2ff' }}>{t.title}</span>
            <span style={{ fontSize:11, padding:'2px 9px', borderRadius:999, fontWeight:500,
                           background: t.priority==='high' ? 'rgba(248,113,113,0.15)' : 'rgba(196,168,255,0.15)',
                           color: t.priority==='high' ? '#f87171' : '#c4b8f0' }}>{t.priority}</span>
            <button onClick={()=>deleteTask(t.id)}
              style={{ background:'transparent', border:'none', color:'#c4b8f0', cursor:'pointer', fontSize:15 }}>✕</button>
          </div>
        ))}

        {tasks.length === 0 && (
          <p style={{ textAlign:'center', color:'#c4b8f0', marginTop:'3rem' }}>No tasks yet ✦</p>
        )}
      </div>
    </div>
  )
}