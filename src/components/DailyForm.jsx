import { useState, useEffect } from 'react'
import { getEntry, saveEntry, getActivities, addActivity, dateKey } from '../utils/storage'

const MEALS = [
  { key: 'desayuno', label: 'Desayuno' },
  { key: 'almuerzo', label: 'Almuerzo' },
  { key: 'merienda', label: 'Merienda' },
  { key: 'cena', label: 'Cena' },
]

const emptyEntry = {
  score: 5,
  meals: {},
  activities: [],
  siesta: false,
  migrana: false,
  dolorIntensidad: 5,
  notas: '',
}

export default function DailyForm({ date }) {
  const key = dateKey(date)
  const [entry, setEntry] = useState(emptyEntry)
  const [activities, setActivities] = useState(getActivities())
  const [addingActivity, setAddingActivity] = useState(false)
  const [newActivity, setNewActivity] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const existing = getEntry(key)
    setEntry(existing ? { ...emptyEntry, ...existing } : emptyEntry)
    setSaved(false)
  }, [key])

  function update(patch) {
    setEntry((prev) => ({ ...prev, ...patch }))
    setSaved(false)
  }

  function toggleMeal(mealKey) {
    update({ meals: { ...entry.meals, [mealKey]: !entry.meals[mealKey] } })
  }

  function toggleActivity(name) {
    const isOn = entry.activities.includes(name)
    update({
      activities: isOn
        ? entry.activities.filter((a) => a !== name)
        : [...entry.activities, name],
    })
  }

  function confirmNewActivity() {
    const name = newActivity.trim()
    if (name) {
      const updated = addActivity(name)
      setActivities(updated)
      update({ activities: [...entry.activities, name] })
    }
    setNewActivity('')
    setAddingActivity(false)
  }

  function handleSave() {
    saveEntry(key, entry)
    setSaved(true)
  }

  const dateLabel = date.toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div style={{ padding: '20px 18px 100px' }}>
      <h2 style={{ textTransform: 'capitalize', marginBottom: 2 }}>{dateLabel}</h2>
      <p style={{ color: 'var(--text-soft)', fontSize: 14, marginTop: 4, marginBottom: 22 }}>
        ¿Cómo estuvo el día?
      </p>

      <Section label="Intensidad de ansiedad">
        <Slider
          value={entry.score}
          onChange={(v) => update({ score: v })}
          leftLabel="tranquilo"
          rightLabel="alta"
        />
      </Section>

      <Section label="Comidas">
        <div style={styles.chipRow}>
          {MEALS.map((m) => (
            <Chip
              key={m.key}
              active={!!entry.meals[m.key]}
              onClick={() => toggleMeal(m.key)}
            >
              {m.label}
            </Chip>
          ))}
        </div>
      </Section>

      <Section label="Actividades">
        <div style={styles.chipRow}>
          {activities.map((a) => (
            <Chip key={a} active={entry.activities.includes(a)} onClick={() => toggleActivity(a)}>
              {a}
            </Chip>
          ))}
          <Chip active={entry.siesta} onClick={() => update({ siesta: !entry.siesta })}>
            Siesta
          </Chip>

          {!addingActivity && (
            <button style={styles.addChip} onClick={() => setAddingActivity(true)}>
              + Agregar
            </button>
          )}
        </div>

        {addingActivity && (
          <div style={styles.newActivityRow}>
            <input
              autoFocus
              value={newActivity}
              onChange={(e) => setNewActivity(e.target.value)}
              placeholder="Nombre de la actividad"
              style={styles.textInput}
              onKeyDown={(e) => e.key === 'Enter' && confirmNewActivity()}
            />
            <button style={styles.smallButton} onClick={confirmNewActivity}>
              Listo
            </button>
          </div>
        )}
      </Section>

      <Section label="¿Tuvo migraña hoy?">
        <label style={styles.checkboxRow}>
          <input
            type="checkbox"
            checked={entry.migrana}
            onChange={(e) => update({ migrana: e.target.checked })}
            style={{ width: 18, height: 18 }}
          />
          Sí, tuvo migraña
        </label>

        {entry.migrana && (
          <div style={{ marginTop: 12 }}>
            <Slider
              value={entry.dolorIntensidad}
              onChange={(v) => update({ dolorIntensidad: v })}
              leftLabel="leve"
              rightLabel="fuerte"
            />
          </div>
        )}
      </Section>

      <Section label="Notas">
        <textarea
          value={entry.notas}
          onChange={(e) => update({ notas: e.target.value })}
          placeholder="¿Algo que quiera anotar del día?"
          style={styles.textarea}
        />
      </Section>

      <button style={styles.saveButton} onClick={handleSave}>
        {saved ? 'Guardado ✓' : 'Guardar día'}
      </button>
    </div>
  )
}

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <p style={styles.sectionLabel}>{label}</p>
      {children}
    </div>
  )
}

function Slider({ value, onChange, leftLabel, rightLabel }) {
  return (
    <div>
      <input
        type="range"
        min={1}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--sage-500)' }}
      />
      <div style={styles.sliderLabels}>
        <span>{leftLabel}</span>
        <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{value}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  )
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        ...styles.chip,
        background: active ? 'var(--sage-100)' : 'var(--surface)',
        color: active ? 'var(--sage-700)' : 'var(--text-soft)',
        borderColor: active ? 'var(--sage-300)' : 'var(--border)',
      }}
    >
      {children}
    </button>
  )
}

const styles = {
  sectionLabel: {
    fontSize: 13,
    color: 'var(--text-soft)',
    marginBottom: 8,
    fontWeight: 600,
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    fontSize: 13,
    padding: '8px 14px',
    borderRadius: 'var(--radius-pill)',
    border: '1px solid var(--border)',
    fontWeight: 600,
  },
  addChip: {
    fontSize: 13,
    padding: '8px 14px',
    borderRadius: 'var(--radius-pill)',
    border: '1px dashed var(--border)',
    background: 'transparent',
    color: 'var(--text-soft)',
    fontWeight: 600,
  },
  newActivityRow: {
    display: 'flex',
    gap: 8,
    marginTop: 10,
  },
  textInput: {
    flex: 1,
    padding: '10px 12px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    fontSize: 14,
  },
  smallButton: {
    padding: '0 16px',
    borderRadius: 'var(--radius-md)',
    border: 'none',
    background: 'var(--sage-500)',
    color: '#fff',
    fontWeight: 600,
  },
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontSize: 14,
  },
  textarea: {
    width: '100%',
    minHeight: 70,
    padding: '12px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    fontSize: 14,
    resize: 'vertical',
  },
  sliderLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 12,
    color: 'var(--text-faint)',
    marginTop: 4,
  },
  saveButton: {
    position: 'fixed',
    bottom: 78,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 36px)',
    maxWidth: 444,
    padding: '14px',
    borderRadius: 'var(--radius-pill)',
    border: 'none',
    background: 'var(--sage-500)',
    color: '#fff',
    fontWeight: 700,
    fontSize: 15,
    boxShadow: 'var(--shadow-soft)',
  },
}
