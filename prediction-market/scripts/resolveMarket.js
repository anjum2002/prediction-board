import hre from "hardhat";

async function main() {
  const contractAddress = process.env.CONTRACT_ADDRESS;
  const marketId = process.env.MARKET_ID;
  const outcome = process.env.OUTCOME || 1; // 1 for YES, 2 for NO

  if (!contractAddress || !marketId) {
    console.error("Set CONTRACT_ADDRESS and MARKET_ID in your env");
    return;
  }
  
  const PredictionMarket = await hre.ethers.getContractAt("PredictionMarket", contractAddress);
  
  console.log(`Resolving market ${marketId} with outcome ${outcome}...`);
  const tx = await PredictionMarket.resolveMarket(marketId, outcome);
  await tx.wait();
  console.log("Market resolved!");
}

main().catch(console.error);
