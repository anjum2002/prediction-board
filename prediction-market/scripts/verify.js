import hre from "hardhat";

async function main() {
  const contractAddress = process.env.CONTRACT_ADDRESS;
  if (!contractAddress) {
    console.error("Set CONTRACT_ADDRESS");
    return;
  }

  // Also need oracle and rewardPool addresses. But usually we do this by hardcoding or fetching.
  // For verification, it depends on constructor args.
  console.log("Verifying...", contractAddress);
  await hre.run("verify:verify", {
    address: contractAddress,
    constructorArguments: [
      /* add Oracle and RewardPool addresses here */
    ],
  });
}

main().catch(console.error);
