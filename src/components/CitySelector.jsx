import { useState } from 'react';
import { POPULAR_CITIES, ALL_CITIES } from '../data/cities';

export default function CitySelector({ selected, onSelect }) {
  const [search, setSearch] = useState('');

  const others = ALL_CITIES
    .filter(c => !POPULAR_CITIES.find(p => p.id === c.id))
    .filter(c => !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.prefix.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, 'tr'));

  return (
    <div style={card}>
      <Label>Popüler şehirler</Label>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
        {POPULAR_CITIES.map(c => (
          <div key={c.id} style={cityBtn(selected.id === c.id)} onClick={() => onSelect(c)}>
            <span style={{ fontSize: 13, fontWeight: 500, color: selected.id === c.id ? '#6B5A3E' : '#3D3A32', display: 'block' }}>{c.name}</span>
            <span style={{ fontSize: 11, color: '#C8C0AA', display: 'block', marginTop: 2, fontFamily: 'monospace' }}>{c.prefix}-XXXX</span>
          </div>
        ))}
      </div>

      <Label>Tüm şehirler (81 il)</Label>
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#C8C0AA', fontSize: 14, pointerEvents: 'none' }}>🔍</span>
        <input 
          placeholder="Şehir ara..." 
          value={search} 
          style={searchInputStyle}
          onChange={e => setSearch(e.target.value)} 
        />
      </div>

      <div style={{ maxHeight: 180, overflowY: 'auto', border: '0.5px solid #E2DDD2', borderRadius: 10, background: '#FFFFFF' }}>
        {others.length === 0 ? (
          <div style={{ padding: 12, fontSize: 13, color: '#C8C0AA', textAlign: 'center' }}>Şehir bulunamadı</div>
        ) : (
          others.map((c, i) => (
            <div key={c.id}
              style={{ 
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                padding: '10px 12px', cursor: 'pointer', 
                borderBottom: i === others.length - 1 ? 'none' : '0.5px solid #F0EDE6', 
                background: selected.id === c.id ? '#F5F0E8' : '#FFFFFF', 
                transition: 'background .1s' 
              }}
              onClick={() => onSelect(c)}
            >
              <span style={{ fontSize: 13, color: selected.id === c.id ? '#6B5A3E' : '#3D3A32', fontWeight: selected.id === c.id ? 500 : 400 }}>{c.name}</span>
              <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#C8C0AA' }}>{c.prefix}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Stil Tanımlamaları
const card = { background: '#FFFFFF', border: '0.5px solid #EDE8DE', borderRadius: 14, padding: 20, marginBottom: 12, fontFamily: 'system-ui' };

const cityBtn = (active) => ({
  border: active ? '1.5px solid #A89878' : '0.5px solid #E2DDD2',
  background: active ? '#F5F0E8' : '#FFFFFF',
  borderRadius: 10, padding: '10px 8px', textAlign: 'center', cursor: 'pointer', transition: 'all .15s',
});

const searchInputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  border: '0.5px solid #E2DDD2',
  borderRadius: 8,
  padding: '10px 12px 10px 36px', // Sol boşluk büyüteç ikonu için ayarlandı
  fontSize: 14,
  outline: 'none',
  background: '#FAFAF7',
  color: '#3D3A32',
  transition: 'border-color 0.15s'
};

function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 500, color: '#C8C0AA', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>{children}</div>;
}