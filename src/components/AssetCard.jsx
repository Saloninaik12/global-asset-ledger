const AssetCard = ({ asset }) => {
  return (
    <div className="asset-card">
      <p><strong>ID:</strong> {asset.id}</p>
      <p><strong>Type:</strong> {asset.type}</p>
      <p><strong>Amount:</strong> ${asset.amount}</p>
      <p><strong>Status:</strong> {asset.status}</p>
      <p><strong>Date:</strong> {asset.date}</p>
    </div>
  );
};

export default AssetCard;
