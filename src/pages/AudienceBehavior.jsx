
import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, FunnelChart, Funnel, LabelList } from 'recharts';

const AudienceBehavior = ({ selectedEvent, selectedShowTime }) => {
  const [bookingFunnelData, setBookingFunnelData] = useState([]);
  const [dowData, setDowData] = useState([]);
  const [channelData, setChannelData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        let funnelQuery = supabase.from('event_booking_window_funnel').select('days_out_bucket, tickets_share_percent');
        let dowQuery = supabase.from('event_dow_sales_patterns').select('transaction_dow, tickets_sold');
        let channelQuery = supabase.from('channel_quality_metrics').select('channel_name, tickets_share_percent, gross_share_percent');

        if (selectedEvent) {
            funnelQuery = funnelQuery.eq('event_name', selectedEvent);
            dowQuery = dowQuery.eq('event_name', selectedEvent);
            channelQuery = channelQuery.eq('event_name', selectedEvent);
        }

        if (selectedShowTime) {
            funnelQuery = funnelQuery.eq('show_time', selectedShowTime);
            dowQuery = dowQuery.eq('show_time', selectedShowTime);
            channelQuery = channelQuery.eq('show_time', selectedShowTime);
        }

        const { data: funnel, error: funnelError } = await funnelQuery;
        if (funnelError) throw funnelError;
        setBookingFunnelData(funnel.map(d => ({ ...d, fill: `#${Math.floor(Math.random()*16777215).toString(16)}` })));

        const { data: dow, error: dowError } = await dowQuery;
        if (dowError) throw dowError;
        setDowData(dow);

        const { data: channel, error: channelError } = await channelQuery;
        if (channelError) throw channelError;
        setChannelData(channel);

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
      <h1 style={styles.header}>Audience Behavior {selectedEvent && `- ${selectedEvent}`} {selectedShowTime && `(${selectedShowTime})`}</h1>

      {/* Booking Window Funnel */}
      <div style={styles.chartContainer}>
        <h2>Booking Window Funnel (Share of Tickets)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <FunnelChart>
            <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
            <Funnel dataKey="tickets_share_percent" data={bookingFunnelData} isAnimationActive>
                <LabelList position="right" fill="#000" stroke="none" dataKey="days_out_bucket"/>
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>

      {/* Day of Week Sales */}
      <div style={styles.chartContainer}>
        <h2>Tickets Sold by Day of the Week</h2>
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="transaction_dow" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="tickets_sold" fill="#8884d8" />
            </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Channel Performance */}
      <div style={styles.chartContainer}>
        <h2>Channel Performance (Share %)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={channelData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="channel_name" />
            <YAxis />
            <Tooltip formatter={(value) => `${value.toFixed(2)}%`} />
            <Legend />
            <Bar dataKey="tickets_share_percent" name="Ticket Share %" fill="#82ca9d" />
            <Bar dataKey="gross_share_percent" name="Gross Share %" fill="#ffc658" />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

const styles = {
    container: { padding: '2rem', color: '#fff' },
    header: { textAlign: 'center', marginBottom: '2rem' },
    chartContainer: { background: '#2a2a2a', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' },
  };

export default AudienceBehavior;
