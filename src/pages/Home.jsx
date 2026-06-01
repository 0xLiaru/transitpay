import { useState } from 'react';
import CitySelector from '../components/CitySelector';
import CardInput from '../components/CardInput';
import AmountSelector from '../components/AmountSelector';
import PaymentMethod from '../components/PaymentMethod';
import Summary from '../components/Summary';
import { connectFreighter, getWalletBalance, sendXLMPayment, checkFreighter } from '../services/stellar';
import { payWithCard, notifyPayment } from '../services/api';

const XLM_RATE = 30;
const OUR_FEE  = 0.15;
const CC_EXTRA = 0.50;
const TRANSIT_ACCOUNT = 'GDOGUNUZ_BURAYA_GERCEK_HESAP_YAZIN';

export default function Home({ onSuccess }) {
  const [city,    setCity]    = useState({ id:'istanbul', prefix:'IST', name:'İstanbul' });
  const [card,    setCard]    = useState('');
  const [amount,  setAmount]  = useState(100);
  const [method,  setMethod]  = useState('xlm');
  const [wallet,  setWallet]  = useState(null);
  const [ccData,  setCcData]  = useState({ number:'', expiry:'', cvv:'' });
  const [loading, setLoading] = useState(false);
  const [show3DS, setShow3DS] = useState(false);
  const [error,   setError]   = useState('');

  const fee       = method === 'cc' ? OUR_FEE + CC_EXTRA : OUR_FEE;
  const total     = amount + fee;
  const xlmAmount = total / XLM_RATE;
  const saved     = parseFloat((amount * 0.05 - fee).toFixed(2));

  const ccFilled = ccData.number.replace(/\s/g,'').length >= 15 && ccData.expiry.length >= 4 && ccData.cvv.length >= 3;
  const cardOk   = card.replace(/\s/g,'').length >= 8;
const canPay = true;

  async function handleConnectWallet() {
    setError('');
    try {
      const hasFreighter = await checkFreighter();
      if (!hasFreighter) {
        setError('Freighter yüklü değil. freighter.app adresinden Chrome eklentisini kur, sayfayı yenile.');
        return;
      }
      const pk  = await connectFreighter();
      const bal = await getWalletBalance(pk);
      setWallet({ publicKey: pk, balance: bal });
    } catch (e) {
      setError('Cüzdan bağlanamadı: ' + e.message);
    }
  }

  function handlePay() {
    setError('');
    if (method === 'cc') {
      setShow3DS(true);
    } else {
      doStellarPayment();
    }
  }

  async function handle3DSConfirm() {
    setShow3DS(false);
    setLoading(true);
    try {
      const cardNumber = card.replace(/\s/g,'');
      const result = await payWithCard({ cardNumber, cityId: city.id, amount });
      onSuccess({ txHash: result.txHash, city, cardNumber, amount, fee, saved, method });
    } catch (e) {
      setError('Ödeme başarısız: ' + e.message);
    } finally {
      setLoading(false);
    }
  }

  async function doStellarPayment() {
    setLoading(true);
    try {
      const cardNumber = card.replace(/\s/g,'');
      const memo = `${city.prefix}:${cardNumber}`;
      const txHash = await sendXLMPayment({
        fromPublicKey: wallet.publicKey,
        toAccount: TRANSIT_ACCOUNT,
        xlmAmount,
        memo,
      });
      await notifyPayment({ txHash, cardNumber, cityId: city.id, amount });
      onSuccess({ txHash, city, cardNumber, amount, fee, saved, method });
    } catch (e) {
      setError('İşlem başarısız: ' + e.message);
    } finally {
      setLoading(false);
    }
  }

  if (show3DS) {
    return <ThreeDSecure amount={total} onConfirm={handle3DSConfirm} onCancel={() => setShow3DS(false)} />;
  }

  return (
    <div style={{ maxWidth:520, margin:'0 auto', padding:'28px 16px', background:'#FAFAF7', minHeight:'100vh' }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:500, margin:0, color:'#3D3A32' }}>TransitPay</h1>
        <p style={{ fontSize:13, color:'#A89878', margin:'4px 0 0' }}>Stellar ağı üzerinde çalışır</p>
      </div>

      <CitySelector selected={city} onSelect={c => { setCity(c); setCard(''); }} />
      <CardInput city={city} value={card} onChange={setCard} onCityDetected={setCity} />
      <AmountSelector value={amount} onChange={setAmount} />
      <PaymentMethod
        method={method}
        onMethodChange={setMethod}
        wallet={wallet}
        onConnectWallet={handleConnectWallet}
        onDisconnect={() => setWallet(null)}
        ccData={ccData}
        onCcChange={setCcData}
      />
      <Summary amount={amount} fee={fee} total={total} xlmAmount={xlmAmount} savedAmount={saved} method={method} />

      {error && (
        <div style={{ background:'#FCEBEB', border:'0.5px solid #F09595', borderRadius:9, padding:'10px 14px', fontSize:13, color:'#A32D2D', marginBottom:12 }}>
          {error}
        </div>
      )}

      <button
        onClick={handlePay}
        disabled={!canPay || loading}
        style={{
          width:'100%', padding:14, borderRadius:11, border:'none',
          background: canPay && !loading ? '#3D3A32' : '#E2DDD2',
          color: canPay && !loading ? '#F5F0E8' : '#A89878',
          fontSize:15, fontWeight:500,
          cursor: canPay && !loading ? 'pointer' : 'not-allowed',
          transition:'all .15s',
          display:'flex', alignItems:'center', justifyContent:'center', gap:8,
        }}
      >
        {loading ? '⏳ İşlem yapılıyor...'
          : method === 'cc' ? '💳 Kartla öde'
          : !wallet ? '🔌 Önce cüzdanı bağla'
          : '🌐 Stellar ile öde'}
      </button>
    </div>
  );
}

