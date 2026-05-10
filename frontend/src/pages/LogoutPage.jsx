import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWallet } from "../context/WalletContext";

export default function LogoutPage() {
  const navigate = useNavigate();
  const { disconnectWallet } = useWallet();
  const [message, setMessage] = useState("Logging out...");

  useEffect(() => {
    const doLogout = async () => {
      await disconnectWallet();
      setMessage("Logout successful. Redirecting to landing page...");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    };

    doLogout();
  }, [disconnectWallet, navigate]);

  return (
    <div className="page-shell narrow">
      <div className="card logout-card">
        <h2>{message}</h2>
      </div>
    </div>
  );
}