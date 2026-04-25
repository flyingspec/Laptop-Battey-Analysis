import React from 'react';
import { Battery, BatteryCharging, Clock } from 'lucide-react';

const LiveBatteryWidget = ({ currentData }) => {
  if (!currentData) return <div className="glass-panel">Loading...</div>;

  const { percentage, is_charging, secs_left } = currentData;

  const getBatteryColor = (percent) => {
    if (percent <= 20) return 'var(--danger-color)';
    if (percent <= 50) return 'var(--warning-color)';
    return 'var(--success-color)';
  };

  const formatTime = (secs) => {
    if (!secs || secs < 0) return 'Calculating...';
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    return `${h}h ${m}m`;
  };

  return (
    <div className="glass-panel">
      <h2>
        {is_charging ? <BatteryCharging className="suggestion-icon" /> : <Battery className="suggestion-icon" />}
        Live Status
      </h2>
      
      <div className="flex-between">
        <div>
          <div className="stat-value">{Math.round(percentage)}%</div>
          <div className="stat-label">Current Charge</div>
        </div>
        <div className={`badge ${is_charging ? 'charging' : 'discharging'}`}>
          {is_charging ? 'Plugged In' : 'On Battery'}
        </div>
      </div>

      <div className="progress-bar-container">
        <div 
          className="progress-bar" 
          style={{ 
            width: `${percentage}%`, 
            backgroundColor: getBatteryColor(percentage) 
          }}
        ></div>
      </div>

      {!is_charging && secs_left > 0 && (
        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <Clock size={16} />
          <span>Estimated Time Remaining: {formatTime(secs_left)}</span>
        </div>
      )}
    </div>
  );
};

export default LiveBatteryWidget;
