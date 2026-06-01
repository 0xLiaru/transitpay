export default function PaymentMethod({ method, onMethodChange, wallet, onConnectWallet, onDisconnect }) {
  return (
    <div style={card}>
      <Label>Ödeme yöntemi</Label>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
        {[
          { id: 'cc',  icon: '💳', title: 'Kredi kartı',     sub: 'Kripto bilmene gerek yok' },
          { id: 'xlm', icon: '🌐', title: 'Stellar cüzdanı', sub: 'Freighter ile bağlan'     },
        ].map(m => (
          <div key={m.id}
            style={{ 
              border: method === m.id ? '1.5px solid #A89878' : '0.5px solid #E2DDD2', 
              background: method === m.id ? '#F5F0E8' : '#FFFFFF', 
              borderRadius: 12, padding: 14, cursor: 'pointer', textAlign: 'center', transition: 'all .15s' 
            }}
            onClick={() => onMethodChange(m.id)}
          >
            <div style={{ fontSize: 20, marginBottom: 6 }}>{m.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: method === m.id ? '#6B5A3E' : '#3D3A32', marginBottom: 2 }}>{m.title}</div>
            <div style={{ fontSize: 11, color: '#C8C0AA' }}>{m.sub}</div>
            <div style={{ display: 'inline-block', marginTop: 6, background: method === m.id ? '#FFF' : '#F5F0E8', color: '#6B5A3E', fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 6 }}>
              {m.id === 'cc' ? 'Otomatik XLM alır' : 'En düşük komisyon'}
            </div>
          </div>
        ))}
      </div>

      {method === 'cc' && (
        <div>
          <input 
            placeholder="Kart numarası: 0000 0000 0000 0000" 
            maxLength={19} 
            style={inputStyle}
            onChange={e => { e.target.value = e.target.value.replace(/\D/g, '').substring(0, 16).replace(/(.{4})/g, '$1 ').trim(); }} 
            inputMode="numeric" 
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
            <input 
              placeholder="AA/YY" 
              maxLength={5} 
              style={inputStyle}
              onChange={e => { const v = e.target.value.replace(/\D/g, '').substring(0, 4); e.target.value = v.length >= 2 ? v.substring(0, 2) + '/' + v.substring(2) : v; }} 
            />
            <input 
              placeholder="CVV" 
              maxLength={3} 
              style={inputStyle}
              inputMode="numeric" 
            />
          </div>
          <div style={infoPill('#F5F0E8', '#E2DDD2', '#6B5A3E')}>
            <span style={{ flexShrink: 0 }}>ℹ</span>
            <span style={{ fontSize: 12, lineHeight: '1.4' }}>Kartından ₺ alınır, arka planda XLM'e çevrilir. Sen sadece kartınla ödemiş olursun.</span>
          </div>
        </div>
      )}

      {method === 'xlm' && !wallet && (
        <>
          <button onClick={onConnectWallet}
            style={{ width: '100%', padding: 11, borderRadius: 9, border: '0.5px solid #E2DDD2', background: '#FAFAF7', color: '#3D3A32', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8, cursor: 'pointer' }}>
            🔌 Freighter cüzdanı bağla
          </button>
          <div style={infoPill('#FAFAF7', '#E2DDD2', '#A89878')}>
            <span style={{ flexShrink: 0 }}>ℹ</span>
            <span style={{ fontSize: 12, lineHeight: '1.4' }}>
              Freighter yüklü değilse{' '}
              <a href="https://freighter.app" target="_blank" rel="noreferrer" style={{ color: '#6B5A3E', fontWeight: 500 }}>
                freighter.app
              </a>{' '}
              adresinden ücretsiz kurabilirsin.
            </span>
          </div>
        </>
      )}

      {method === 'xlm' && wallet && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', border: '0.5px solid #C8C0AA', borderRadius: 10, background: '#F5F0E8', marginBottom: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A89878', flexShrink: 0 }}></div>
            <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#6B5A3E', flex: 1 }}>
              {wallet.publicKey.substring(0, 8)}...{wallet.publicKey.slice(-4)}
            </span>
            <span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 500, color: '#3D3A32' }}>{wallet.balance.toFixed(2)} XLM</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: 11, color: '#C8C0AA', cursor: 'pointer', textDecoration: 'underline' }} onClick={onDisconnect}>Bağlantıyı kes</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Stil Tanımlamaları
const card = { background: '#FFFFFF', border: '0.5px solid #EDE8DE', borderRadius: 14, padding: 20, marginBottom: 12, fontFamily: 'system-ui' };

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  border: '0.5px solid #E2DDD2',
  borderRadius: 8,
  padding: '10px 12px',
  fontSize: 14,
  outline: 'none',
  background: '#FAFAF7',
  color: '#3D3A32',
  marginBottom: 8,
  transition: 'border-color 0.15s'
};

const infoPill = (bg, border, color) => ({ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px 12px', background: bg, border: `0.5px solid ${border}`, borderRadius: 8, color });

function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 500, color: '#C8C0AA', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>{children}</div>;
}