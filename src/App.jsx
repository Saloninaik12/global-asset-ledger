import { useState, useMemo } from "react";
import { generateMockAssets } from "./data/MockData";
import LedgerList from "./components/LedgerList";
import Header from "./components/Header";
import useDebounce from "./hooks/useDebounce";
import "./App.css";

function App() {
  const [assets] = useState(generateMockAssets(5000));
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const matchesSearch = asset.id
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());

      const matchesType = typeFilter
        ? asset.type === typeFilter
        : true;

      const matchesStatus = statusFilter
        ? asset.status === statusFilter
        : true;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [debouncedSearch, typeFilter, statusFilter, assets]);

  return (
    <div className="app-container">
      <Header />

      <input
        type="text"
        placeholder="Search by Asset ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="filters">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Equity">Equity</option>
          <option value="Bond">Bond</option>
          <option value="Crypto">Crypto</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <LedgerList assets={filteredAssets} />
    </div>
  );
}

export default App;
