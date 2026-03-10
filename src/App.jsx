import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Welcome from "./components/Welcome";
import ContentWrapper from "./components/ContentWrapper";
import Announcements from "./components/Announcements";
import StatsCards from "./components/StatsCards";
import ResearchAreas from "./components/ResearchAreas";
import Footer from "./components/Footer";
import AllAnnouncements from "./pages/AllAnnouncements";



import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function HomePage() {
  return (
    <>
      <Header />
      <HeroSection />

      <ContentWrapper>
        <Welcome/>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Announcements />
          <StatsCards />
        </div>
      </div>

      <ResearchAreas />
      </ContentWrapper>
      <Footer />
    </>
  );
}

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/all-announcements" element={<AllAnnouncements />} />
      </Routes>
  );
}

export default App
