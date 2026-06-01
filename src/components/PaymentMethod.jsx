import { useState } from 'react';

export default function PaymentMethod({ method, onMethodChange, wallet, onConnectWallet, onDisconnect, ccData, onCcChange }) {
  const [focused, setFocused] = useState('');

  return (
    <div style={card}>
      <Label>Ödeme yöntemi</Label>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16 }}>
        {[
          { id:'cc',  icon:'💳', title:'Kredi kartı',     sub:'Kripto bilmene gerek yok', badge:'Otomatik XLM alır' },
          { id:'xlm', icon:'🌐', title:'Stellar cüzdanı', sub:'Freighter ile bağlan',     badge:'En düşük komisyon' },
        ].map(m => (
          <div key={m.id}
            style={{ border: method===m.id ? '1.5px solid #A89878' : '0.5px solid #E2DDD2', background: method===m.id ? '#F5F0E8' : '#FFFFFF', borderRadius:12, padding:14, cursor:'pointer', textAlign:'center', transition:'all .15s' }}
            onClick={() => onMethodChange(m.id)}
          >
            <div style={{ fontSize:20, marginBottom:6 }}>{m.icon}</div>
            <div style={{ fontSize:13, fontWeight:500, color: method===m.id ? '#6B5A3E' : '#3D3A32', marginBottom:2 }}>{m.title}</div>
            <div style={{ fontSize:11, color:'#C8C0AA' }}>{m.sub}</div>
            <div style={{ display:'inline-block', marginTop:6, background: method===m.id ? '#E2D4BC' : '#F5F0E8', color:'#6B5A3E', fontSize:10, fontWeight:500, padding:'2px 8px', borderRadius:6 }}>{m.badge}</div>
          </div>
        ))}
      </div>

      {method === 'cc' && (
        <div>
          {/* Kart önizleme */}
          <div style={{
            background: 'linear-gradient(135deg, #3D3A32 0%, #6B5A3E 100%)',
            borderRadius: 14,
            padding: '20px 22px',
            marginBottom: 16,
            position: 'relative',
            overflow: 'hidden',
            minHeight: 130,
          }}>
            {/* Dekoratif daireler */}
            <div style={{ position:'absolute', top:-30, right:-30, width:120, height:120, borderRadius:'50%', background:'rgba(255,255,255,0.05)' }} />
            <div style={{ position:'absolute', bottom:-40, right:20, width:160, height:160, borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />

            {/* Chip */}
            <div style={{ width:32, height:24, background:'linear-gradient(135deg, #C8B882, #A89060)', borderRadius:4, marginBottom:16, position:'relative', zIndex:1 }}>
              <div style={{ position:'absolute', top:'50%', left:0, right:0, height:1, background:'rgba(0,0,0,0.2)' }} />
              <div style={{ position:'absolute', left:'50%', top:0, bottom:0, width:1, background:'rgba(0,0,0,0.2)' }} />
            </div>

            {/* Kart numarası */}
            <div style={{ fontFamily:'monospace', fontSize:16, color:'#FFFFFF', letterSpacing:'0.2em', marginBottom:14, position:'relative', zIndex:1 }}>
              {ccData.number
                ? ccData.number.padEnd(19, ' ').replace(/ /g, '\u00A0')
                : '•••• •••• •••• ••••'}
            </div>

            {/* Alt bilgi */}
            <div style={{ display:'flex', justifyContent:'space-between', position:'relative', zIndex:1 }}>
              <div>
                <div style={{ fontSize:9, color:'rgba(255,255,255,0.5)', marginBottom:2, textTransform:'uppercase', letterSpacing:'0.1em' }}>Son kullanma</div>
                <div style={{ fontFamily:'monospace', fontSize:13, color:'#FFFFFF' }}>
                  {ccData.expiry || 'AA/YY'}
                </div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize:9, color:'rgba(255,255,255,0.5)', marginBottom:2, textTransform:'uppercase', letterSpacing:'0.1em' }}>CVV</div>
                <div style={{ fontFamily:'monospace', fontSize:13, color:'#FFFFFF' }}>
                  {ccData.cvv ? '•'.repeat(ccData.cvv.length) : '•••'}
                </div>
              </div>
            </div>
          </div>

          {/* Input alanları */}
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            <FloatingInput
              label="Kart numarası"
              placeholder="0000 0000 0000 0000"
              value={ccData.number}
              focused={focused === 'number'}
              onFocus={() => setFocused('number')}
              onBlur={() => setFocused('')}
              onChange={e => {
                const v = e.target.value.replace(/\D/g,'').substring(0,16).replace(/(.{4})/g,'$1 ').trim();
                onCcChange({ ...ccData, number: v });
              }}
              inputMode="numeric"
              maxLength={19}
            />
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
              <FloatingInput
                label="Son kullanma"
                placeholder="AA/YY"
                value={ccData.expiry}
                focused={focused === 'expiry'}
                onFocus={() => setFocused('expiry')}
                onBlur={() => setFocused('')}
                onChange={e => {
                  let v = e.target.value.replace(/\D/g,'').substring(0,4);
                  if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2);
                  onCcChange({ ...ccData, expiry: v });
                }}
                maxLength={5}
              />
              <FloatingInput
                label="CVV"
                placeholder="•••"
                value={ccData.cvv}
                focused={focused === 'cvv'}
                onFocus={() => setFocused('cvv')}
                onBlur={() => setFocused('')}
                onChange={e => onCcChange({ ...ccData, cvv: e.target.value.replace(/\D/g,'').substring(0,3) })}
                inputMode="numeric"
                maxLength={3}
                type="password"
              />
            </div>
          </div>

          <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:12, padding:'8px 12px', background:'#F5F0E8', borderRadius:8 }}>
            <span style={{ fontSize:14 }}>🔒</span>
            <span style={{ fontSize:11, color:'#A89878' }}>256-bit SSL şifreleme ile korunur. Kart bilgilerin saklanmaz.</span>
          </div>
        </div>
      )}

      {method === 'xlm' && !wallet && (
        <>
          <button onClick={onConnectWallet}
            style={{ width:'100%', padding:12, borderRadius:9, border:'0.5px solid #E2DDD2', background:'#FAFAF7', color:'#3D3A32', fontSize:13, fontWeight:500, display:'flex', alignItems:'center', justifyContent:'center', gap:8, marginBottom:8, cursor:'pointer' }}>
            🔌 Freighter cüzdanı bağla
          </button>
          <div style={{ display:'flex', alignItems:'flex-start', gap:8, padding:'10px 12px', background:'#FAFAF7', border:'0.5px solid #E2DDD2', borderRadius:8, fontSize:12, color:'#A89878' }}>
            <span>ℹ</span>
            <span>Freighter yüklü değilse <a href="https://freighter.app" target="_blank" rel="noreferrer" style={{ color:'#6B5A3E' }}>freighter.app</a> adresinden ücretsiz kurabilirsin.</span>
          </div>
        </>
      )}

      {method === 'xlm' && wallet && (
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 14px', border:'0.5px solid #C8C0AA', borderRadius:10, background:'#F5F0E8', marginBottom:6 }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:'#A89878', flexShrink:0 }}></div>
            <span style={{ fontFamily:'monospace', fontSize:12, color:'#6B5A3E', flex:1 }}>
              {wallet.publicKey.substring(0,8)}...{wallet.publicKey.slice(-4)}
            </span>
            <span style={{ fontFamily:'monospace', fontSize:12, fontWeight:500, color:'#3D3A32' }}>{wallet.balance.toFixed(2)} XLM</span>
          </div>
          <div style={{ textAlign:'right' }}>
            <span style={{ fontSize:11, color:'#C8C0AA', cursor:'pointer', textDecoration:'underline' }} onClick={onDisconnect}>Bağlantıyı kes</span>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingInput({ label, placeholder, value, focused, onFocus, onBlur, onChange, inputMode, maxLength, type }) {
  const active = focused || value.length > 0;
  return (
    <div style={{ position:'relative', background:'#FFFFFF', border:`1px solid ${focused ? '#A89878' : '#E2DDD2'}`, borderRadius:9, padding:'18px 12px 6px', transition:'border-color .15s' }}>
      <div style={{
        position:'absolute', left:12,
        top: active ? 6 : '50%',
        transform: active ? 'none' : 'translateY(-50%)',
        fontSize: active ? 10 : 13,
        color: focused ? '#A89878' : '#C8C0AA',
        transition:'all .15s',
        pointerEvents:'none',
        fontWeight: active ? 500 : 400,
        letterSpacing: active ? '0.06em' : 0,
        textTransform: active ? 'uppercase' : 'none',
      }}>
        {label}
      </div>
      <input
        type={type || 'text'}
        placeholder={active ? placeholder : ''}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        inputMode={inputMode}
        maxLength={maxLength}
        style={{
          border:'none', outline:'none', background:'transparent',
          fontSize:14, color:'#3D3A32', width:'100%',
          fontFamily: 'monospace', padding:0,
        }}
      />
    </div>
  );
}

const card = { background:'#FFFFFF', border:'0.5px solid #EDE8DE', borderRadius:14, padding:20, marginBottom:12 };
function Label({ children }) {
  return <div style={{ fontSize:11, fontWeight:500, color:'#C8C0AA', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>{children}</div>;
}