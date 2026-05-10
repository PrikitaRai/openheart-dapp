const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CrowdFunding", function () {
  it("creates a campaign", async function () {
    const [owner] = await ethers.getSigners();
    const CrowdFunding = await ethers.getContractFactory("CrowdFunding");
    const contract = await CrowdFunding.deploy();
    await contract.waitForDeployment();

    const now = Math.floor(Date.now() / 1000);
    await contract.createCampaign(
      owner.address,
      "Test Campaign",
      "Funding a demo",
      ethers.parseEther("1"),
      now + 3600,
      "https://placehold.co/600x400"
    );

    const campaigns = await contract.getCampaigns();
    expect(campaigns.length).to.equal(1);
    expect(campaigns[0].title).to.equal("Test Campaign");
  });
});
