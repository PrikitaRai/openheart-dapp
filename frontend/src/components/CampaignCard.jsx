import { formatDate } from "../utils/format";

export default function CampaignCard({ campaign, onDonate }) {
  const target = Number(campaign.target || 0);
  const raised = Number(campaign.amountCollected || 0);

  const percent = Math.min(
    100,
    target > 0 ? (raised / target) * 100 : 0
  );

  return (
    <div className="card campaign-card">
      <img
        src={campaign.image || "/image/charity.png"}
        alt={campaign.title}
        className="campaign-image"
        onError={(e) => {
          e.currentTarget.src = "/image/charity.png";
        }}
      />

      <div className="card-body">
        <div className="campaign-top">
          <h3>{campaign.title}</h3>
          <span className="campaign-badge">
            {percent.toFixed(0)}% Funded
          </span>
        </div>

        <p className="campaign-description">{campaign.description}</p>

        <div className="mini-grid">
          <div className="stat-pill">
            <span className="label">Target</span>
            <strong>{target.toFixed(2)} ETH</strong>
          </div>

          <div className="stat-pill">
            <span className="label">Raised</span>
            <strong>{raised.toFixed(4)} ETH</strong>
          </div>
        </div>

        <div className="progress-wrap">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="mini-grid">
          <div className="stat-pill">
            <span className="label">Deadline</span>
            <strong>{formatDate(campaign.deadline)}</strong>
          </div>

          <div className="stat-pill">
            <span className="label">Owner</span>
            <strong>
              {campaign.owner.slice(0, 6)}...{campaign.owner.slice(-4)}
            </strong>
          </div>
        </div>

        <button
          className="secondary-btn donate-btn"
          onClick={() => onDonate(campaign.id)}
        >
          Donate Now
        </button>
      </div>
    </div>
  );
}