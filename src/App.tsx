import { useEffect, useMemo, useState } from 'react';

import Chart from './components/Chart';
import { type DeviceData } from './types';
import { groupByMinute } from './helpers';

import './App.css';


function App() {
  const [data, setData] = useState<DeviceData[]>([]);

  const fetchData = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/device-data`);
      const json: { data: DeviceData[] } = await res.json();

      setData(json.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  const chartData = useMemo(() => {
    const grouped = groupByMinute(data);

    return {
      datasets: [
          {
              label: 'Temperature (°C)',
              data: grouped.map((d) => ({
                  x: d.timestamp,
                  y: d.temperature,
              })),
              borderColor: 'red',
              backgroundColor: 'red',
              tension: 0.3,
          },
          {
              label: 'Humidity (%)',
              data: grouped.map((d) => ({
                  x: d.timestamp,
                  y: d.humidity,
              })),
              borderColor: 'blue',
              backgroundColor: 'blue',
              tension: 0.3,
          },
      ],
    };
  }, [data]);

  return (
    <div style={{ padding: 20 }}>
      <h1>ESP32 Dashboard</h1>

      <Chart chartData={chartData} firstData={data[0] || null} />
    </div>
  );
}

export default App;