import { useEffect, useMemo, useState } from 'react'

const MOCK_API_URL = '/patients.json'

export default function Patients() {
  const [patients, setPatients] = useState([])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [adding, setAdding] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(MOCK_API_URL)
        if (!res.ok) throw new Error('Failed to fetch patients')
        const data = await res.json()
        if (!cancelled) setPatients(data)
      } catch (e) {
        if (!cancelled) setError(e.message || 'Error loading patients')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return patients
    return patients.filter(p => p.name.toLowerCase().includes(q))
  }, [patients, query])

  function addPatient(newPatient) {
    const id = Math.max(0, ...patients.map(p => p.id || 0)) + 1
    const toAdd = { id, ...newPatient }
    setPatients(prev => [toAdd, ...prev])
  }

  return (
    <main className="container">
      <h1>Patients</h1>
      <div className="toolbar">
        <input className="input" placeholder="Search by name..." value={query} onChange={e => setQuery(e.target.value)} />
        <span className="spacer" />
        <button className="btn secondary" onClick={() => setAdding(true)}>Add New Patient</button>
      </div>
      {loading && <p className="muted">Loading patients...</p>}
      {error && <p className="muted">{error}</p>}
      {!loading && !error && (
        <section className="grid">
          {filtered.map(p => (
            <article key={p.id} className="card">
              <h3>{p.name}</h3>
              <div className="muted">Age: {p.age}</div>
              <div className="muted">Contact: {p.contact}</div>
              <div className="row">
                <span className="spacer" />
                <button className="btn" onClick={() => setSelected(p)}>View Details</button>
              </div>
            </article>
          ))}
        </section>
      )}

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <header>
              <h3>{selected.name}</h3>
              <button className="btn secondary" onClick={() => setSelected(null)}>Close</button>
            </header>
            <div className="content">
              <div><strong>Age:</strong> {selected.age}</div>
              <div><strong>Contact:</strong> {selected.contact}</div>
              {selected.address && <div><strong>Address:</strong> {selected.address}</div>}
              {selected.notes && <div><strong>Notes:</strong> {selected.notes}</div>}
            </div>
          </div>
        </div>
      )}

      {adding && (
        <AddPatientModal onClose={() => setAdding(false)} onSave={(p) => { addPatient(p); setAdding(false) }} />
      )}
    </main>
  )
}

function AddPatientModal({ onClose, onSave }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [contact, setContact] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')

  const isValid = name.trim() && age && contact.trim()

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <header>
          <h3>Add New Patient</h3>
          <button className="btn secondary" onClick={onClose}>Close</button>
        </header>
        <div className="content" style={{ gap: 12 }}>
          <input className="input" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
          <input className="input" placeholder="Age" type="number" value={age} onChange={e => setAge(e.target.value)} />
          <input className="input" placeholder="Contact" value={contact} onChange={e => setContact(e.target.value)} />
          <input className="input" placeholder="Address (optional)" value={address} onChange={e => setAddress(e.target.value)} />
          <input className="input" placeholder="Notes (optional)" value={notes} onChange={e => setNotes(e.target.value)} />
          <div className="row">
            <span className="spacer" />
            <button className="btn" disabled={!isValid} onClick={() => onSave({ name, age: Number(age), contact, address, notes })}>Save</button>
          </div>
        </div>
      </div>
    </div>
  )
}



