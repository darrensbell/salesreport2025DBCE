// This component displays the dashboard with all the stat cards.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getEventSummary,
  getSalesYesterday,
  getShows,
} from '../services/dataService'
import StatCard from '../components/StatCard'
import styles from '../styles/Dashboard.module.css'
import homeStyles from '../styles/Home.module.css'
import { EventSummary, SalesYesterday, Show } from '../types/data'
import Modal from '../components/Modal'
import CsvIngestion from './admin/CsvIngestion'

const Home = () => {
  const [totalBoxOffice, setTotalBoxOffice] = useState(0)
  const [totalTicketsSold, setTotalTicketsSold] = useState(0)
  const [occupancy, setOccupancy] = useState(0)
  const [overallATP, setOverallATP] = useState(0)
  const [ticketsRemaining, setTicketsRemaining] = useState(0)
  const [daysToPerformance, setDaysToPerformance] = useState(0)
  const [lastDayGross, setLastDayGross] = useState(0)
  const [lastDayTickets, setLastDayTickets] = useState(0)
  const [lastDayATP, setLastDayATP] = useState(0)
  const [events, setEvents] = useState<string[]>([])
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const eventSummaries = await getEventSummary()
      const salesYesterday = await getSalesYesterday()
      const shows = await getShows()

      if (eventSummaries && salesYesterday && shows) {
        const eventNames = [
          'All Events',
          ...new Set(
            eventSummaries
              .map((summary) => summary.event_name)
              .filter(Boolean) as string[],
          ),
        ]
        setEvents(eventNames)

        let filteredSummaries: EventSummary[] = eventSummaries
        let filteredSalesYesterday: SalesYesterday[] = salesYesterday
        let filteredShows: Show[] = shows

        if (selectedEvent && selectedEvent !== 'All Events') {
          filteredSummaries = eventSummaries.filter(
            (summary) => summary.event_name === selectedEvent,
          )
          filteredSalesYesterday = salesYesterday.filter(
            (sale) => sale.event_name === selectedEvent,
          )
          filteredShows = shows.filter(
            (show) => show.event_name === selectedEvent,
          )
        }

        // Lifetime Totals
        const totalRevenue = filteredSummaries.reduce(
          (acc, summary) => acc + (summary.total_gross_value || 0),
          0,
        )
        const totalTickets = filteredSummaries.reduce(
          (acc, summary) => acc + (summary.total_tickets_sold || 0),
          0,
        )
        const averageTicketPrice =
          filteredSummaries.reduce(
            (acc, summary) => acc + (summary.average_ticket_price || 0),
            0,
          ) / (filteredSummaries.length || 1)

        setTotalBoxOffice(totalRevenue)
        setTotalTicketsSold(totalTickets)
        setOverallATP(averageTicketPrice)

        const totalCapacity = filteredShows.reduce(
          (acc, show) => acc + (show.venue_total_capacity || 0),
          0,
        )
        setOccupancy(
          totalCapacity > 0 ? (totalTickets / totalCapacity) * 100 : 0,
        )
        setTicketsRemaining(totalCapacity - totalTickets)

        // Days to first show
        const firstShowDates = filteredShows
          .map((show) => show.performance_date)
          .filter(Boolean)
          .map((date) => new Date(date!))

        if (firstShowDates.length > 0) {
          const firstShowDate = new Date(
            Math.min(...firstShowDates.map((date) => date.getTime())),
          )
          const today = new Date()
          const timeDiff = firstShowDate.getTime() - today.getTime()
          setDaysToPerformance(Math.ceil(timeDiff / (1000 * 3600 * 24)))
        }

        // Yesterday's Sales
        const yesterdayRevenue = filteredSalesYesterday.reduce(
          (acc, sale) => acc + (sale.sold_gross_value || 0),
          0,
        )
        const yesterdayTickets = filteredSalesYesterday.reduce(
          (acc, sale) => acc + (sale.sold_tickets || 0),
          0,
        )
        const yesterdayATP =
          filteredSalesYesterday.reduce(
            (acc, sale) => acc + (sale.atp || 0),
            0,
          ) / (filteredSalesYesterday.length || 1)

        setLastDayGross(yesterdayRevenue)
        setLastDayTickets(yesterdayTickets)
        setLastDayATP(yesterdayATP)
      }
    }

    fetchData()
  }, [selectedEvent])

  return (
    <div>
      <div className={homeStyles.header}>
        <div className={styles.eventSelector}>
          <select onChange={(e) => setSelectedEvent(e.target.value)}>
            {events.map((event) => (
              <option key={event} value={event}>
                {event}
              </option>
            ))}
          </select>
        </div>
        <div className={homeStyles.headerButtons}>
          <Link to='/new-home'>New Home</Link>
          <button onClick={() => setIsModalOpen(true)}>Ingest CSV</button>
        </div>
      </div>
      <div className={styles.dashboard}>
        <StatCard
          title='Total Box Office'
          value={`£${totalBoxOffice.toLocaleString()}`}
          subtitle={selectedEvent || 'Lifetime Total'}
        />
        <StatCard
          title='Total Tickets Sold'
          value={totalTicketsSold.toLocaleString()}
          subtitle={selectedEvent || 'Lifetime Total'}
        />
        <StatCard
          title='% Occupancy'
          value={`${occupancy.toFixed(1)}%`}
          subtitle='Based on capacity'
        />
        <StatCard
          title='Overall ATP'
          value={`£${overallATP.toFixed(2)}`}
          subtitle='Avg. Ticket Price'
        />
        <StatCard
          title='Tickets Remaining'
          value={ticketsRemaining.toLocaleString()}
          subtitle='Across all shows'
        />
        <StatCard
          title='Days to Performance'
          value={daysToPerformance}
          subtitle='Until first show'
        />
        <StatCard
          title='Last Day Gross'
          value={`£${lastDayGross.toLocaleString()}`}
          subtitle="Yesterday's Sales"
        />
        <StatCard
          title='Last Day Tickets'
          value={lastDayTickets}
          subtitle="Yesterday's Sales"
        />
        <StatCard
          title='Last Day ATP'
          value={`£${lastDayATP.toFixed(2)}`}
          subtitle="Yesterday's Sales"
        />
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <CsvIngestion />
      </Modal>
    </div>
  )
}

export default Home
