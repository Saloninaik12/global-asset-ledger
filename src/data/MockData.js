// Utility arrays for random generation
const assetTypes = ["Equity", "Bond", "Crypto"];
const statuses = ["Active", "Closed"];

// Helper function to get random item from array
const getRandomItem = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

// Helper function to generate random amount
const getRandomAmount = () => {
  return Math.floor(Math.random() * 100000) + 1000;
};

// Main generator function
export const generateMockAssets = (count) => {
  const assets = [];

  for (let i = 1; i <= count; i++) {
    assets.push({
      id: `ASSET-${String(i).padStart(6, "0")}`,
      type: getRandomItem(assetTypes),
      amount: getRandomAmount(),
      status: getRandomItem(statuses),
      date: new Date(
        Date.now() - Math.floor(Math.random() * 10000000000)
      ).toISOString().split("T")[0],
    });
  }

  return assets;
};
