import { useMemo, useState } from 'react'
import { getEntriesForMonth } from '../utils/storage'

const MONTH_NAMES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

export default function Summary() {
  const [cursor] = useState(new Date())
  const year = cursor.getFullYear()
  const month = cursor.getMonth()

  const entries = useMemo(
    () => Object.values(getEntriesForMonth(year, month)),
    [year, month]
  )

  const stats = useMemo(() => {
    if (entries.length === 0) return null

    const avgScore =
      Math.round((entries.reduce((s, e) => s + (e.score ?? 5), 0) / entries.length) * 10) / 10

    const migranaDays = entries.filter((e) => e.migrana).length
    const activeDays = entries.filter((e) => e.activities?.length > 0).length
    const goodDays = entries.filter((e) => (e.score ?? 5) <= 4).length
    const toughDays = entries.filter((e) => (e.score ?? 5) >= 7).length

    return { avgScore, migranaDays, activeDays, goodDays, toughDays }
  }, [entries])

  return (
    <div style={{ padding: '20px 18px 100px' }}>
      <h2 style={{ marginBottom: 2, textTransform: 'capitalize' }}>
        Resumen de {MONTH_NAMES[month]}
      </h2>
      <p style={{ color: 'var(--text-soft)', fontSize: 14, marginTop: 4, marginBottom: 22 }}>
        Un vistazo rápido, útil para repasar antes de una charla o sesión.
      </p>

      {!stats ? (
        <p style={{ color: 'var(--text-faint)', fontSize: 14 }}>
          Todavía no hay días registrados este mes.
        </p>
      ) : (
        <div style={styles.grid}>
          <StatCard label="Promedio de ansiedad" value={`${stats.avgScore} / 10`} />
          <StatCard label="Días registrados" value={entries.length} />
          <StatCard label="Días tranquilos" value={stats.goodDays} tone="good" />
          <StatCard label="Días difíciles" value={stats.toughDays} tone="tough" />
          <StatCard label="Días con actividad" value={stats.activeDays} />
          <StatCard label="Días con migraña" value={stats.migranaDays} />
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, tone }) {
  const bg =
    tone === 'good' ? 'var(--sage-50)' : tone === 'tough' ? 'var(--coral-200)' : 'var(--surface)'
  return (
    <div style={{ ...styles.card, background: bg }}>
      <p style={styles.cardLabel}>{label}</p>
      <p style={styles.cardValue}>{value}</p>
    </div>
  )
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
  },
  card: {
    borderRadius: 'var(--radius-md)',
    padding: '14px 16px',
    border: '1px solid var(--border)',
  },
  cardLabel: {
    fontSize: 12,
    color: 'var(--text-soft)',
    margin: 0,
    marginBottom: 6,
  },
  cardValue: {
    fontSize: 22,
    fontWeight: 700,
    margin: 0,
    color: 'var(--text-main)',
  },
}