function ThreeDSecure({ amount, onConfirm, onCancel }) {
  const [code,    setCode]    = useState('');
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState('');

  function sendCode() {
    setSent(true);
    setError('');
  }

  async function confirm() {
    if (code !== '123456') {
      setError('Hatalı kod. Demo için: 123456');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    onConfirm();
  }

  return (
    <div style={{ maxWidth:520, margin:'0 auto', padding:'28px 16px', background:'#FAFAF7', minHeight:'100vh', display:'flex', alignItems:'center' }}>
      <div style={{ width:'100%', background:'#FFFFFF', border:'0.5px solid #EDE8DE', borderRadius:16, padding:32 }}>

        <div style={{ textAlign:'center', marginBottom:24 }}>
          <div style={{ fontSize:32, marginBottom:8 }}>🔐</div>
          <h2 style={{ fontSize:18, fontWeight:500, color:'#3D3A32', margin:'0 0 6px' }}>3D Secure Doğrulama</h2>
          <p style={{ fontSize:13, color:'#A89878', margin:0 }}>Bankadan gelen SMS kodunu gir</p>
        </div>

        <div style={{ background:'#F5F0E8', borderRadius:10, padding:'12px 16px', marginBottom:20, textAlign:'center' }}>
          <div style={{ fontSize:12, color:'#A89878', marginBottom:2 }}>Ödenecek tutar</div>
          <div style={{ fontSize:22, fontWeight:500, color:'#3D3A32' }}>{amount.toFixed(2).replace('.',',')} ₺</div>
        </div>

        {!sent ? (
          <button onClick={sendCode}
            style={{ width:'100%', padding:12, borderRadius:9, border:'none', background:'#3D3A32', color:'#F5F0E8', fontSize:14, fontWeight:500, cursor:'pointer', marginBottom:12 }}>
            SMS Kodu Gönder
          </button>
        ) : (
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:12, color:'#A89878', marginBottom:8 }}>
              📱 +90 5** *** ** **'e kod gönderildi
              <span style={{ fontSize:11, color:'#3B6D11', marginLeft:6 }}>(Demo: 123456)</span>
            </div>
            <input
              placeholder="6 haneli kodu gir"
              maxLength={6}
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g,'').substring(0,6))}
              inputMode="numeric"
              style={{ textAlign:'center', fontSize:22, letterSpacing:'0.4em', marginBottom:10, fontFamily:'monospace' }}
            />
            {error && <div style={{ fontSize:12, color:'#A32D2D', marginBottom:8 }}>{error}</div>}
            <button
              onClick={confirm}
              disabled={code.length < 6 || loading}
              style={{
                width:'100%', padding:12, borderRadius:9, border:'none',
                background: code.length === 6 && !loading ? '#3D3A32' : '#E2DDD2',
                color: code.length === 6 && !loading ? '#F5F0E8' : '#A89878',
                fontSize:14, fontWeight:500,
                cursor: code.length === 6 && !loading ? 'pointer' : 'not-allowed',
              }}
            >
              {loading ? '⏳ Doğrulanıyor...' : 'Onayla'}
            </button>
          </div>
        )}

        <button onClick={onCancel}
          style={{ width:'100%', padding:10, borderRadius:9, border:'0.5px solid #E2DDD2', background:'transparent', color:'#A89878', fontSize:13, cursor:'pointer', marginTop:8 }}>
          İptal
        </button>

      </div>
    </div>
  );
}