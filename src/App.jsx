import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import PortfolioBuilder from "./pages/PortfolioBuilder";
import PortfolioPage from "./pages/PortfolioPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Template selection */}
        <Route path="/builder/:profileId" element={<PortfolioBuilder />} />

        {/* Default portfolio */}
        <Route
          path="/portfolio/:profileId"
          element={<PortfolioPage />}
        />

        {/* Specific template portfolio */}
        <Route
          path="/portfolio/:profileId/:templateId"
          element={<PortfolioPage />}
        />

        {/* Invalid route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}