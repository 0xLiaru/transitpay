export default function Success({ data, onBack }) {
  const { txHash, city, cardNumber, amount, fee, saved, method } = data;

  const rows = [
    ['Şehir',   city.name],
    ['Kart',    `${city.prefix}-${cardNumber}`],
    ['Yöntem',  method === 'cc' ? 'Kredi kartı' : 'Stellar cüzdanı'],
    ['Komisyon', `${fee.toFixed(2).replace('.', ',')} ₺`],
    ['Tasarruf', `${saved.toFixed(2).replace('.', ',')} ₺`],
  ];

  return (
    <div style={{ maxWidth:520, margin:'0 auto', padding:'28px 16px', background:'#FAFAF7', minHeight:'100vh' }}>
      <div style={{ background:'#FFFFFF', border:'0.5px solid #EDE8DE', borderRadius:16, padding:32, textAlign:'center' }}>

        <div style={{ width:64, height:64, borderRadius:'50%', background:'#EAF3DE', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', fontSize:28, color:'#3B6D11' }}>
          ✓
        </div>

        <h2 style={{ fontSize:22, fontWeight:500, margin:'0 0 8px', color:'#3D3A32' }}>Bakiye yüklendi</h2>
        <p style={{ fontSize:15, color:'#A89878', margin:'0 0 24px' }}>
          {city.name} kartınıza <strong style={{ color:'#3D3A32' }}>{amount} ₺</strong> yüklendi.
        </p>

        <div style={{ background:'#F5F0E8', borderRadius:10, padding:'14px 16px', marginBottom:20, textAlign:'left' }}>
          {rows.map(([label, value]) => (
            <div key={label} style={{ display:'flex', justifyContent:'space-between', padding:'4px 0' }}>
              <span style={{ fontSize:13, color:'#A89878' }}>{label}</span>
              <span style={{ fontSize:13, fontWeight:500, color: label === 'Tasarruf' ? '#3B6D11' : '#3D3A32', fontFamily: label === 'Kart' ? 'monospace' : 'inherit' }}>
                {value}
              </span>
            </div>
          ))}
        </div>

        <div style={{ background:'#FAFAF7', border:'0.5px solid #EDE8DE', borderRadius:9, padding:'10px 14px', marginBottom:20 }}>
          <div style={{ fontSize:10, color:'#C8C0AA', fontWeight:500, marginBottom:4, textTransform:'uppercase', letterSpacing:'0.08em' }}>Stellar TX</div>
          <div style={{ fontSize:11, color:'#A89878', fontFamily:'monospace', wordBreak:'break-all' }}>{txHash}</div>
        </div>

        
         <a href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
          target="_blank"
          rel="noreferrer"
          style={{ display:'block', fontSize:13, color:'#6B5A3E', marginBottom:16 }}
        >
          Stellar Explorer'da görüntüle →
        </a>

        <button
          onClick={onBack}
          style={{ width:'100%', padding:13, borderRadius:11, border:'none', background:'#3D3A32', color:'#F5F0E8', fontSize:15, fontWeight:500, cursor:'pointer' }}
        >
          Yeni işlem yap
        </button>

      </div>
    </div>
  );
}