import { useState } from 'react';
import Home from './pages/Home';
import Success from './pages/Success';

export default function App() {
  const [page, setPage]     = useState('home');
  const [txData, setTxData] = useState(null);

  return page === 'home'
    ? <Home onSuccess={d => { setTxData(d); setPage('success'); }} />
    : <Success data={txData} onBack={() => { setTxData(null); setPage('home'); }} />;
}