const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('Crowdfunding', function () {
  it('creates a campaign', async function () {
    const Crowdfunding = await ethers.getContractFactory('Crowdfunding');
    const crowdfunding = await Crowdfunding.deploy();
    await crowdfunding.waitForDeployment();

    await crowdfunding.createCampaign('Help', 'Test campaign', ethers.parseEther('1'), 7);
    const count = await crowdfunding.campaignCount();
    expect(count).to.equal(1n);
  });
});
