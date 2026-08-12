import { useState, useMemo } from 'react'
import { getEntriesForMonth, dateKey } from '../utils/storage'

const MONTH_NAMES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]
const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

// Score 1 (tranquilo) -> verde. Score 10 (alta ansiedad) -> coral.
function colorForScore(score) {
  if (score == null) return null
  const stops = [
    'var(--sage-500)',
    'var(--sage-300)',
    'var(--sage-100)',
    'var(--amber-200)',
    'var(--amber-400)',
    'var(--coral-200)',
    'var(--coral-400)',
  ]
  const idx = Math.min(stops.length - 1, Math.floor(((score - 1) / 9) * stops.length))
  return stops[idx]
}

export default function CalendarView({ onSelectDate }) {
  const [cursor, setCursor] = useState(new Date())
  const year = cursor.getFullYear()
  const month = cursor.getMonth()

  const entries = useMemo(() => getEntriesForMonth(year, month), [year, month, cursor])

  const grid = useMemo(() => {
    const firstDay = new Date(year, month, 1)
    // lunes = 0 ... domingo = 6
    const startOffset = (firstDay.getDay() + 6) % 7
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const cells = []
    for (let i = 0; i < startOffset; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))
    return cells
  }, [year, month])

  function changeMonth(delta) {
    setCursor(new Date(year, month + delta, 1))
  }

  const monthEntries = Object.values(entries)
  const avg = monthEntries.length
    ? Math.round(
        (monthEntries.reduce((sum, e) => sum + (e.score ?? 5), 0) / monthEntries.length) * 10
      ) / 10
    : null

  return (
    <div style={{ padding: '20px 18px 100px' }}>
      <div style={styles.header}>
        <button style={styles.navButton} onClick={() => changeMonth(-1)} aria-label="Mes anterior">
          ‹
        </button>
        <h2 style={{ textTransform: 'capitalize' }}>
          {MONTH_NAMES[month]} {year}
        </h2>
        <button style={styles.navButton} onClick={() => changeMonth(1)} aria-label="Mes siguiente">
          ›
        </button>
      </div>

      {avg != null && (
        <p style={styles.avgLine}>
          Promedio del mes: <strong>{avg}</strong> / 10 · {monthEntries.length} días registrados
        </p>
      )}

      <div style={styles.weekdayRow}>
        {WEEKDAYS.map((w) => (
          <span key={w} style={styles.weekday}>{w}</span>
        ))}
      </div>

      <div style={styles.grid}>
        {grid.map((date, i) => {
          if (!date) return <div key={`empty-${i}`} />
          const key = dateKey(date)
          const entry = entries[key]
          const color = entry ? colorForScore(entry.score) : null

          return (
            <button
              key={key}
              onClick={() => onSelectDate(date)}
              style={{
                ...styles.day,
                background: color || 'var(--surface)',
                color: color ? 'var(--text-main)' : 'var(--text-faint)',
                border: color ? 'none' : '1px solid var(--border)',
              }}
            >
              {date.getDate()}
              {entry?.migrana && <span style={styles.dot} />}
            </button>
          )
        })}
      </div>

      <div style={styles.legend}>
        <span>tranquilo</span>
        <div style={styles.legendBar} />
        <span>alta ansiedad</span>
      </div>
    </div>
  )
}

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  navButton: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-pill)',
    width: 36,
    height: 36,
    fontSize: 18,
    color: 'var(--text-soft)',
  },
  avgLine: {
    fontSize: 13,
    color: 'var(--text-soft)',
    marginBottom: 18,
  },
  weekdayRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    marginBottom: 6,
  },
  weekday: {
    textAlign: 'center',
    fontSize: 11,
    color: 'var(--text-faint)',
    fontWeight: 700,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: 6,
  },
  day: {
    position: 'relative',
    aspectRatio: '1',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
  },
  dot: {
    position: 'absolute',
    bottom: 4,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 5,
    height: 5,
    borderRadius: '50%',
    background: 'var(--coral-400)',
  },
  legend: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginTop: 20,
    fontSize: 11,
    color: 'var(--text-faint)',
  },
  legendBar: {
    flex: 1,
    height: 8,
    borderRadius: 'var(--radius-pill)',
    background:
      'linear-gradient(to right, var(--sage-500), var(--sage-100), var(--amber-200), var(--coral-400))',
  },
}
