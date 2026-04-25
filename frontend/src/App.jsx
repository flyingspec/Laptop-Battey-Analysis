import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LiveBatteryWidget from './components/LiveBatteryWidget';
import HealthMetrics from './components/HealthMetrics';
import TrendCharts from './components/TrendCharts';
import AISuggestions from './components/AISuggestions';

const API_BASE = 'http://localhost:8000/api/battery';

function App() {
  const [currentData, setCurrentData] = useState(null);
  const [healthData, setHealthData] = useState(null);
  const [historyData, setHistoryData] = useState([]);

  const fetchCurrent = async () => {
    try {
      const res = await axios.get(`${API_BASE}/current`);
      setCurrentData(res.data);
    } catch (err) {
      console.error('Error fetching current battery:', err);
    }
  };

  const fetchHealth = async () => {
    try {
      const res = await axios.get(`${API_BASE}/health`);
      setHealthData(res.data);
    } catch (err) {
      console.error('Error fetching health metrics:', err);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE}/history?limit=60`);
      if (res.data.history) {
        setHistoryData(res.data.history);
      }
    } catch (err) {
      console.error('Error fetching history:', err);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchCurrent();
    fetchHealth();
    fetchHistory();

    // Poll current every 5 seconds
    const currentInterval = setInterval(fetchCurrent, 5000);
    
    // Poll history every 60 seconds
    const historyInterval = setInterval(fetchHistory, 60000);

    // Poll health every hour
    const healthInterval = setInterval(fetchHealth, 3600000);

    return () => {
      clearInterval(currentInterval);
      clearInterval(historyInterval);
      clearInterval(healthInterval);
    };
  }, []);

  return (
    <>
      <header style={{ marginBottom: '2rem' }}>
        <h1>Battery Analytics</h1>
        <p>Real-time insights and long-term health tracking</p>
      </header>

      <main className="dashboard-grid">
        <LiveBatteryWidget currentData={currentData} />
        <HealthMetrics healthData={healthData} />
        <TrendCharts historyData={historyData} />
        <AISuggestions currentData={currentData} healthData={healthData} />
      </main>
    </>
  );
}

export default App;
