import React from 'react';
import { Activity, ShieldAlert, ShieldCheck } from 'lucide-react';

const HealthMetrics = ({ healthData }) => {
  if (!healthData) return <div className="glass-panel">Loading...</div>;

  if (healthData.error) {
    return (
      <div className="glass-panel">
        <h2>Battery Health</h2>
        <p>Could not determine battery capacity at this time. Wait for system report.</p>
      </div>
    );
  }

  const { design_capacity, full_charge_capacity, health_percent, wear_level } = healthData;

  const getHealthColor = (health) => {
    if (health >= 80) return 'var(--success-color)';
    if (health >= 60) return 'var(--warning-color)';
    return 'var(--danger-color)';
  };

  return (
    <div className="glass-panel">
      <h2>
        {health_percent >= 80 ? <ShieldCheck style={{color: 'var(--success-color)'}} /> : <ShieldAlert style={{color: 'var(--danger-color)'}} />}
        Battery Health
      </h2>
      
      <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
        <div>
          <div className="stat-value" style={{ color: getHealthColor(health_percent) }}>
            {health_percent}%
          </div>
          <div className="stat-label">Health Ratio</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="stat-value" style={{ fontSize: '2rem' }}>
            {wear_level}%
          </div>
          <div className="stat-label">Wear Level</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
        <div className="flex-between">
          <span style={{ color: 'var(--text-secondary)' }}>Design Capacity</span>
          <span style={{ fontWeight: 600 }}>{design_capacity.toLocaleString()} mWh</span>
        </div>
        <div className="flex-between">
          <span style={{ color: 'var(--text-secondary)' }}>Full Charge Capacity</span>
          <span style={{ fontWeight: 600 }}>{full_charge_capacity.toLocaleString()} mWh</span>
        </div>
      </div>
    </div>
  );
};

export default HealthMetrics;
