const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Mock kart veritabanı
const mockCards = {
  'IST123456789': { balance: 45.50, city: 'istanbul', name: 'İstanbulkart' },
  'ANK987654321': { balance: 12.00, city: 'ankara',   name: 'Ankarakart'   },
  'IZM111222333': { balance: 78.25, city: 'izmir',    name: 'İzmirkart'    },
};

// Mock belediye API'leri
const cityAPIs = {
  istanbul:  (card, amount) => console.log(`[İSTANBULKART API] ${card} → +${amount}₺`),
  ankara:    (card, amount) => console.log(`[ANKARAKART API]   ${card} → +${amount}₺`),
  izmir:     (card, amount) => console.log(`[İZMİRKART API]    ${card} → +${amount}₺`),
  default:   (card, amount) => console.log(`[BELEDİYE API]     ${card} → +${amount}₺`),
};

function callCityAPI(cityId, card, amount) {
  const fn = cityAPIs[cityId] || cityAPIs.default;
  fn(card, amount);
}

function randomHash() {
  return [...Array(64)].map(() => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('');
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// Kredi kartı akışı
// Gerçekte: Stripe ile ₺ al → Stellar DEX'ten XLM al → transfer et
app.post('/pay/card', async (req, res) => {
  const { cardNumber, cityId, amount } = req.body;
  if (!cardNumber || !cityId || !amount) {
    return res.status(400).json({ success: false, message: 'Eksik parametre' });
  }

  // Kart numarası basit doğrulama
  const raw = cardNumber.replace(/\s/g, '');
  if (raw.length < 8) {
    return res.status(400).json({ success: false, message: 'Geçersiz kart numarası' });
  }

  await delay(1500);

  // Gerçekte burada Stripe çağrısı olur:
  // const paymentIntent = await stripe.paymentIntents.create({...})
  // Sonra Stellar'dan XLM alınır ve transfer edilir

  const txHash = randomHash();
  callCityAPI(cityId, cardNumber, amount);
  console.log(`[KART] ${cityId} | ${cardNumber} | ${amount}₺ | TX: ${txHash}`);

  res.json({ success: true, txHash, newBalance: 145.50 });
});
// Stellar ödeme bildirimi
app.post('/notify', async (req, res) => {
  const { txHash, cardNumber, cityId, amount } = req.body;
  if (!txHash || !cardNumber || !cityId || !amount) {
    return res.status(400).json({ success: false, message: 'Eksik parametre' });
  }
  await delay(500);
  callCityAPI(cityId, cardNumber, amount);
  console.log(`[STELLAR ÖDEMESİ] ${cityId} | ${cardNumber} | ${amount}₺ | TX: ${txHash}`);
  res.json({ success: true, newBalance: 145.50 });
});

// Kart sorgula
app.get('/card/:number', (req, res) => {
  const card = mockCards[req.params.number];
  if (card) res.json({ found: true, ...card });
  else res.json({ found: false, balance: null });
});

app.listen(3001, () => {
  console.log('');
  console.log('  TransitPay Backend çalışıyor');
  console.log('  http://localhost:3001');
  console.log('');
});