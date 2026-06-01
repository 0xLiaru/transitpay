# TransitPay

Stellar blokzinciri üzerinde çalışan, Türkiye genelinde ulaşım kartı bakiye yükleme platformu.

## Özellikler

- İstanbul, Ankara, İzmir şehirlerine özel ulaşım kartı yükleme
- Kredi kartı ve Stellar (XLM) ile ödeme seçenekleri
- Freighter cüzdan entegrasyonu
- Gerçek zamanlı bakiye sorgulama

## Teknolojiler

| Katman   | Teknoloji                          |
|----------|------------------------------------|
| Frontend | React, Vite, React Router          |
| Backend  | Express.js                         |
| Blockchain | Stellar SDK, Freighter API        |
| Ödeme    | Stellar DEX (XLM dönüşümü)        |

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme ortamını başlat (frontend + backend)
npm run dev      # http://localhost:5173
npm run server   # http://localhost:3001
```

## Kullanım

1. Şehir seçimi yapın (İstanbul, Ankara, İzmir)
2. Kart numaranızı girin
3. Yüklemek istediğiniz tutarı seçin
4. Ödeme yöntemini seçin:
   - **Kredi Kartı**: Doğrudan ₺ ile ödeme
   - **Stellar / Freighter**: XLM ile ödeme yapın, tutar otomatik ₺'ye çevrilir
5. İşlem onayını görüntüleyin

## Mock Kart Numaraları

| Kart           | Numara       | Bakiye  |
|----------------|-------------|---------|
| İstanbulkart   | IST123456789 | 45.50 ₺ |
| Ankarakart     | ANK987654321 | 12.00 ₺ |
| İzmirkart      | IZM111222333 | 78.25 ₺ |

## Proje Yapısı

```
src/
├── pages/
│   ├── Home.jsx        # Ana ödeme sayfası
│   └── Success.jsx     # Başarılı işlem sayfası
├── components/
│   ├── CitySelector.jsx
│   ├── CardInput.jsx
│   ├── AmountSelector.jsx
│   ├── PaymentMethod.jsx
│   └── Summary.jsx
├── services/
│   ├── stellar.js      # Stellar işlemleri
│   └── api.js          # Backend API çağrıları
├── data/
│   └── cities.js       # Şehir ve tarife verileri
├── App.jsx
├── main.jsx
└── index.css
```

## Lisans

MIT
