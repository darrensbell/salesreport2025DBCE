
import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SalesVelocity = ({ selectedEvent, selectedShowTime }) => {
  const [velocityData, setVelocityData] = useState([]);
  const [anomalyData, setAnomalyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let velocityQuery = supabase.from('event_forecasting_inputs').select('transaction_date, tickets_velocity_index').order('transaction_date');
        let anomalyQuery = supabase.from('event_daily_trend_breaks').select('transaction_date, tickets_sold, tickets_is_anomaly, gross_value, gross_is_anomaly').filter('tickets_is_anomaly', 'eq', true).or('gross_is_anomaly.eq.true');

        if (selectedEvent) {
            velocityQuery = velocityQuery.eq('event_name', selectedEvent);
            anomalyQuery = anomalyQuery.eq('event_name', selectedEvent);
        }

        if (selectedShowTime) {
            velocityQuery = velocityQuery.eq('show_time', selectedShowTime);
            anomalyQuery = anomalyQuery.eq('show_time', selectedShowTime);
        }

        const { data: velocity, error: velocityError } = await velocityQuery;
        if (velocityError) throw velocityError;
        setVelocityData(velocity);

        const { data: anomalies, error: anomalyError } = await anomalyQuery;
        if (anomalyError) throw anomalyError;
        setAnomalyData(anomalies);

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
      <h1 style={styles.header}>Sales Velocity & Anomaly Detection {selectedEvent && `- ${selectedEvent}`} {selectedShowTime && `(${selectedShowTime})`}</h1>

      {/* Sales Velocity Chart */}
      <div style={styles.chartContainer}>
        <h2>Sales Velocity (Tickets)</h2>
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={velocityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="transaction_date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="tickets_velocity_index" name="Ticket Velocity Index" stroke="#8884d8" />
            </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Anomaly Report Table */}
      <div style={styles.tableContainer}>
        <h2>Anomaly Report</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Transaction Date</th>
              <th>Tickets Sold</th>
              <th>Tickets Anomaly</th>
              <th>Gross Value</th>
              <th>Gross Anomaly</th>
            </tr>
          </thead>
          <tbody>
            {anomalyData.map((row, index) => (
              <tr key={index} style={{ backgroundColor: (row.tickets_is_anomaly || row.gross_is_anomaly) ? '#5a3d3d' : '' }}>
                <td>{row.transaction_date}</td>
                <td>{row.tickets_sold}</td>
                <td>{row.tickets_is_anomaly ? 'Yes' : 'No'}</td>
                <td>£{row.gross_value.toLocaleString()}</td>
                <td>{row.gross_is_anomaly ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
    container: { padding: '2rem', color: '#fff' },
    header: { textAlign: 'center', marginBottom: '2rem' },
    chartContainer: { background: '#2a2a2a', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' },
    tableContainer: { background: '#2a2a2a', padding: '1rem', borderRadius: '8px', overflowX: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse' },
  };

export default SalesVelocity;
