import { useState } from "react";
import { ethers } from "ethers";
import { useNavigate } from "react-router-dom";
import { useWallet } from "../context/WalletContext";

export default function CreateCampaignPage() {
  const navigate = useNavigate();
  const { account, contract } = useWallet();

  const [form, setForm] = useState({
    title: "",
    description: "",
    target: "",
    days: "7",
    image: "https://placehold.co/600x400?text=CrowdFund"
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!contract || !account) {
      alert("Please connect your wallet first.");
      return;
    }

    try {
      setSubmitting(true);

      const deadline =
        Math.floor(Date.now() / 1000) + Number(form.days) * 24 * 60 * 60;

      const tx = await contract.createCampaign(
        account,
        form.title,
        form.description,
        ethers.parseEther(form.target),
        deadline,
        form.image
      );

      await tx.wait();
      alert("Campaign created successfully.");
      navigate("/app");
    } catch (error) {
      console.error(error);
      alert(error.reason || error.message || "Failed to create campaign.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell narrow">
      <div className="card create-card">
        <h2>Create a New Campaign</h2>
        <p>Fill in the details below and publish your campaign to the blockchain.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Campaign Title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter campaign title"
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe your campaign"
              required
            />
          </label>

          <label>
            Target Amount (ETH)
            <input
              name="target"
              type="number"
              step="0.01"
              value={form.target}
              onChange={handleChange}
              placeholder="e.g. 1"
              required
            />
          </label>

          <label>
            Campaign Duration (days)
            <input
              name="days"
              type="number"
              min="1"
              value={form.days}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Image URL
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Paste image URL here"
            />
          </label>

          
          
          <button className="primary-btn" type="submit" disabled={submitting}>
            {submitting ? "Publishing..." : "Publish Campaign"}
          </button>
        </form>
      </div>
    </div>
  );
}