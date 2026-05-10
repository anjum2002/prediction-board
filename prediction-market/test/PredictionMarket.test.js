import { expect } from "chai";
import hre from "hardhat";

describe("PredictionMarket", function () {
  let oracle, rewardPool, pm;
  let owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await hre.ethers.getSigners();
    
    oracle = await hre.ethers.deployContract("Oracle");
    await oracle.waitForDeployment();
    
    rewardPool = await hre.ethers.deployContract("RewardPool");
    await rewardPool.waitForDeployment();
    
    pm = await hre.ethers.deployContract("PredictionMarket", [await oracle.getAddress(), await rewardPool.getAddress()]);
    await pm.waitForDeployment();
  });

  it("should create a market", async function () {
    const deadline = Math.floor(Date.now() / 1000) + 86400; // 1 day
    await pm.createMarket("Will ETH hit $4k?", "Crypto", deadline);
    
    const market = await pm.markets(1);
    expect(market.question).to.equal("Will ETH hit $4k?");
    expect(market.category).to.equal("Crypto");
  });

  it("should allow staking", async function () {
    const deadline = Math.floor(Date.now() / 1000) + 86400;
    await pm.createMarket("Will ETH hit $4k?", "Crypto", deadline);
    
    await pm.connect(addr1).stake(1, true, { value: hre.ethers.parseEther("1.0") });
    const market = await pm.markets(1);
    expect(market.totalYesStake).to.equal(hre.ethers.parseEther("1.0"));
  });
});
