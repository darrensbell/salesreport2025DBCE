
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import { CSVImporter } from './components/CSVImporter';
import { supabase } from './supabaseClient';

// Import the new dashboard pages
import ExecutiveOverview from './pages/ExecutiveOverview';
import AudienceBehavior from './pages/AudienceBehavior';
import PerformanceOccupancy from './pages/PerformanceOccupancy';
import SalesVelocity from './pages/SalesVelocity';

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [showTimes, setShowTimes] = useState([]);
  const [selectedShowTime, setSelectedShowTime] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      const { data, error } = await supabase.from('event_summary').select('event_name');
      if (error) console.error('Error fetching events', error);
      else setEvents(data.map(e => e.event_name));
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    const fetchShowTimes = async () => {
      if (selectedEvent) {
        const { data, error } = await supabase.rpc('get_shows_by_event_name', { event_name_param: selectedEvent });
        if (error) {
            console.error('Error fetching show times', error);
            setShowTimes([]);
        } else {
            const uniqueShowTimes = [...new Set(data.map(s => s.show_time))];
            setShowTimes(uniqueShowTimes);
        }
        setSelectedShowTime(''); // Reset showtime selection
      } else {
        setShowTimes([]);
        setSelectedShowTime('');
      }
    };
    fetchShowTimes();
  }, [selectedEvent]);

  return (
    <Router>
      <div className="App">
        <nav style={styles.nav}>
          <Link to="/" style={styles.navLink}>Home / CSV Import</Link>
          <Link to="/dashboard/overview" style={styles.navLink}>Executive Overview</Link>
          <Link to="/dashboard/audience" style={styles.navLink}>Audience Behavior</Link>
          <Link to="/dashboard/performance" style={styles.navLink}>Performance</Link>
          <Link to="/dashboard/velocity" style={styles.navLink}>Sales Velocity</Link>
          <select 
            onChange={(e) => setSelectedEvent(e.target.value)} 
            value={selectedEvent} 
            style={styles.eventSelector}
          >
            <option value="">All Events</option>
            {events.map(event => <option key={event} value={event}>{event}</option>)}
          </select>
          {showTimes.length > 0 && (
            <select 
                onChange={(e) => setSelectedShowTime(e.target.value)}
                value={selectedShowTime}
                style={styles.eventSelector}
            >
                <option value="">All Show Times</option>
                {showTimes.map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          )}
        </nav>

        <div style={{ marginTop: '60px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard/overview" element={<ExecutiveOverview selectedEvent={selectedEvent} selectedShowTime={selectedShowTime} />} />
            <Route path="/dashboard/audience" element={<AudienceBehavior selectedEvent={selectedEvent} selectedShowTime={selectedShowTime} />} />
            <Route path="/dashboard/performance" element={<PerformanceOccupancy selectedEvent={selectedEvent} selectedShowTime={selectedShowTime} />} />
            <Route path="/dashboard/velocity" element={<SalesVelocity selectedEvent={selectedEvent} selectedShowTime={selectedShowTime} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

// A simple Home component for the CSV Importer page
const Home = () => (
    <div className="card" style={{maxWidth: '600px', margin: '2rem auto'}}>
        <h1>CSV Data Ingestion</h1>
        <p>Use the importer below to upload sales data to the database.</p>
        <CSVImporter />
    </div>
);

const styles = {
    nav: {
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        display: 'flex', 
        justifyContent: 'center', 
        background: '#1a1a1a',
        padding: '1rem',
        zIndex: 1000,
        gap: '1rem'
    },
    navLink: {
        color: '#fff',
        textDecoration: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        transition: 'background-color 0.3s ease'
    },
    eventSelector: {
        padding: '0.5rem',
        borderRadius: '4px', 
        border: 'none',
        background: '#333',
        color: '#fff'
    }
};

export default App;
