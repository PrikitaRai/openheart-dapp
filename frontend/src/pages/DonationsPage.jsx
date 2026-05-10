import { useEffect, useState } from "react";

const apiUrl = import.meta.env.VITE_API_URL;

export default function DonationsPage() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDonations = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${apiUrl}/donations`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load donations.");
      }

      setDonations(result.data.slice().reverse());
    } catch (error) {
      console.error("Failed to load donations", error);
      setDonations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDonations();
  }, []);

  return (
    <div className="page-shell">
      <section className="card donations-page">
        <div className="section-head">
          <h2>Successful Donations</h2>
          <button className="secondary-btn" onClick={loadDonations}>
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading donations...</p>
        ) : donations.length === 0 ? (
          <div className="card empty-state">No donations found yet.</div>
        ) : (
          <div className="donations-table-wrap">
            <table className="donations-table">
              <thead>
                <tr>
                  <th>Campaign ID</th>
                  <th>Name</th>
                  <th>Surname</th>
                  <th>Date of Birth</th>
                  <th>Wallet</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((donation) => (
                  <tr key={donation.id}>
                    <td>{donation.campaignId}</td>
                    <td>{donation.name}</td>
                    <td>{donation.surname}</td>
                    <td>{donation.dob}</td>
                    <td>
                      {donation.walletAddress.slice(0, 6)}...
                      {donation.walletAddress.slice(-4)}
                    </td>
                    <td>{Number(donation.amount).toFixed(4)} ETH</td>
                    <td>
                      <span className="success-badge">Successful</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}