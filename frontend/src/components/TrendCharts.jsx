import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TrendCharts = ({ historyData }) => {
  if (!historyData || historyData.length === 0) {
    return (
      <div className="glass-panel" style={{ gridColumn: '1 / -1' }}>
        <h2>Battery Trend</h2>
        <p>No history data available yet.</p>
      </div>
    );
  }

  // Format data for chart
  const data = historyData.map(item => {
    const date = new Date(item.timestamp);
    return {
      time: `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`,
      percentage: Math.round(item.percentage)
    };
  });

  return (
    <div className="glass-panel" style={{ gridColumn: '1 / -1' }}>
      <h2>Battery Trend (Last 100 updates)</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPercent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="time" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
            <YAxis domain={[0, 100]} stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--glass-bg)', 
                borderColor: 'var(--glass-border)',
                borderRadius: '8px',
                color: 'var(--text-primary)'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="percentage" 
              stroke="var(--accent-color)" 
              fillOpacity={1} 
              fill="url(#colorPercent)" 
              strokeWidth={3}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendCharts;
