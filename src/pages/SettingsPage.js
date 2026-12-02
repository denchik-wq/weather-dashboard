import React from 'react';

export default function SettingsPage({ unit, onUnitChange }) {
  return (
    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
      <h2>Налаштування</h2>
      <div style={{ background: '#f9f9f9', padding: '15px', borderRadius: '8px', border: '1px solid #ddd', textAlign: 'left' }}>
        <p>Одиниці виміру температури:</p>
        <label style={{ display: 'block', marginBottom: '10px', cursor: 'pointer' }}>
          <input 
            type="radio" 
            name="unit" 
            checked={unit === 'C'} 
            onChange={() => onUnitChange('C')} 
          /> Градуси Цельсія (°C)
        </label>
        <label style={{ cursor: 'pointer' }}>
          <input 
            type="radio" 
            name="unit" 
            checked={unit === 'F'} 
            onChange={() => onUnitChange('F')} 
          /> Фаренгейти (°F)
        </label>
      </div>
    </div>
  );
}