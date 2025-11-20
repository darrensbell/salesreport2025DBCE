
import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceOccupancy = ({ selectedEvent, selectedShowTime }) => {
  const [showtimeData, setShowtimeData] = useState([]);
  const [occupancyData, setOccupancyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let showtimeQuery = supabase.from('showtime_patterns').select('show_time, average_occupancy_percent');
        let occupancyQuery = supabase.from('performance_occupancy_by_event_date_showtime').select('event_name, performance_date, show_time, occupancy_percent, tickets_sold, gross_value').order('performance_date', { ascending: false });

        if (selectedEvent) {
          showtimeQuery = showtimeQuery.eq('event_name', selectedEvent);
          occupancyQuery = occupancyQuery.eq('event_name', selectedEvent);
        }

        if (selectedShowTime) {
            showtimeQuery = showtimeQuery.eq('show_time', selectedShowTime);
            occupancyQuery = occupancyQuery.eq('show_time', selectedShowTime);
        }

        const { data: showtime, error: showtimeError } = await showtimeQuery;
        if (showtimeError) throw showtimeError;
        setShowtimeData(showtime);

        const { data: occupancy, error: occupancyError } = await occupancyQuery;
        if (occupancyError) throw occupancyError;
        setOccupancyData(occupancy);

      } catch (err) {
        setError(`Failed to fetch data: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedEvent, selectedShowTime]);

  const filteredData = occupancyData.filter(item => 
    item.event_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Performance & Occupancy {selectedEvent && `- ${selectedEvent}`} {selectedShowTime && `(${selectedShowTime})`}</h1>

      {/* Showtime Comparison Chart */}
      <div style={styles.chartContainer}>
        <h2>Average Occupancy by Showtime</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={showtimeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="show_time" />
            <YAxis />
            <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
            <Legend />
            <Bar dataKey="average_occupancy_percent" name="Avg. Occupancy %" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Occupancy Table */}
      <div style={styles.tableContainer}>
        <h2>Detailed Performance Occupancy</h2>
        {!selectedEvent && <input 
          type="text" 
          placeholder="Search by event name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />}
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Performance Date</th>
              <th>Show Time</th>
              <th>Occupancy %</th>
              <th>Tickets Sold</th>
              <th>Gross Value</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                <td>{row.event_name}</td>
                <td>{row.performance_date}</td>
                <td>{row.show_time}</td>
                <td>{row.occupancy_percent.toFixed(2)}%</td>
                <td>{row.tickets_sold}</td>
                <td>£{row.gross_value.toLocaleString()}</td>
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
    searchInput: { marginBottom: '1rem', padding: '0.5rem', width: '100%', boxSizing: 'border-box' },
    table: { width: '100%', borderCollapse: 'collapse' },
  };

export default PerformanceOccupancy;
