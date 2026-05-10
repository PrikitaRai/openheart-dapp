import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ethers } from "ethers";
import abi from "../abi/CrowdFunding.json";

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const [account, setAccount] = useState("");
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);

  const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask or Rabby.");
      return;
    }

    const browserProvider = new ethers.BrowserProvider(window.ethereum);
    await browserProvider.send("eth_requestAccounts", []);
    const currentSigner = await browserProvider.getSigner();
    const address = await currentSigner.getAddress();

    setProvider(browserProvider);
    setSigner(currentSigner);
    setAccount(address);

    if (contractAddress) {
      const instance = new ethers.Contract(contractAddress, abi, currentSigner);
      setContract(instance);
    }
  };

  const disconnectWallet = async () => {
    setAccount("");
    setProvider(null);
    setSigner(null);
    setContract(null);
  };

  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (!accounts || accounts.length === 0) {
        disconnectWallet();
      } else {
        window.location.reload();
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      }
    };
  }, []);

  const value = useMemo(
    () => ({
      account,
      provider,
      signer,
      contract,
      connectWallet,
      disconnectWallet,
      contractAddress,
    }),
    [account, provider, signer, contract, contractAddress]
  );

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  return useContext(WalletContext);
}