import * as StellarSdk from '@stellar/stellar-sdk';
import {
  requestAccess,
  getAddress,
  signTransaction,
  isConnected,
} from '@stellar/freighter-api';

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET;

export async function checkFreighter() {
  try {
    const result = await isConnected();
    return result.isConnected;
  } catch {
    return false;
  }
}

export async function connectFreighter() {
  const connected = await isConnected();
  if (!connected.isConnected) {
    throw new Error('Freighter yüklü değil. freighter.app adresinden kur.');
  }

  const accessResult = await requestAccess();
  if (accessResult.error) {
    throw new Error('Erişim reddedildi: ' + accessResult.error);
  }

  const addressResult = await getAddress();
  if (addressResult.error) {
    throw new Error('Adres alınamadı: ' + addressResult.error);
  }

  return addressResult.address;
}

export async function getWalletBalance(publicKey) {
  try {
    const account = await server.loadAccount(publicKey);
    const xlm = account.balances.find(b => b.asset_type === 'native');
    return parseFloat(xlm?.balance || 0);
  } catch {
    return 0;
  }
}

export async function sendXLMPayment({ fromPublicKey, toAccount, xlmAmount, memo }) {
  const account = await server.loadAccount(fromPublicKey);

  const tx = new StellarSdk.TransactionBuilder(account, {
    fee: StellarSdk.BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(StellarSdk.Operation.payment({
      destination: toAccount,
      asset: StellarSdk.Asset.native(),
      amount: String(xlmAmount.toFixed(7)),
    }))
    .addMemo(StellarSdk.Memo.text(memo.substring(0, 28)))
    .setTimeout(30)
    .build();

  const result = await signTransaction(tx.toXDR(), {
    networkPassphrase: NETWORK_PASSPHRASE,
    address: fromPublicKey,
  });

  if (result.error) {
    throw new Error('İmzalama başarısız: ' + result.error);
  }

  const signedTx = StellarSdk.TransactionBuilder.fromXDR(result.signedTxXdr, NETWORK_PASSPHRASE);
  const submitResult = await server.submitTransaction(signedTx);
  return submitResult.hash;
}