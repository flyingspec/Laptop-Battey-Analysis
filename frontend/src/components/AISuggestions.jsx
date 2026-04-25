import React from 'react';
import { Lightbulb, Info, AlertTriangle } from 'lucide-react';

const AISuggestions = ({ currentData, healthData }) => {
  const suggestions = [];

  if (currentData && healthData) {
    if (currentData.is_charging && currentData.percentage >= 95) {
      suggestions.push({
        id: 1,
        icon: <Info size={20} className="suggestion-icon" />,
        text: "Your battery is almost full. Unplugging soon can help reduce micro-cycling and prolong lifespan."
      });
    }

    if (!currentData.is_charging && currentData.percentage <= 20) {
      suggestions.push({
        id: 2,
        icon: <AlertTriangle size={20} style={{ color: 'var(--warning-color)' }} />,
        text: "Battery is running low. Deep discharges increase wear rate. Consider plugging in soon."
      });
    }

    if (healthData.wear_level > 20) {
      suggestions.push({
        id: 3,
        icon: <AlertTriangle size={20} style={{ color: 'var(--danger-color)' }} />,
        text: `Your wear rate (${healthData.wear_level}%) is high. Avoid keeping the laptop at 100% constantly or discharging below 20%.`
      });
    }

    if (suggestions.length === 0) {
      suggestions.push({
        id: 4,
        icon: <Lightbulb size={20} className="suggestion-icon" style={{ color: 'var(--success-color)' }} />,
        text: "Your charging habits look good. Keep battery between 40-80% when possible for maximum longevity."
      });
    }
  }

  return (
    <div className="glass-panel" style={{ gridColumn: '1 / -1' }}>
      <h2>AI Suggestions</h2>
      <div style={{ marginTop: '1rem' }}>
        {suggestions.map((s) => (
          <div key={s.id} className="suggestion-item">
            <div>{s.icon}</div>
            <p style={{ margin: 0 }}>{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AISuggestions;
