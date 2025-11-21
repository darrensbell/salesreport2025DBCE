// This is the new home page, which displays a statistical overview.
import { useEffect, useState } from 'react'
import { getEventSummary, getSalesYesterday } from '../services/dataService'
import { EventSummary, SalesYesterday } from '../types/data'
import StatCard from '../components/StatCard'
import CsvIngestion from './admin/CsvIngestion'
import Modal from '../components/Modal'

const NewHome = () => {
  const [eventSummary, setEventSummary] = useState<EventSummary[] | null>(null)
  const [salesYesterday, setSalesYesterday] = useState<SalesYesterday[] | null>(
    null,
  )
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const summary = await getEventSummary()
      setEventSummary(summary)
      const yesterday = await getSalesYesterday()
      setSalesYesterday(yesterday)
    }

    fetchData()
  }, [])

  return (
    <div>
      <div style={{ padding: '2rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
          }}
        >
          <h1>Home</h1>
          <button onClick={() => setIsModalOpen(true)}>Ingest CSV</button>
        </div>
        <h2>Yesterday in a Glance</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {salesYesterday?.map((stat) => (
            <StatCard
              key={stat.event_name}
              label={stat.event_name}
              value={stat.total_tickets_sold}
            />
          ))}
        </div>
        <h2 style={{ marginTop: '2rem' }}>Event Summary</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {eventSummary?.map((stat) => (
            <StatCard
              key={stat.event_name}
              label={stat.event_name}
              value={stat.total_tickets_sold}
              secondaryLabel='Total Revenue'
              secondaryValue={
                stat.total_revenue
                  ? `$${stat.total_revenue.toLocaleString()}`
                  : 'N/A'
              }
            />
          ))}
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <CsvIngestion />
      </Modal>
    </div>
  )
}

export default NewHome
