import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import campaignRoutes from "./routes/campaignRoutes.js";
import donationsRouter from "./routes/donations.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;



app.use(cors());
app.use(express.json());



app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Crowdfunding API is running",
    docs: {
      health: "GET /api/health",
      config: "GET /api/config",
      campaigns: "GET /api/campaigns",
      donators: "GET /api/campaigns/:id/donators",
      donations: "GET /api/donations",
      createDonation: "POST /api/donations"
    }
  });
});



app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "API is healthy"
  });
});



app.use("/api", campaignRoutes);

/* Donations routes */
app.use("/api/donations", donationsRouter);



app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});