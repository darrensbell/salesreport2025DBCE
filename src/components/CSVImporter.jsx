
import { useState } from 'react';
import Papa from 'papaparse';
import { supabase } from '../supabaseClient';

// A basic modal component
const Modal = ({ children, onClose }) => (
  <div style={styles.modalOverlay}>
    <div style={styles.modalContent}>
      {children}
      <button onClick={onClose} style={styles.closeButton}>Close</button>
    </div>
  </div>
);

export const CSVImporter = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [parsedData, setParsedData] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          // Map CSV headers to database columns
          const mappedData = results.data.map(row => ({
            transaction_completed_date_time: row['Transaction Completed Date Time'],
            event_name: row['Event Name'],
            channel_name: row['Channel Name'],
            price_band_name: row['Price Band Name'],
            performance_date_time: row['Performance Date Time'],
            performance_start_time: row['Performance Start Time'],
            transaction_completed_at: row['Transaction Completed At'],
            sold_tickets: parseInt(row['Sold Tickets'], 10),
            comp_tickets: parseInt(row['Comp Tickets'], 10),
            sold_gross_value: parseFloat(row['Sold Gross Value'])
          }));
          setParsedData(mappedData);
        },
        error: (err) => {
          setError(`CSV Parsing Error: ${err.message}`);
        },
      });
    }
  };

  const handleUpload = async () => {
    if (parsedData.length === 0) {
      setError('No data to upload. Please select and parse a CSV file first.');
      return;
    }

    // The schema is already set to 'dbce_sales' in the client
    const { error: uploadError } = await supabase.from('sales').insert(parsedData);

    if (uploadError) {
      setError(`Upload failed: ${uploadError.message}`);
      setSuccessMessage('');
    } else {
      setSuccessMessage(`Successfully uploaded ${parsedData.length} records!`);
      setError('');
      setParsedData([]); // Clear after successful upload
    }
  };

  return (
    <>
      <button onClick={() => setIsModalOpen(true)} style={styles.button}>Import CSV</button>
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <h2>CSV Data Ingestion</h2>
          <p>Import data into the <strong>dbce_sales.sales</strong> table.</p>
          <input type="file" accept=".csv" onChange={handleFileChange} style={{ marginBottom: '1rem' }} />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
          {parsedData.length > 0 && (
            <>
              <h4>Data Preview (first 5 rows):</h4>
              <pre style={styles.preview}>
                {JSON.stringify(parsedData.slice(0, 5), null, 2)}
              </pre>
              <button onClick={handleUpload} style={styles.uploadButton}>Upload Data</button>
            </>
          )}
        </Modal>
      )}
    </>
  );
};

// Basic styling for the component
const styles = {
  modalOverlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex',
    alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  },
  modalContent: {
    backgroundColor: '#242424', padding: '2rem', borderRadius: '8px',
    minWidth: '500px', maxWidth: '80vw', color: 'white'
  },
  closeButton: {
    marginTop: '1rem', display: 'block', width: '100px',
    padding: '0.5rem', border: '1px solid #666', borderRadius: '4px'
  },
  button: { padding: '10px 20px', fontSize: '16px' },
  uploadButton: { backgroundColor: '#4CAF50', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' },
  preview: { 
    backgroundColor: '#1a1a1a', 
    padding: '1rem', 
    borderRadius: '4px', 
    maxHeight: '300px', 
    overflowY: 'auto',
    textAlign: 'left'
  }
};
