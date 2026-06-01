import axios from 'axios';

const BASE_URL = 'http://localhost:3001';

// Kredi kartı ile ödeme — backend XLM alıp transfer eder
export async function payWithCard({ cardNumber, cityId, amount, cardDetails }) {
  const res = await axios.post(`${BASE_URL}/pay/card`, {
    cardNumber,
    cityId,
    amount,
    cardDetails,
  });
  return res.data; // { txHash, success }
}

// Stellar ödeme sonrası backend'e bildir — belediye API'sine yükle
export async function notifyPayment({ txHash, cardNumber, cityId, amount }) {
  const res = await axios.post(`${BASE_URL}/notify`, {
    txHash,
    cardNumber,
    cityId,
    amount,
  });
  return res.data;
}