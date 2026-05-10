import express from "express";
import { ethers } from "ethers";
import { getContract } from "../lib/contract.js";

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "Crowdfunding backend is running" });
});

router.get("/config", (_req, res) => {
  res.json({
    success: true,
    data: {
      contractAddress: process.env.CONTRACT_ADDRESS || null,
      rpcUrl: process.env.RPC_URL || null
    }
  });
});

router.get("/campaigns", async (_req, res) => {
  try {
    const contract = getContract();
    const campaigns = await contract.getCampaigns();

    const formatted = campaigns.map((campaign) => ({
      id: Number(campaign.id),
      owner: campaign.owner,
      title: campaign.title,
      description: campaign.description,
      target: ethers.formatEther(campaign.target),
      deadline: Number(campaign.deadline),
      amountCollected: ethers.formatEther(campaign.amountCollected),
      image: campaign.image,
      withdrawn: campaign.withdrawn
    }));

    res.json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/campaigns/:id/donators", async (req, res) => {
  try {
    const contract = getContract();
    const id = req.params.id;
    const [donators, donations] = await contract.getDonators(id);

    const data = donators.map((address, index) => ({
      address,
      amount: ethers.formatEther(donations[index])
    }));

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
