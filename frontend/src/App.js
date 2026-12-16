import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Analytics } from '@vercel/analytics/react';
import { Toaster } from "sonner";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import NoiseOverlay from "@/components/NoiseOverlay";

import ScalpCareReport from "@/pages/ScalpCareReport";
import FragranceReport from "@/pages/FragranceReport";
import HomeCare2030Report from "@/pages/HomeCare2030Report";
import HadagumiReport from "@/pages/HadagumiReport";
import ArginineReport from "@/pages/ArginineReport";
import DeodorantReport from "@/pages/DeodorantReport";
import AntibodiesReport from "@/pages/AntibodiesReport";
import LabNotes from "@/components/sections/LabNotes";
import HomePage from "@/pages/HomePage";
import FmcgPatentCaseStudy from "@/pages/FmcgPatentCaseStudy";
import CaseStudyPage from "@/pages/CaseStudyPage";
import ServicesPage from "@/pages/ServicesPage";
import ContactPage from "@/pages/ContactPage";

import "@/App.css";

function AppContent() {
  const isReport = ["/lab-notes/arginine-in-toothpaste", "/lab-notes/hadagumi-gummy-cleanser", "/lab-notes/home-care-2030", "/lab-notes/fragrance-activation-technologies", "/lab-notes/emerging-scalp-care-technologies", "/lab-notes/deodorant-signals", "/lab-notes/next-generation-antibodies-part-1", "/lab-notes/fmcg-patent-landscape", "/case/fmcg-patent-landscape"].includes(useLocation().pathname);
  return (
    <div className="App">

        {!isReport && <><CustomCursor /><NoiseOverlay /><Navbar /></>}
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/lab-notes" element={<LabNotes />} />
            <Route path="/lab-notes/home-care-2030" element={<HomeCare2030Report />} />
            <Route path="/lab-notes/hadagumi-gummy-cleanser" element={<HadagumiReport />} />
            <Route path="/lab-notes/arginine-in-toothpaste" element={<ArginineReport />} />
            <Route path="/lab-notes/fragrance-activation-technologies" element={<FragranceReport />} />
            <Route path="/lab-notes/deodorant-signals" element={<DeodorantReport />} />
            <Route path="/lab-notes/emerging-scalp-care-technologies" element={<ScalpCareReport />} />
            <Route path="/lab-notes/fmcg" element={<LabNotes category="FMCG" />} />
            <Route path="/lab-notes/next-generation-antibodies-part-1" element={<AntibodiesReport />} />
            <Route path="/lab-notes/pharma" element={<LabNotes category="Pharma" />} />
            <Route path="/lab-notes/fmcg-patent-landscape" element={<FmcgPatentCaseStudy />} />
            <Route path="/case/fmcg-patent-landscape" element={<Navigate to="/lab-notes/fmcg-patent-landscape" replace />} />
            <Route path="/case/:slug" element={<CaseStudyPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        
        {!isReport && <Footer />}
        
        <Toaster
          position="bottom-center"
          theme="dark"
          toastOptions={{
            style: {
              background: "#0a0a12",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.08)",
            },
          }}
        />

      
      {/* Vercel Web Analytics Component */}
      <Analytics />
    </div>
  );
}

function NormalizePath() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/{2,}/g, "/");
  if (pathname !== location.pathname) {
    return <Navigate replace to={{ pathname, search: location.search, hash: location.hash }} />;
  }
  return <AppContent />;
}

export default function App() {
  return <BrowserRouter><NormalizePath /></BrowserRouter>;
}
