
// This component provides a UI for uploading and processing CSV files.

import React, { useState } from 'react';
import { invokeIngestCsv } from '../../services/ingestionService';
import styles from '../../styles/CsvIngestion.module.css';

const CsvIngestion: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [processing, setProcessing] = useState(false);
    const [log, setLog] = useState<string[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };

    const handleProcessCsv = async () => {
        if (!file) {
            setLog(prev => [...prev, 'Please select a file to process.']);
            return;
        }

        setProcessing(true);
        setLog([]);

        const reader = new FileReader();
        reader.onload = async (e) => {
            const csvData = e.target?.result as string;
            const { error } = await invokeIngestCsv(csvData);

            if (error) {
                setLog(prev => [...prev, `Error: ${error.message}`]);
            } else {
                setLog(prev => [...prev, 'Successfully processed and upserted all rows.']);
            }
            setProcessing(false);
        };
        reader.onerror = (error) => {
            setLog(prev => [...prev, `Error reading file: ${error.message}`]);
            setProcessing(false);
        };
        reader.readAsText(file);
    };

    return (
        <div className={styles.container}>
            <h2>CSV Ingestion</h2>
            <input type="file" accept=".csv" onChange={handleFileChange} />
            <button onClick={handleProcessCsv} disabled={processing}>
                {processing ? 'Processing...' : 'Process CSV'}
            </button>
            <div className={styles.logContainer}>
                {log.map((line, index) => (
                    <div key={index}>{line}</div>
                ))}
            </div>
        </div>
    );
};

export default CsvIngestion;
