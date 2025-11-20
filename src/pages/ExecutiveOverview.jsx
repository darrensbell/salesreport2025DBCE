
import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import KPIs from '../components/KPIs';

const ExecutiveOverview = ({ selectedEvent, selectedShowTime }) => {
  const [dailyData, setDailyData] = useState([]);
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let dailyQuery = supabase.from('event_daily_kpis').select('transaction_date, cumulative_gross_value').order('transaction_date');
        let eventQuery = supabase.from('event_summary').select('event_name, total_gross_value');

        if (selectedEvent) {
          dailyQuery = dailyQuery.eq('event_name', selectedEvent);
          eventQuery = eventQuery.eq('event_name', selectedEvent);
        }
        if (selectedShowTime) {
            dailyQuery = dailyQuery.eq('show_time', selectedShowTime);
        }

        const { data: daily, error: dailyError } = await dailyQuery;
        if (dailyError) throw dailyError;
        setDailyData(daily);

        const { data: events, error: eventError } = await eventQuery;
        if (eventError) throw eventError;
        setEventData(events);

      } catch (err) {
        setError(`Failed to fetch data: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedEvent, selectedShowTime]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Executive Overview {selectedEvent && `- ${selectedEvent}`} {selectedShowTime && `(${selectedShowTime})`}</h1>

      <KPIs selectedEvent={selectedEvent} selectedShowTime={selectedShowTime} />

      {/* Time Series Chart */}
      <div style={styles.chartContainer}>
        <h2>Cumulative Gross Value Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="transaction_date" />
            <YAxis />
            <Tooltip formatter={(value) => `£${value.toLocaleString()}`} />
            <Legend />
            <Line type="monotone" dataKey="cumulative_gross_value" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Gross Value by Event Chart */}
      {!selectedEvent && (
        <div style={styles.chartContainer}>
          <h2>Gross Value by Event</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={eventData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="event_name" />
              <YAxis />
              <Tooltip formatter={(value) => `£${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="total_gross_value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '2rem', color: '#fff' },
  header: { textAlign: 'center', marginBottom: '2rem' },
  chartContainer: { background: '#2a2a2a', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' },
};

export default ExecutiveOverview;
