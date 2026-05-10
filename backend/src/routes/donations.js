import express from "express";
import fs from "fs";
import path from "path";

const router = express.Router();

const dataFile = path.resolve("src/data/donations.json");

function readDonations() {
  try {
    if (!fs.existsSync(dataFile)) {
      return [];
    }

    const raw = fs.readFileSync(dataFile, "utf-8");
    return JSON.parse(raw || "[]");
  } catch (error) {
    console.error("Failed to read donations file:", error);
    return [];
  }
}

function writeDonations(data) {
  try {
    const dir = path.dirname(dataFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Failed to write donations file:", error);
    throw error;
  }
}

router.get("/", (req, res) => {
  try {
    const donations = readDonations();
    res.json({ success: true, data: donations });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to load donations." });
  }
});

router.post("/", (req, res) => {
  try {
    const { campaignId, walletAddress, name, surname, dob, amount } = req.body;

    if (!campaignId && campaignId !== 0) {
      return res.status(400).json({ success: false, message: "campaignId is required." });
    }

    if (!walletAddress || !name || !surname || !dob || !amount) {
      return res.status(400).json({
        success: false,
        message: "walletAddress, name, surname, dob, and amount are required.",
      });
    }

    const donations = readDonations();

    const newDonation = {
      id: Date.now(),
      campaignId,
      walletAddress,
      name,
      surname,
      dob,
      amount,
      createdAt: new Date().toISOString(),
    };

    donations.push(newDonation);
    writeDonations(donations);

    res.status(201).json({
      success: true,
      message: "Donor details saved successfully.",
      data: newDonation,
    });
  } catch (error) {
    console.error("Failed to save donation:", error);
    res.status(500).json({ success: false, message: "Failed to save donation details." });
  }
});

export default router;