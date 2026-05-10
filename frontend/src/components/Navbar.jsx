import { Link, NavLink, useNavigate } from "react-router-dom";
import { useWallet } from "../context/WalletContext";
import { shortAddress } from "../utils/format";

export default function Navbar() {
  const { account, connectWallet } = useWallet();
  const navigate = useNavigate();

  return (
    <header className="nav-shell">
      <div className="container nav-row">
        <Link to="/app" className="logo">
          <img src="logo.png" alt="OpenHeart logo" />
          <span><h1>OpenHeart</h1></span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/app"><h3>Home</h3></NavLink>
          <NavLink to="/app/create"><h3>Create Campaign</h3></NavLink>
          <NavLink to="/app/donations"><h3>Donations</h3></NavLink>
        </nav>

        <div className="nav-actions">
          {account ? (
            <>
              <button className="connect-btn">
                {shortAddress(account)}
              </button>
              <button
                className="logout-btn"
                onClick={() => navigate("/app/logout")}
              >
                Logout
              </button>
            </>
          ) : (
            <button className="connect-btn" onClick={connectWallet}>
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
}