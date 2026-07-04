import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./app/App.tsx";
import AdminPanel from "./admin/AdminPanel.tsx";
import ReservationManagePage from "./pages/ReservationManagePage.tsx";
import InquiryPage from "./pages/InquiryPage.tsx";
import GuaranteePage from "./pages/GuaranteePage.tsx";
import PrivacyPage from "./pages/PrivacyPage.tsx";
import TermsPage from "./pages/TermsPage.tsx";
import CookiePage from "./pages/CookiePage.tsx";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/reservation-manage" element={<ReservationManagePage />} />
      <Route path="/inquiry" element={<InquiryPage />} />
      <Route path="/guarantee" element={<GuaranteePage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/cookies" element={<CookiePage />} />
    </Routes>
  </BrowserRouter>
);
