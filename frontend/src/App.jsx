import { useEffect, useState } from 'react'
import './App.css'

const startingHandovers = [
  { initials: 'JL', name: 'Jordan Lee', role: 'Product designer', successor: 'Casey Williams', project: 'Website redesign', progress: 72, status: 'In progress', color: 'lavender' },
  { initials: 'SK', name: 'Sam Kim', role: 'Operations lead', successor: 'Alex Morgan', project: 'Office operations', progress: 48, status: 'In progress', color: 'peach' },
  { initials: 'RP', name: 'Riya Patel', role: 'Marketing intern', successor: 'Taylor Reed', project: 'Social media', progress: 90, status: 'Ready for review', color: 'blue' },
  { initials: 'MC', name: 'Mia Chen', role: 'Club president', successor: 'Jordan Park', project: 'Robotics club', progress: 35, status: 'In progress', color: 'green' },
]

const startingTasks = [
  { title: 'Finalize Q4 launch checklist', project: 'Website redesign', due: 'Today', done: false },
  { title: 'Share vendor contact details', project: 'Office operations', due: 'Tomorrow', done: false },
  { title: 'Document deployment steps', project: 'Website redesign', due: 'Dec 12', done: true },
]

function readSaved(key, fallback) {
  try {
    const saved = window.localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}
const navigation = [
  ['Overview', '▦'],
  ['My handovers', '↗'],
  ['Knowledge base', '▤'],
  ['People', '♧'],
]

function App() {
  const [active, setActive] = useState('Overview')
  const [selectedHandover, setSelectedHandover] = useState(null)
  const [handovers, setHandovers] = useState(() => readSaved('relay-handovers', startingHandovers))
  const [showCreate, setShowCreate] = useState(false)
  const [editingHandoverName, setEditingHandoverName] = useState(null)
  const [newHandover, setNewHandover] = useState({ name: '', role: '', project: '', successor: '', responsibilities: '', pending: '', dependencies: '', resources: '' })
  const [message, setMessage] = useState('')
  const [showGuideForm, setShowGuideForm] = useState(false)
  const [guideDraft, setGuideDraft] = useState({ title: '', category: '', details: '' })
  const [guides, setGuides] = useState(() => readSaved('relay-guides', []))
  const [tasks, setTasks] = useState(() => readSaved('relay-tasks', startingTasks))

  useEffect(() => { window.localStorage.setItem('relay-handovers', JSON.stringify(handovers)) }, [handovers])
  useEffect(() => { window.localStorage.setItem('relay-guides', JSON.stringify(guides)) }, [guides])
  useEffect(() => { window.localStorage.setItem('relay-tasks', JSON.stringify(tasks)) }, [tasks])

  function createHandover(event) {
    event.preventDefault()
    const name = newHandover.name.trim()
    if (!name) return
    const initials = name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    const handover = { initials, name, role: newHandover.role.trim() || 'Team member', successor: newHandover.successor.trim() || 'Not assigned', responsibilities: newHandover.responsibilities, pending: newHandover.pending, dependencies: newHandover.dependencies, resources: newHandover.resources, project: newHandover.project.trim() || 'New handover', progress: editingHandoverName && selectedHandover ? selectedHandover.progress : 0, status: editingHandoverName && selectedHandover ? selectedHandover.status : 'Getting started', color: 'green' }
    if (editingHandoverName) {
      setHandovers((items) => items.map((item) => item.name === editingHandoverName ? handover : item))
      setSelectedHandover(handover)
      setEditingHandoverName(null)
      setMessage('Handover updated.')
    } else {
      setHandovers((items) => [handover, ...items])
      setMessage('Handover created.')
    }
    setNewHandover({ name: '', role: '', project: '', successor: '', responsibilities: '', pending: '', dependencies: '', resources: '' })
    setShowCreate(false)
  }




  function editSelectedHandover() {
    if (!selectedHandover) return
    setNewHandover({ name: selectedHandover.name, role: selectedHandover.role || '', project: selectedHandover.project || '', successor: selectedHandover.successor === 'Not assigned' ? '' : selectedHandover.successor, responsibilities: selectedHandover.responsibilities || '', pending: selectedHandover.pending || '', dependencies: selectedHandover.dependencies || '', resources: selectedHandover.resources || '' })
    setEditingHandoverName(selectedHandover.name)
    setShowCreate(true)
  }

  function toggleTask(index) {
    setTasks((items) => items.map((task, i) => i === index ? { ...task, done: !task.done } : task))
  }
  function addGuide(event) {
    event.preventDefault()
    const title = guideDraft.title.trim()
    if (!title) return
    setGuides((items) => [{ ...guideDraft, title, id: Date.now() }, ...items])
    setGuideDraft({ title: '', category: '', details: '' })
    setShowGuideForm(false)
    setMessage('Guide added to your knowledge library.')
  }
  function showPage(page) {
    setActive(page)
    setMessage('')
  }

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <h2>relay<span>.</span></h2>
        <p className="label">WORKSPACE</p>
        <p className="workspace">🟣 Northstar Studio</p>
        <p className="label">MENU</p>
        {navigation.map(([label, icon]) => (
          <button key={label} className={active === label || (active === 'Handover details' && label === 'My handovers') ? 'active' : ''} onClick={() => showPage(label)}>
            {icon} &nbsp; {label}{label === 'My handovers' && <span className="menu-count">{handovers.length}</span>}
          </button>
        ))}
        <div className="user">🟠 &nbsp; Alex Morgan<br /><small>　 Workspace admin</small></div>
      </aside>

      <section className="content">
        <header>Workspace <span>/</span> {active === 'Handover details' ? 'My handovers / Details' : active} <b>AM</b></header>

        {active === 'Overview' && (
          <>
            <p className="eyebrow">MONDAY, DECEMBER 7, 2026</p>
            <h1>Good morning, Alex ✳</h1>
            <p className="muted">Here’s what’s happening across your handovers.</p>
            <div className="stats">
              <article><small>Active handovers</small><strong>{String(handovers.length).padStart(2, '0')}</strong><p>Across your workspace</p></article>
              <article><small>Tasks to complete</small><strong>06</strong><p>2 due soon</p></article>
              <article><small>Knowledge captured</small><strong>78%</strong><div className="bar"><i /></div></article>
              <article><small>Needs attention</small><strong>03</strong><p>Missing key information</p></article>
            </div>
            <div className="columns">
              <article className="card">
                <div className="section-title"><div><h3>Active handovers</h3><p className="muted">Keep track of transitions in progress.</p></div><button className="link-button" onClick={() => showPage('My handovers')}>View all →</button></div>
                {handovers.slice(0, 3).map((person) => <div className="person" key={person.name}><b className={person.color}>{person.initials}</b><span><strong>{person.name}</strong><small>{person.role} → {person.successor}</small></span><em>{person.project}</em><label>{person.progress}%</label></div>)}
              </article>
              <article className="card gaps">
                <h3>Missing information <span>3</span></h3>
                <p className="muted">A quick nudge can keep things moving.</p>
                <p>⚠ &nbsp; Account access details<small>Jordan Lee · Website redesign</small></p>
                <p>▤ &nbsp; Weekly reporting process<small>Sam Kim · Office operations</small></p>
                <p>♧ &nbsp; Key stakeholder list<small>Riya Patel · Social media</small></p>
              </article>
            </div>
            <article className="card tasks"><h3>Your next steps</h3><p className="muted">A few things to wrap up this week.</p>{tasks.map((task, index) => <div className={`task-entry ${task.done ? 'is-done' : ''}`} key={task.title}><button className={`task-toggle ${task.done ? 'checked' : ''}`} onClick={() => toggleTask(index)} aria-label={task.done ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}>{task.done ? '✓' : '○'}</button><span className="task-title">{task.title}<small>{task.project}</small></span><time>{task.due}</time></div>)}</article>
          </>
        )}

        {active === 'My handovers' && (
          <>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <div className="page-heading"><div><h1>My handovers</h1><p className="muted">Track transitions, owners, and progress in one place.</p></div><button className="primary-button" onClick={() => setShowCreate(true)}>＋ Create handover</button></div>
            <div className="handover-summary"><span><strong>{handovers.length}</strong> total handovers</span><span><i className="summary-dot purple-dot"/> {handovers.filter((item) => item.status === 'In progress' || item.status === 'Getting started').length} in progress</span><span><i className="summary-dot green-dot"/> {handovers.filter((item) => item.status === 'Ready for review').length} ready for review</span></div>
            <article className="card handover-page-card"><div className="section-title"><div><h3>All handovers</h3><p className="muted">Select a handover to review its progress.</p></div><span className="total-pill">{handovers.length} handovers</span></div>
              <div className="handover-table-head"><span>PERSON</span><span>PROJECT</span><span>PROGRESS</span><span>STATUS</span></div>
              {handovers.map((person) => <button className="handover-table-row" key={person.name} onClick={() => { setSelectedHandover(person); setActive('Handover details') }}><span className="table-person"><b className={person.color}>{person.initials}</b><span><strong>{person.name}</strong><small>{person.role} → {person.successor}</small></span></span><span className="table-project">{person.project}</span><span className="table-progress"><span className="bar"><i style={{ width: `${person.progress}%` }} /></span><small>{person.progress}%</small></span><span><em className={`status-pill ${person.status === 'Ready for review' ? 'status-ready' : ''}`}><i />{person.status}</em></span></button>)}
            </article>
          </>
        )}


        {active === 'Handover details' && selectedHandover && <section className="detail-page"><div className="detail-actions"><button className="back-button" onClick={() => { setActive('My handovers'); setSelectedHandover(null) }}>← Back to handovers</button><button className="edit-button" onClick={editSelectedHandover}>Edit handover</button></div><p className="eyebrow">HANDOVER DETAILS</p><div className="detail-hero"><span className={`person-avatar ${selectedHandover.color}`}>{selectedHandover.initials}</span><div><h1>{selectedHandover.project}</h1><p className="muted">{selectedHandover.name} · {selectedHandover.role} → {selectedHandover.successor}</p></div><span className="total-pill">{selectedHandover.progress}% complete</span></div><div className="bar detail-progress"><i style={{ width: `${selectedHandover.progress}%` }} /></div>{selectedHandover.successor === 'Not assigned' && <div className="detail-warning">⚠ Successor not assigned yet. Add the next owner to complete this handover.</div>}<div className="detail-grid"><article className="card"><h3>Responsibilities</h3><p className="muted">Work and ownership to transfer.</p><p className="detail-notes">{selectedHandover.responsibilities || `Primary role: ${selectedHandover.role}`}</p></article><article className="card"><h3>Pending activities</h3><p className="muted">Tasks that still need attention.</p><p className="detail-notes">{selectedHandover.pending || "No pending activities added."}</p></article><article className="card"><h3>Dependencies & contacts</h3><p className="muted">People or approvals needed to continue.</p><p className="detail-notes">{selectedHandover.dependencies || "Confirm successor access; review stakeholder contacts; check approvals."}</p></article><article className="card"><h3>Essential resources</h3><p className="muted">Guides available in your knowledge base.</p>{selectedHandover.resources ? <p className="detail-notes">{selectedHandover.resources}</p> : guides.length ? guides.map((guide) => <div className="detail-task" key={guide.id}><span>{guide.title}</span><small>{guide.category || 'Team guide'}</small></div>) : <p className="detail-empty">No resources added yet.</p>}</article></div></section>}
        {active === 'Knowledge base' && <section className="simple-page"><p className="eyebrow">TEAM RESOURCES</p><div className="page-heading"><div><h1>Knowledge base</h1><p className="muted">Shared guides, processes, and essential resources for your team.</p></div><button className="primary-button" onClick={() => setShowGuideForm(true)}>＋ Add a guide</button></div><article className="card guide-library"><h3>Knowledge library</h3><p className="muted">{guides.length ? `${guides.length} team guide${guides.length === 1 ? '' : 's'}` : 'Your team’s handover documents will be organized here.'}</p>{guides.length === 0 ? <div className="guide-empty"><strong>No guides yet</strong><span>Add a process or resource your team will need.</span></div> : guides.map((guide) => <div className="guide-item" key={guide.id}><strong>{guide.title}</strong><small>{guide.category || 'Team guide'}</small><p>{guide.details}</p></div>)}</article></section>}

        {active === 'People' && <section className="simple-page"><p className="eyebrow">WORKSPACE DIRECTORY</p><h1>People</h1><p className="muted">People involved in your team’s handovers.</p><article className="card"><div className="person"><b className="lavender">AM</b><span><strong>Alex Morgan</strong><small>Workspace admin</small></span></div>{handovers.map((person) => <div className="person" key={person.name}><b className={person.color}>{person.initials}</b><span><strong>{person.name}</strong><small>{person.role}</small></span><em>{person.project}</em></div>)}</article></section>}
      {showGuideForm && <div className="modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) setShowGuideForm(false) }}><form className="create-modal" onSubmit={addGuide}><button type="button" className="modal-close" onClick={() => setShowGuideForm(false)} aria-label="Close">×</button><p className="eyebrow">TEAM RESOURCE</p><h2>Add a guide</h2><p className="muted">Save a useful process or resource for your team.</p><label>Guide title<input autoFocus value={guideDraft.title} onChange={(event) => setGuideDraft({ ...guideDraft, title: event.target.value })} placeholder="e.g. Weekly reporting process" required /></label><label>Category<input value={guideDraft.category} onChange={(event) => setGuideDraft({ ...guideDraft, category: event.target.value })} placeholder="e.g. Operations" /></label><label>Notes<textarea value={guideDraft.details} onChange={(event) => setGuideDraft({ ...guideDraft, details: event.target.value })} placeholder="Add steps, links, or details to remember" rows="4" /></label><div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setShowGuideForm(false)}>Cancel</button><button type="submit" className="primary-button">Save guide</button></div></form></div>}

        {message && <div className="inline-message" role="status">{message}<button onClick={() => setMessage('')} aria-label="Dismiss">×</button></div>}
      </section>

      {showCreate && <div className="modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) { setShowCreate(false); setEditingHandoverName(null) } }}><form className="create-modal" onSubmit={createHandover}><button type="button" className="modal-close" onClick={() => { setShowCreate(false); setEditingHandoverName(null) }} aria-label="Close">×</button><p className="eyebrow">NEW TRANSITION</p><h2>{editingHandoverName ? 'Edit handover' : 'Create a handover'}</h2><p className="muted">Start by adding the person and the work being transferred.</p><label>Person handing over<input autoFocus value={newHandover.name} onChange={(event) => setNewHandover({ ...newHandover, name: event.target.value })} placeholder="e.g. Jordan Lee" required /></label><label>Role<input value={newHandover.role} onChange={(event) => setNewHandover({ ...newHandover, role: event.target.value })} placeholder="e.g. Project coordinator" /></label><label>Project or responsibility<input value={newHandover.project} onChange={(event) => setNewHandover({ ...newHandover, project: event.target.value })} placeholder="e.g. Website redesign" /></label>
<label>Successor<input value={newHandover.successor} onChange={(event) => setNewHandover({ ...newHandover, successor: event.target.value })} placeholder="e.g. Casey Williams" /></label>
<label>Responsibilities<textarea value={newHandover.responsibilities} onChange={(event) => setNewHandover({ ...newHandover, responsibilities: event.target.value })} placeholder="One responsibility per line" rows="2" /></label>
<label>Pending activities<textarea value={newHandover.pending} onChange={(event) => setNewHandover({ ...newHandover, pending: event.target.value })} placeholder="One open task per line" rows="2" /></label>
<label>Dependencies and contacts<textarea value={newHandover.dependencies} onChange={(event) => setNewHandover({ ...newHandover, dependencies: event.target.value })} placeholder="People, approvals, or access needed" rows="2" /></label>
<label>Essential resources<textarea value={newHandover.resources} onChange={(event) => setNewHandover({ ...newHandover, resources: event.target.value })} placeholder="Links, documents, or locations" rows="2" /></label><div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setShowCreate(false)}>Cancel</button><button type="submit" className="primary-button">{editingHandoverName ? 'Save changes' : 'Create handover'}</button></div></form></div>}
    </main>
  )
}

export default App

