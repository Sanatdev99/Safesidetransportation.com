import { Routes, Route, } from "react-router-dom";
import ScrollToTop from "./components/layout/ScrollToTop";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import MotorcycleShipping from "./pages/services/MotorcycleShipping";
import RvTrailerShipping from "./pages/services/RvTrailerShipping";
import BoatShipping from "./pages/services/Boatshipping";
import HeavyEquipmentShipping from "./pages/services/HeavyEquipmentShipping";
import PrivacyPolicy from "./pages/services/PrivacyPolicy";
import TermsConditions from "./pages/services/TermsAndConditions";

// The homepage is now the static page in index.html. When the app links to "/",
// load that page for real instead of rendering the old React homepage.
function NewHome() {
  window.location.replace("/" + window.location.search + window.location.hash);
  return null;
}

// The quote form lives on the new homepage. Links in emails to /get-quote are redirected in vercel.json;
// this covers the quote buttons inside the app.
function NewQuoteForm() {
  window.location.replace("/#quote");
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      
      {/* Show Navbar ONLY if NOT on quote page */}
       <Navbar />

      <Routes>
        <Route path="/" element={<NewHome />} />
        <Route path="/services/motorcycle-shipping" element={<MotorcycleShipping />} />
        <Route path="/services/rv-trailer-shipping" element={<RvTrailerShipping />} />
        <Route path="/services/boat-shipping" element={<BoatShipping />} />
        <Route path="/services/heavy-equipment-shipping" element={<HeavyEquipmentShipping />} />
      <Route path="/get-quote" element={<NewQuoteForm />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-and-condition" element={<TermsConditions />} />
      </Routes>

      {/* Show Footer ONLY if NOT on quote page */}
      <Footer />
    </>
  );
}

export default App;