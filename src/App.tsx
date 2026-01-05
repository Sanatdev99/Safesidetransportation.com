import { Routes, Route, } from "react-router-dom";
import ScrollToTop from "./components/layout/ScrollToTop";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CarShipping from "./pages/services/CarShipping";
import MotorcycleShipping from "./pages/services/MotorcycleShipping";
import RvTrailerShipping from "./pages/services/RvTrailerShipping";
import BoatShipping from "./pages/services/Boatshipping";
import HeavyEquipmentShipping from "./pages/services/HeavyEquipmentShipping";
import QuotePage from "./components/sections/QuotePage";
import PrivacyPolicy from "./pages/services/PrivacyPolicy";
import TermsConditions from "./pages/services/TermsAndConditions";

function App() {
  return (
    <>
      <ScrollToTop />
      
      {/* Show Navbar ONLY if NOT on quote page */}
       <Navbar />

      <Routes>
        <Route path="/" element={<CarShipping />} />
        <Route path="/services/motorcycle-shipping" element={<MotorcycleShipping />} />
        <Route path="/services/rv-trailer-shipping" element={<RvTrailerShipping />} />
        <Route path="/services/boat-shipping" element={<BoatShipping />} />
        <Route path="/services/heavy-equipment-shipping" element={<HeavyEquipmentShipping />} />
      <Route path="/get-quote" element={<QuotePage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-and-condition" element={<TermsConditions />} />
      </Routes>

      {/* Show Footer ONLY if NOT on quote page */}
      <Footer />
    </>
  );
}

export default App;