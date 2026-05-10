import hre from "hardhat";

async function main() {
  const contractAddress = process.env.CONTRACT_ADDRESS;
  if (!contractAddress) {
    console.error("Set CONTRACT_ADDRESS in your env");
    return;
  }
  
  const PredictionMarket = await hre.ethers.getContractAt("PredictionMarket", contractAddress);
  
  const blockTime = (await hre.ethers.provider.getBlock("latest")).timestamp;
  const deadline = blockTime + 86400; // 1 day from now

  console.log("Creating market...");
  const tx = await PredictionMarket.createMarket(
    "Will ETH hit $4000 this month?",
    "Crypto",
    deadline
  );
  await tx.wait();
  console.log("Market created!");
}

main().catch(console.error);
