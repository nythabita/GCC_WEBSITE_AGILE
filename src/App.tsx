import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router";
import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/footer";
import LearnPage from "./pages/LearnPage";
import ApplyPage from "./pages/ApplyPage";
import GrowPage from "./pages/GrowPage";
import DiscoverPage from "./pages/DiscoverPage";
import AboutPage from "./pages/AboutPage";
import AssessmentPage from "./pages/AssessmentPage";
import ProgramsPage from "./pages/ProgramsPage";
import GrowthWorkPage from "./pages/GrowthWorkPage";
import GrowthWorkJobPage from "./pages/GrowthWorkJobPage";
import GrowthWorkApplyPage from "./pages/GrowthWorkApplyPage";
import GrowthClientPage from "./pages/GrowthClientPage";
import GrowthCampPage from "./pages/GrowthCampPage";
import LoginPage from "./pages/LoginPage";
import MyApplicationsPage from "./pages/MyApplicationsPage";
import ProfilePage from "./pages/ProfilePage";
import ProgramForm from "./components/form/ProgramForm";
import { growthconnectForm } from "./data/forms/growthconnect-form";
import { growthcampForm } from "./data/forms/growthcamp-form";
import RequireAuth from "./auth/RequireAuth";

// Scroll to the hash target after client-side navigation (e.g. the drawer's "/#programs" link).
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  // The login flow is a full-screen experience (own back link, no site navbar/footer), as in the Figma export.
  const bare = useLocation().pathname === "/login";
  return (
    <>
      <ScrollToHash />
      {!bare && <Navbar />}
      <Routes>
        {/* Discover is the landing page; there is no separate Home page any more. */}
        <Route path="/" element={<DiscoverPage />} />
        <Route path="/discover" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/grow" element={<GrowPage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/pilih-program" element={<Navigate to="/assessment" replace />} />
        <Route path="/learn/growthcamp" element={<GrowthCampPage />} />
        <Route path="/learn/growthcamp/form" element={<RequireAuth><ProgramForm config={growthcampForm} /></RequireAuth>} />
        <Route path="/apply/growthwork" element={<GrowthWorkPage />} />
        <Route path="/apply/growthwork/:jobId" element={<GrowthWorkJobPage />} />
        <Route path="/apply/growthwork/:jobId/lamar" element={<RequireAuth><GrowthWorkApplyPage /></RequireAuth>} />
        <Route path="/apply/growthclient" element={<GrowthClientPage />} />
        <Route path="/apply/growthclient/form" element={<RequireAuth><ProgramForm config={growthconnectForm} /></RequireAuth>} />
        {/* Old program names (GrowthX → GrowthWork, GrowthConnect → GrowthClient). */}
        <Route path="/apply/growthx" element={<Navigate to="/apply/growthwork" replace />} />
        <Route path="/apply/growthx/form" element={<Navigate to="/apply/growthwork" replace />} />
        <Route path="/apply/growthconnect" element={<Navigate to="/apply/growthclient" replace />} />
        <Route path="/apply/growthconnect/form" element={<Navigate to="/apply/growthclient/form" replace />} />
        <Route path="/profil" element={<RequireAuth><ProfilePage /></RequireAuth>} />
        <Route path="/pengajuan" element={<RequireAuth><MyApplicationsPage /></RequireAuth>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<DiscoverPage />} />
      </Routes>
      {!bare && <Footer />}
    </>
  );
}
