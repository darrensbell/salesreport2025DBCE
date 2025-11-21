// This is the main App component, which sets up the routing.
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import NewHome from './pages/NewHome';
import CsvIngestion from './pages/admin/CsvIngestion';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new-home" element={<NewHome />} />
        <Route path="/admin/csv-ingestion" element={<CsvIngestion />} />
      </Routes>
    </Router>
  );
}

export default App;
