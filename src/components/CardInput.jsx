import { detectCityFromCard, CITY_CARD_FORMATS, ALL_CITIES } from '../data/cities';

export default function CardInput({ city, value, onChange, onCityDetected }) {
  const raw = value.replace(/\s/g, '');
  const format = CITY_CARD_FORMATS[city.id] || CITY_CARD_FORMATS.default;

  // Kaç hane girildiğini hedef hane ile kıyasla
  const targetDigits = format.digits[0];
  const isComplete = format.digits.includes(raw.length);
  const detectedCityId = raw.length >= 4 ? detectCityFromCard(raw) : null;

  // Tanıma durumu
  const autoDetected = detectedCityId && detectedCityId !== city.id;
  const confirmed    = detectedCityId === city.id && raw.length >= 4;
  const mismatch     = raw.length >= 4 && detectedCityId && detectedCityId !== city.id;
  const unknown      = raw.length >= 4 && !detectedCityId;

  function handleChange(e) {
    const digits = e.target.value.replace(/\D/g, '').substring(0, Math.max(...format.digits));
    // 4'lü gruplar halinde formatla
    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    onChange(formatted);

    // Otomatik şehir tanıma — parent'a bildir
    const detected = detectCityFromCard(digits);
    if (detected && detected !== city.id) {
      const detectedCity = ALL_CITIES.find(c => c.id === detected);
      if (detectedCity) onCityDetected(detectedCity);
    }
  }

  return (
    <div style={card}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
        <Label>Kart numarası</Label>
        {raw.length > 0 && (
          <span style={{ fontSize:11, color:'#C8C0AA', fontFamily:'monospace' }}>
            {raw.length} / {targetDigits}
          </span>
        )}
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ fontFamily:'monospace', fontSize:13, fontWeight:500, padding:'0 12px', height:38, display:'flex', alignItems:'center', background:'#F5F0E8', border:'0.5px solid #E2DDD2', borderRadius:9, color:'#6B5A3E', whiteSpace:'nowrap', flexShrink:0 }}>
          {city.prefix}
        </div>
        <input
          placeholder={format.hint}
          value={value}
          onChange={handleChange}
          inputMode="numeric"
          style={{ fontFamily:'monospace', letterSpacing:'0.05em' }}
        />
      </div>

      {/* Onay bantları */}
      {confirmed && (
        <StatusBar color="green" icon="✓">
          {format.label} olarak tanındı
        </StatusBar>
      )}

      {autoDetected && (
        <StatusBar color="amber" icon="→">
          Bu numara <strong>{ALL_CITIES.find(c=>c.id===detectedCityId)?.name}</strong> kartı —
          şehir otomatik değiştirildi
        </StatusBar>
      )}

      {unknown && raw.length >= 8 && (
        <StatusBar color="gray" icon="?">
          Bilinmeyen format — lütfen şehri manuel seçin
        </StatusBar>
      )}

      {/* Format ipucu */}
      {raw.length === 0 && (
        <div style={{ marginTop:8, fontSize:11, color:'#C8C0AA' }}>
          {format.hint}
        </div>
      )}
    </div>
  );
}

function StatusBar({ color, icon, children }) {
  const colors = {
    green: { bg:'#EAF3DE', border:'#C0DD97', text:'#3B6D11' },
    amber: { bg:'#FDF3E3', border:'#FAC775', text:'#854F0B' },
    gray:  { bg:'#F5F0E8', border:'#E2DDD2', text:'#A89878' },
  };
  const c = colors[color];
  return (
    <div style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 12px', background:c.bg, border:`0.5px solid ${c.border}`, borderRadius:8, marginTop:10, fontSize:13, color:c.text }}>
      <span style={{ flexShrink:0 }}>{icon}</span>
      <span>{children}</span>
    </div>
  );
}

const card = { background:'#FFFFFF', border:'0.5px solid #EDE8DE', borderRadius:14, padding:20, marginBottom:12 };
function Label({ children }) {
  return <div style={{ fontSize:11, fontWeight:500, color:'#C8C0AA', textTransform:'uppercase', letterSpacing:'0.08em' }}>{children}</div>;
}