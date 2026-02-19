import { Virtuoso } from "react-virtuoso";
import AssetCard from "./AssetCard";

const LedgerList = ({ assets }) => {
  return (
    <div style={{ height: "70vh" }}>
      <Virtuoso
        data={assets}
        itemContent={(index, asset) => (
          <AssetCard asset={asset} />
        )}
      />
    </div>
  );
};

export default LedgerList;
