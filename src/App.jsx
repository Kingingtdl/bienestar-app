import { useState } from 'react'
import PinLock from './components/PinLock'
import DailyForm from './components/DailyForm'
import CalendarView from './components/CalendarView'
import Summary from './components/Summary'
import TabBar from './components/TabBar'

export default function App() {
  const [pinReady, setPinReady] = useState(false)
  const [tab, setTab] = useState('hoy')
  const [selectedDate, setSelectedDate] = useState(new Date())

  if (!pinReady) {
    return <PinLock onUnlock={() => setPinReady(true)} />
  }

  return (
    <div style={{ paddingBottom: 60 }}>
      {tab === 'hoy' && <DailyForm date={selectedDate} />}
      {tab === 'calendario' && (
        <CalendarView
          onSelectDate={(date) => {
            setSelectedDate(date)
            setTab('hoy')
          }}
        />
      )}
      {tab === 'resumen' && <Summary />}

      <TabBar active={tab} onChange={setTab} />
    </div>
  )
}
