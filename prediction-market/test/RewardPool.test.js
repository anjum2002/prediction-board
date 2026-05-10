import { expect } from "chai";
import hre from "hardhat";

describe("RewardPool", function () {
  let rewardPool;
  let owner;

  beforeEach(async function () {
    [owner] = await hre.ethers.getSigners();
    rewardPool = await hre.ethers.deployContract("RewardPool");
    await rewardPool.waitForDeployment();
  });

  it("should calculate payouts correctly", async function () {
    // 10 ETH winning pool, 5 ETH losing pool, 2 ETH user stake
    // formula: userShare = 2 * 5 / 10 = 1 ETH
    // fee = 1 ETH * 2% = 0.02 ETH
    // expected payout = 2 + 1 - 0.02 = 2.98
    // expected fee = 0.02
    
    const [payout, fee] = await rewardPool.calculatePayout(
      hre.ethers.parseEther("10"),
      hre.ethers.parseEther("5"),
      hre.ethers.parseEther("2")
    );

    expect(fee).to.equal(hre.ethers.parseEther("0.02"));
    expect(payout).to.equal(hre.ethers.parseEther("2.98"));
  });
});
