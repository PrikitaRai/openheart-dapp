const { ethers } = require("hardhat");

async function main() {
  const [owner, secondAccount] = await ethers.getSigners();

  console.log("Deploying CrowdFunding contract...");
  console.log("Using deployer:", secondAccount.address);

  const CrowdFunding = await ethers.getContractFactory("CrowdFunding", secondAccount);
  const crowdFunding = await CrowdFunding.deploy();

  await crowdFunding.waitForDeployment();

  console.log("CrowdFunding deployed to:", await crowdFunding.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});