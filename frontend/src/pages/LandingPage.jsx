import { useNavigate } from "react-router-dom";
import { useWallet } from "../context/WalletContext";
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import abi from "../abi/CrowdFunding.json";

export default function LandingPage() {
  const navigate = useNavigate();
  const { connectWallet, account } = useWallet();

  const slides = [
    "/image/charity.png",
    "/image/image1.png",
    "/image/image2.png",
    "/image/image3.png",
    "/image/image4.png",
    "/image/image5.png",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({
    totalRaised: "0.0000",
    campaigns: 0,
    backers: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;
        if (!window.ethereum || !contractAddress) return;

        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(contractAddress, abi, provider);

        const campaigns = await contract.getCampaigns();

        const totalRaisedWei = campaigns.reduce(
          (sum, campaign) => sum + campaign.amountCollected,
          0n
        );

        let totalBackers = 0;

        for (const campaign of campaigns) {
          try {
            const [donators] = await contract.getDonators(campaign.id);
            totalBackers += donators.length;
          } catch (error) {
            console.error("Failed to load donators", error);
          }
        }

        setStats({
          totalRaised: Number(ethers.formatEther(totalRaisedWei)).toFixed(4),
          campaigns: campaigns.length,
          backers: totalBackers,
        });
      } catch (error) {
        console.error("Failed to load stats", error);
      }
    };

    loadStats();
  }, []);

  const handleConnect = async () => {
    try {
      await connectWallet();
      navigate("/app");
    } catch (error) {
      console.error(error);
      alert("Failed to connect wallet.");
    }
  };

  const handleProtectedNavigation = async (path) => {
    if (!account) {
      alert("Please connect your wallet first.");
      return;
    }
    navigate(path);
  };

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <div className="landing-brand">
          <img src="logo.png" alt="OpenHeart logo" className="landing-logo" />
          <span>OpenHeart</span>
        </div>

        <nav className="landing-links">
          <button className="landing-link-btn" onClick={() => navigate("/")}>
            Home
          </button>

          <button className="landing-connect-btn" onClick={handleConnect}>
            {account
            ? `Connected: ${account.slice(0,6)}...${account.slice(-4)}`
             : "Connect Wallet"}
</button>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-left">

          <h1>Together We Create Change</h1>

          <p className="landing-subtitle">
            OpenHeart brings people together to support meaningful ideas,
            community initiatives, and important causes. By allowing people to
            contribute small amounts toward a shared goal, crowdfunding creates
            opportunities for innovation, social change, and community
            development.
            <br />
            Every contribution helps bring ideas closer to reality.
          </p>

          <div className="landing-actions">
            <button
              className="primary-btn"
              onClick={() => handleProtectedNavigation("/app")}
            >
              Explore Campaigns
            </button>

            <button
              className="outline-btn"
              onClick={() => handleProtectedNavigation("/app/create")}
            >
              Start Your Campaign
            </button>
          </div>

          <div className="landing-stats">
            <div className="landing-stat">
              <strong>{stats.totalRaised} ETH</strong>
              <span>Total Raised</span>
            </div>

            <div className="landing-stat">
              <strong>{stats.campaigns}</strong>
              <span>Campaigns</span>
            </div>

            <div className="landing-stat">
              <strong>{stats.backers}</strong>
              <span>Backers</span>
            </div>
          </div>
        </div>

        <div className="landing-right">
          <div className="landing-slideshow-card">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`landing-slide ${index === currentSlide ? "active" : ""}`}
                style={{ backgroundImage: `url(${slide})` }}
              />
            ))}

            <div className="landing-slide-overlay" />

            <div className="landing-slide-text">
              <div className="landing-slide-badge">OpenHeart</div>
              <h3>Support causes that matter</h3>
              
            </div>

            <div className="landing-dots">
              {slides.map((_, index) => (
                <span
                  key={index}
                  className={`landing-dot ${index === currentSlide ? "active" : ""}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}