import { useState } from 'react'
import { hasPin, setPin, checkPin } from '../utils/storage'

export default function PinLock({ onUnlock }) {
  const configuring = !hasPin()
  const [pin, setPinValue] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [error, setError] = useState('')

  function handleSetup(e) {
    e.preventDefault()
    if (pin.length < 4) {
      setError('Usá al menos 4 números.')
      return
    }
    if (pin !== confirmPin) {
      setError('Los códigos no coinciden.')
      return
    }
    setPin(pin)
    onUnlock()
  }

  function handleUnlock(e) {
    e.preventDefault()
    if (checkPin(pin)) {
      onUnlock()
    } else {
      setError('Código incorrecto.')
      setPinValue('')
    }
  }

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <h2 style={{ marginBottom: 6 }}>
          {configuring ? 'Creá tu código' : 'Ingresá tu código'}
        </h2>
        <p style={styles.hint}>
          {configuring
            ? 'Esto mantiene tus datos privados si alguien más agarra el teléfono. Solo se guarda en este dispositivo.'
            : 'Solo vos lo sabés — se guarda únicamente en este teléfono.'}
        </p>

        <form onSubmit={configuring ? handleSetup : handleUnlock}>
          <input
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            placeholder="••••"
            value={pin}
            onChange={(e) => setPinValue(e.target.value.replace(/\D/g, ''))}
            style={styles.input}
            autoFocus
          />

          {configuring && (
            <input
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              placeholder="Repetí el código"
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
              style={styles.input}
            />
          )}

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            {configuring ? 'Guardar código' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  wrap: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    minHeight: '100vh',
  },
  card: {
    width: '100%',
    background: 'var(--surface)',
    borderRadius: 'var(--radius-lg)',
    padding: '28px 24px',
    boxShadow: 'var(--shadow-soft)',
    textAlign: 'center',
  },
  hint: {
    fontSize: 14,
    color: 'var(--text-soft)',
    lineHeight: 1.5,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    fontSize: 22,
    letterSpacing: 8,
    textAlign: 'center',
    padding: '12px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    marginBottom: 12,
    background: 'var(--surface-soft)',
    color: 'var(--text-main)',
  },
  error: {
    color: 'var(--coral-400)',
    fontSize: 13,
    marginBottom: 12,
  },
  button: {
    width: '100%',
    padding: '13px',
    borderRadius: 'var(--radius-pill)',
    border: 'none',
    background: 'var(--sage-500)',
    color: '#fff',
    fontWeight: 600,
    fontSize: 15,
  },
}
