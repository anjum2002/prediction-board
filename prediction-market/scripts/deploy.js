import hre from "hardhat";

async function main() {
  console.log("Deploying contracts...");

  const Oracle = await hre.ethers.deployContract("Oracle");
  await Oracle.waitForDeployment();
  const oracleAddress = await Oracle.getAddress();
  console.log("Oracle deployed to:", oracleAddress);

  const RewardPool = await hre.ethers.deployContract("RewardPool");
  await RewardPool.waitForDeployment();
  const rewardPoolAddress = await RewardPool.getAddress();
  console.log("RewardPool deployed to:", rewardPoolAddress);

  const PredictionMarket = await hre.ethers.deployContract("PredictionMarket", [oracleAddress, rewardPoolAddress]);
  await PredictionMarket.waitForDeployment();
  const pmAddress = await PredictionMarket.getAddress();
  console.log("PredictionMarket deployed to:", pmAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
