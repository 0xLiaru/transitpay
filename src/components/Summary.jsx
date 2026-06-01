export default function Summary({ amount, fee, total, xlmAmount, savedAmount, method }) {
  const normalFee = parseFloat((amount * 0.05).toFixed(2));

  return (
    <div style={{ background: '#F5F0E8', borderRadius: 12, padding: '14px 16px', marginBottom: 12 }}>
      <Row label="Yüklenecek tutar" value={`${amount.toFixed(2).replace('.', ',')} ₺`} />
      <Row label="Normal komisyon" value={`${normalFee.toFixed(2).replace('.', ',')} ₺`} strike />
      <Row label="TransitPay komisyonu" value={`${fee.toFixed(2).replace('.', ',')} ₺`} highlight />
      
      {savedAmount > 0 && (
        <Row 
          label="Tasarruf" 
          value={`${savedAmount.toFixed(2).replace('.', ',')} ₺ kazandın`} 
          highlight 
          italic 
        />
      )}
      
      <div style={{ height: '0.5px', background: '#E2DDD2', margin: '8px 0' }} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: '#3D3A32' }}>Toplam</span>
        <span style={{ fontSize: 16, fontWeight: 500, color: '#6B5A3E' }}>{total.toFixed(2).replace('.', ',')} ₺</span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <span style={{ fontSize: 11, color: '#C8C0AA' }}>≈ {xlmAmount.toFixed(4)} XLM</span>
        <span style={{ fontSize: 11, color: '#C8C0AA' }}>{method === 'cc' ? 'Kredi kartı' : 'Stellar cüzdanı'}</span>
      </div>
    </div>
  );
}

function Row({ label, value, strike, highlight, italic }) {
  // Tasarruf ve TransitPay komisyonu için ana temanın kahve/altın tonuyla uyumlu tatlı bir yeşil
  const highlightColor = '#4E6E36'; 
  
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
      <span style={{ 
        fontSize: 13, 
        color: highlight ? highlightColor : '#A89878', 
        fontStyle: italic ? 'italic' : 'normal' 
      }}>
        {label}
      </span>
      <span style={{ 
        fontSize: 13, 
        fontWeight: 500, 
        color: highlight ? highlightColor : strike ? '#C8C0AA' : '#3D3A32', 
        textDecoration: strike ? 'line-through' : 'none',
        opacity: strike ? 0.7 : 1
      }}>
        {value}
      </span>
    </div>
  );
}