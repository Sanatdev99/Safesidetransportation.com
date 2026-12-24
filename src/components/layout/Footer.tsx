import { Phone } from "lucide-react";
import { Link } from "react-router-dom"; // Fixed: Must be capitalized Link
import { MapPin, Mail, Instagram, Twitter, Facebook, Linkedin } from "lucide-react";

function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#060314] to-[#0b0620] text-white">
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        {/* Top Grid */}
        <div className="grid gap-12 md:grid-cols-4">
          
          {/* Address Section */}
          <div>
            <h4 className="text-2xl font-semibold mb-6 text-white transition-colors hover:text-red-500 cursor-default">
              Address
            </h4>
            <ul className="space-y-4 text-gray-300">
              {/* Address - Links to Google Maps */}
              <li>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=4122+Chesapeake+Dr,+Aurora,+IL+60504" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-red-500 transition-colors group"
                >
                  <MapPin size={20} className="text-red-600 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-bold">4122 Chesapeake Dr, Aurora, IL 60504</span>
                </a>
              </li>

              {/* Phone - Click to Call */}
              <li>
                <a href="tel:6309126157" className="flex items-center gap-3 hover:text-red-500 transition-colors group">
                  <Phone size={20} className="text-red-600 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-bold">(630) 912-6157</span>
                </a>
              </li>

              {/* Email - Click to Mail */}
              <li>
                <a href="mailto:info@safesidetransportation.us" className="flex items-center gap-3 hover:text-red-500 transition-colors group">
                  <Mail size={20} className="text-red-600 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-bold break-all">info@safesidetransportation.us</span>
                </a>
              </li>
            </ul>

            {/* Social Icons Section */}
           <div className="flex gap-4 mt-8">
            {[
              { Icon: Facebook, href: "https://www.facebook.com/p/Safe-Side-Transportation-Inc-100090316893051/", color: "hover:bg-blue-700" },
              { Icon: Twitter, href: "https://x.com/SSTINCOFFICIAL", color: "hover:bg-black" },
              { Icon: Instagram, href: "https://www.instagram.com/safesidetransportation/", color: "hover:bg-pink-600" },
              { Icon: Linkedin, href: "https://seamless.ai/b/safe-side-transportation-inc-20192105", color: "hover:bg-blue-600" },
            ].map(({ Icon, href, color }, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 transition-all duration-300 ${color} hover:text-white hover:border-transparent hover:-translate-y-1 shadow-md`}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
          </div>

          {/* Services Section */}
          <div>
            <h4 className="text-2xl font-semibold mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-red-800 text-lg font-bold">
                  › Car Shipping
                </Link>
              </li>
              <li>
                <Link to="/services/motorcycle-shipping" className="hover:text-red-800 text-lg font-bold">
                  › Motorcycle Shipping
                </Link>
              </li>
              <li>
                <Link to="/services/rv-trailer-shipping" className="hover:text-red-800 text-lg font-bold">
                  › RV & Trailer Shipping
                </Link>
              </li>
              <li>
                <Link to="/services/boat-shipping" className="hover:text-red-800 text-lg font-bold">
                  › Boat Shipping
                </Link>
              </li>
              <li>
                <Link to="/services/heavy-equipment-shipping" className="hover:text-red-800 text-lg font-bold">
                  › Heavy Equipment Shipping
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="text-2xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li
                onClick={() => scrollToSection("how-it-works")}
                className="cursor-pointer hover:text-red-800 text-lg font-bold"
              >
                › How It Works
              </li>
              <li
                onClick={() => scrollToSection("average-rates")}
                className="cursor-pointer hover:text-red-800 text-lg font-bold"
              >
                › Average Rates
              </li>
              <li
                onClick={() => scrollToSection("faq")}
                className="cursor-pointer hover:text-red-800 text-lg font-bold"
              >
                › FAQ
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="text-2xl font-semibold mb-6">Contact us</h4>
            <div className="space-y-4">
              <Link to="/get-quote" className="block w-full">
                <button className="w-full bg-red-600 hover:bg-blue-700 transition-colors text-white py-3 text-sm font-medium cursor-pointer rounded-md">
                  Get An Instant Quote
                </button>
              </Link>
            <a href="tel:6309126157" className="w-full">
              <button className="w-full border border-red-600 hover:border-white text-white py-3 text-sm font-bold flex items-center justify-center gap-3 hover:bg-blue-600 transition-all cursor-pointer rounded-lg">
                <Phone size={18} className="text-red-600" />
                CALL +1 (630) 912-6157
              </button>
            </a>
            </div>
          </div>
        </div>

        {/* Divider and Bottom Bar */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between text-gray-400 gap-4">
          <p className="text-lg">
            ©{new Date().getFullYear()} Safe Side Transportation Inc | All Rights Reserved
          </p>
          <div className="flex gap-4 text-center text-lg">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms-and-condition" className="hover:text-white">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;