import { expect } from "chai";
import hre from "hardhat";

describe("Oracle", function () {
  let oracle;
  let owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await hre.ethers.getSigners();
    oracle = await hre.ethers.deployContract("Oracle");
    await oracle.waitForDeployment();
  });

  it("should list owner as oracle", async function () {
    expect(await oracle.isOracle(owner.address)).to.be.true;
  });

  it("should allow adding oracle by owner", async function () {
    await oracle.addOracle(addr1.address);
    expect(await oracle.isOracle(addr1.address)).to.be.true;
  });
});
