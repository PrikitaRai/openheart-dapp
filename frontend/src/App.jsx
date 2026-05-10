import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import HomePage from "./pages/HomePage";
import CreateCampaignPage from "./pages/CreateCampaignPage";
import LogoutPage from "./pages/LogoutPage";
import DonationsPage from "./pages/DonationsPage";

function AppLayout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="create" element={<CreateCampaignPage />} />
          <Route path="logout" element={<LogoutPage />} />
          <Route path="*" element={<Navigate to="/app" replace />} />
          <Route path="donations" element={<DonationsPage />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app/*" element={<AppLayout />} />
    </Routes>
  );
}