
import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const KPIs = ({ selectedEvent, selectedShowTime }) => {
  const [kpiData, setKpiData] = useState({
    totalBoxOffice: 0,
    totalTicketsSold: 0,
    occupancy: 0,
    overallATP: 0,
    ticketsRemaining: 0,
    daysToPerformance: 0,
    lastDayGross: 0,
    lastDayTickets: 0,
    lastDayATP: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');

        // Define base queries
        let occupancyQuery = supabase.from('performance_occupancy_by_event_date_showtime').select('performance_capacity, tickets_sold, performance_date, show_time, gross_value');
        // The daily query does not have show_time, so we select without it.
        let dailyQuery = supabase.from('event_daily_kpis').select('gross_value, tickets_sold');

        // Apply filters based on selection
        if (selectedEvent) {
            occupancyQuery = occupancyQuery.eq('event_name', selectedEvent);
            dailyQuery = dailyQuery.eq('event_name', selectedEvent);
        }
        if (selectedShowTime) {
            // We only filter the occupancy query, as daily does not support show_time
            occupancyQuery = occupancyQuery.eq('show_time', selectedShowTime);
        }

        // Prepare yesterday's date for the daily query
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        dailyQuery = dailyQuery.eq('transaction_date', yesterdayStr);

        // Fetch data in parallel
        const [occupancyRes, dailyRes] = await Promise.all([occupancyQuery, dailyQuery]);

        if (occupancyRes.error) throw occupancyRes.error;
        if (dailyRes.error) throw dailyRes.error;

        // --- Process Data from a single, consistent source ---
        const { capacity, sold, totalGross, futurePerformances } = occupancyRes.data.reduce((acc, p) => {
            acc.capacity += p.performance_capacity;
            acc.sold += p.tickets_sold;
            acc.totalGross += p.gross_value;
            if (new Date(p.performance_date) > today) {
                acc.futurePerformances.push(new Date(p.performance_date));
            }
            return acc;
        }, { capacity: 0, sold: 0, totalGross: 0, futurePerformances: [] });

        const lastDayStats = dailyRes.data.reduce((acc, item) => {
            acc.gross += item.gross_value;
            acc.tickets += item.tickets_sold;
            return acc;
        }, { gross: 0, tickets: 0 });

        const firstShowDate = futurePerformances.length > 0 ? Math.min(...futurePerformances) : null;
        const daysToPerformance = firstShowDate ? Math.ceil((new Date(firstShowDate) - today) / (1000 * 60 * 60 * 24)) : 0;

        // --- Set final KPI values ---
        setKpiData({
            totalBoxOffice: totalGross,
            totalTicketsSold: sold,
            occupancy: capacity > 0 ? (sold / capacity) * 100 : 0,
            overallATP: sold > 0 ? totalGross / sold : 0,
            ticketsRemaining: capacity - sold,
            daysToPerformance,
            lastDayGross: lastDayStats.gross,
            lastDayTickets: lastDayStats.tickets,
            lastDayATP: lastDayStats.tickets > 0 ? lastDayStats.gross / lastDayStats.tickets : 0,
        });

    } catch (err) {
        console.error("Error fetching KPI data:", err);
        setError(`Failed to fetch KPI data: ${JSON.stringify(err, null, 2)}`);
    } finally {
        setLoading(false);
    }
    };

    fetchData();
  }, [selectedEvent, selectedShowTime]);

  if (loading) return <div>Loading KPIs...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={styles.kpiGrid}>
        {/* Top Row */}
        <KpiCard title="Total Box Office" value={`£${kpiData.totalBoxOffice.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}`} subtitle="Lifetime Total" />
        <KpiCard title="Total Tickets Sold" value={kpiData.totalTicketsSold.toLocaleString()} subtitle="Lifetime Total" />
        <KpiCard title="% Occupancy" value={`${kpiData.occupancy.toFixed(1)}%`} subtitle="Based on capacity" />
        <KpiCard title="Overall ATP" value={`£${kpiData.overallATP.toFixed(2)}`} subtitle="Avg. Ticket Price" />
        <KpiCard title="Tickets Remaining" value={kpiData.ticketsRemaining.toLocaleString()} subtitle="Across all shows" />

        {/* Bottom Row */}
        <KpiCard title="Days to Performance" value={kpiData.daysToPerformance} subtitle="Until first show" />
        <KpiCard title="Last Day Gross" value={`£${kpiData.lastDayGross.toLocaleString()}`} subtitle="Yesterday's Sales (Event)" />
        <KpiCard title="Last Day Tickets" value={kpiData.lastDayTickets.toLocaleString()} subtitle="Yesterday's Sales (Event)" />
        <KpiCard title="Last Day ATP" value={`£${kpiData.lastDayATP.toFixed(2)}`} subtitle="Yesterday's Sales (Event)" />
    </div>
  );
};

const KpiCard = ({ title, value, subtitle }) => (
    <div style={styles.kpiCard}>
        <div style={styles.cardHeader}>
            <span>{title}</span>
            {/* Icons can be added here */}
        </div>
        <div style={styles.cardValue}>{value}</div>
        <div style={styles.cardSubtitle}>{subtitle}</div>
    </div>
);

const styles = {
    kpiGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
        color: '#fff'
    },
    kpiCard: {
        background: '#2a2a2a',
        padding: '1.5rem',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: '1px solid #444'
    },
    cardHeader: { 
        fontSize: '0.9rem', 
        color: '#aaa'
    },
    cardValue: { 
        fontSize: '2.5rem', 
        fontWeight: 'bold',
        margin: '0.5rem 0'
    },
    cardSubtitle: {
        fontSize: '0.8rem', 
        color: '#888'
    }
};

export default KPIs;
