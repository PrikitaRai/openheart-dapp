import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ethers } from "ethers";
import CampaignCard from "../components/CampaignCard";
import { useWallet } from "../context/WalletContext";

const apiUrl = import.meta.env.VITE_API_URL;

export default function HomePage() {
  const { contract, account } = useWallet();
  const navigate = useNavigate();

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showDonateModal, setShowDonateModal] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");
  const [donorForm, setDonorForm] = useState({
    name: "",
    surname: "",
    dob: "",
  });

  const fetchCampaigns = async () => {
    if (!contract) {
      setCampaigns([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const data = await contract.getCampaigns();

      const formattedCampaigns = data.map((campaign) => ({
        id: Number(campaign.id),
        owner: campaign.owner,
        title: campaign.title,
        description: campaign.description,
        target: ethers.formatEther(campaign.target),
        deadline: Number(campaign.deadline),
        amountCollected: ethers.formatEther(campaign.amountCollected),
        image: campaign.image,
        withdrawn: campaign.withdrawn,
      }));

      setCampaigns(formattedCampaigns);
    } catch (error) {
      console.error("Failed to load campaigns", error);
      setCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (contract) {
      fetchCampaigns();
    } else {
      setLoading(false);
    }
  }, [contract]);

  const openDonateModal = (id) => {
    if (!contract || !account) {
      alert("Please connect your wallet first.");
      return;
    }

    setSelectedCampaignId(id);
    setDonationAmount("");
    setDonorForm({
      name: "",
      surname: "",
      dob: "",
    });
    setShowDonateModal(true);
  };

  const closeDonateModal = () => {
    setShowDonateModal(false);
    setSelectedCampaignId(null);
  };

  const handleFormChange = (event) => {
    setDonorForm({
      ...donorForm,
      [event.target.name]: event.target.value,
    });
  };

  const handleDonateSubmit = async (event) => {
    event.preventDefault();

    if (!donorForm.name || !donorForm.surname || !donorForm.dob || !donationAmount) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const donorPayload = {
        campaignId: selectedCampaignId,
        walletAddress: account,
        name: donorForm.name,
        surname: donorForm.surname,
        dob: donorForm.dob,
        amount: donationAmount,
      };

      const saveResponse = await fetch(`${apiUrl}/donations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(donorPayload),
      });

      const saveResult = await saveResponse.json();

      if (!saveResponse.ok || !saveResult.success) {
        throw new Error(saveResult.message || "Failed to save donor details.");
      }

      const tx = await contract.donateToCampaign(selectedCampaignId, {
        value: ethers.parseEther(donationAmount),
      });

      await tx.wait();

      closeDonateModal();
      fetchCampaigns();
      navigate("/app/donations");
    } catch (error) {
      console.error(error);
      alert(error.message || error.reason || "Donation failed.");
    }
  };

  const totalRaised = campaigns.reduce(
    (sum, item) => sum + Number(item.amountCollected),
    0
  );

  return (
    <div className="page-shell">
      <section className="hero hero-modern card">
        <div className="hero-left">

          <h1>Together, we create change.</h1>

          <p className="hero-subtext">
            OpenHeart is a crowdfunding platform that allows users to 
            create fundraising campaigns and receive support from others. Users can explore campaigns, 
            contribute funds, and track progress in a simple and transparent way.
          </p>
        </div>

        <div className="stats-grid stats-grid-modern">
          <div className="stat-box">
            <span>Campaigns</span>
            <strong>{campaigns.length}</strong>
          </div>

          <div className="stat-box">
            <span>Total Raised</span>
            <strong>{totalRaised.toFixed(4)} ETH</strong>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Active Campaigns</h2>
          <button className="secondary-btn" onClick={fetchCampaigns}>
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading campaigns...</p>
        ) : campaigns.length === 0 ? (
          <div className="card empty-state">No campaigns found yet.</div>
        ) : (
          <div className="campaign-grid">
            {campaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                onDonate={openDonateModal}
              />
            ))}
          </div>
        )}
      </section>

      {showDonateModal && (
        <div className="donate-modal-overlay">
          <div className="donate-modal card">
            <h2>Complete Donor Details</h2>
            <p>Please fill in your details before donating.</p>

            <form className="form-grid" onSubmit={handleDonateSubmit}>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  value={donorForm.name}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Surname
                <input
                  type="text"
                  name="surname"
                  value={donorForm.surname}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Date of Birth
                <input
                  type="date"
                  name="dob"
                  value={donorForm.dob}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Donation Amount (ETH)
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  required
                />
              </label>

              <div className="modal-actions">
                <button type="button" className="secondary-btn" onClick={closeDonateModal}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  Confirm Donation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}