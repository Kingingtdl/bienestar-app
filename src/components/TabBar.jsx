const TABS = [
  { key: 'hoy', label: 'Hoy' },
  { key: 'calendario', label: 'Calendario' },
  { key: 'resumen', label: 'Resumen' },
]

export default function TabBar({ active, onChange }) {
  return (
    <nav style={styles.bar}>
      {TABS.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          style={{
            ...styles.tab,
            color: active === t.key ? 'var(--sage-700)' : 'var(--text-faint)',
            fontWeight: active === t.key ? 700 : 600,
          }}
        >
          {t.label}
        </button>
      ))}
    </nav>
  )
}

const styles = {
  bar: {
    position: 'fixed',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    maxWidth: 480,
    display: 'flex',
    background: 'var(--surface)',
    borderTop: '1px solid var(--border)',
    padding: '10px 0 max(10px, env(safe-area-inset-bottom))',
  },
  tab: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    fontSize: 13,
  },
}
