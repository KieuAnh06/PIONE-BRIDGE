import { useState } from 'react';
import { ethers } from 'ethers';
import { chainConfig } from '../../config';

function App() {
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState(null);

  async function connectWallet() {
    const [acc] = await window.ethereum.request({ method: 'eth_requestAccounts' });
    setAccount(acc);
  }

  async function lockTokens() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const bridgeAbi = [
      "function lock(address token, uint256 amount, string memory targetChain, address targetAddress) external"
    ];
    const bridge = new ethers.Contract(chainConfig.source.bridgeAddress, bridgeAbi, signer);
    await bridge.lock(chainConfig.tokenAddress, ethers.utils.parseEther(amount), chainConfig.destination.name, account);
  }

  return (
    <div>
      <h1>Pione Zero Chain Bridge</h1>
      {!account && <button onClick={connectWallet}>Connect Wallet</button>}
      {account && (
        <div>
          <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount" />
          <button onClick={lockTokens}>Lock Tokens</button>
        </div>
      )}
    </div>
  );
}

export default App;
