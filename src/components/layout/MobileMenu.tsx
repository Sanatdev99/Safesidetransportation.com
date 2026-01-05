import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

type Props = {
  open: boolean
  onClose: () => void
}

function MobileMenu({ open, onClose }: Props) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden"
    else document.body.style.overflow = "unset"
  }, [open])

  const handleMobileNav = (id: string) => {
    onClose()
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = `/#${id}`
    }
  }

  return (
    <div
      className={`fixed inset-0 z-[100] transition-all duration-500 ${
        open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      {/* Premium Glassmorphism Background */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-white/60 backdrop-blur-xl transition-opacity duration-500"
      />

      {/* Modern Menu Panel */}
      <div
        className={`relative h-full w-full flex flex-col justify-center px-8 transition-all duration-700 transform ${
          open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        {/* Close Button - Floating Style */}
        <button
          onClick={onClose}
          className="absolute top-6 right-8 w-12 h-12 flex items-center justify-center rounded-full bg-black text-white shadow-2xl transition-transform active:scale-90"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-6">
          
          {/* Services Section - NOW AT TOP */}
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Expert Solutions</p>
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-4 text-4xl font-bold text-[#1a2b56] hover:text-red-600 transition-colors"
            >
              Our Services
              <i className={`fa-solid fa-chevron-down text-xl transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            {servicesOpen && (
              <div className="flex flex-col gap-5 pl-4 animate-in fade-in slide-in-from-top-4 duration-300">
                <Link to="/" onClick={onClose} className="text-xl text-gray-600 font-semibold hover:text-red-600">
                  Car Shipping
                </Link>
                <Link to="/services/motorcycle-shipping" onClick={onClose} className="text-xl text-gray-600 font-semibold hover:text-red-600">
                  Motorcycle Shipping
                </Link>
                <Link to="/services/rv-trailer-shipping" onClick={onClose} className="text-xl text-gray-600 font-semibold hover:text-red-600">
                  RV & Trailer Shipping
                </Link>
                <Link to="/services/boat-shipping" onClick={onClose} className="text-xl text-gray-600 font-semibold hover:text-red-600">
                  Boat Shipping
                </Link>
                <Link to="/services/heavy-equipment-shipping" onClick={onClose} className="text-xl text-gray-600 font-semibold hover:text-red-600">
                  Heavy Equipment Shipping
                </Link>
              </div>
            )}
          </div>

          <div className="h-[1px] w-full bg-gray-200 my-2" />

          {/* Other Navigation Content */}
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-4">Quick Links</p>
            
            <button 
              onClick={() => handleMobileNav("how-it-works")}
              className="block text-3xl font-bold text-[#1a2b56] hover:text-red-600 transition-colors text-left"
            >
              How It Works
            </button>

            <button 
              onClick={() => handleMobileNav("rates")}
              className="block text-3xl font-bold text-[#1a2b56] hover:text-red-600 transition-colors text-left"
            >
              Rates
            </button>

            <button 
              onClick={() => handleMobileNav("faq")}
              className="block text-3xl font-bold text-[#1a2b56] hover:text-red-600 transition-colors text-left"
            >
              FAQ
            </button>

            {/* Clickable Phone Number */}
            <a 
              href="tel:6309126157" 
              className="block text-3xl font-bold text-[#1a2b56] hover:text-red-600 transition-colors text-left pt-2"
            >
              <span className="text-red-600 mr-2">
                <i className="fa-solid fa-phone text-2xl"></i>
              </span>
              (630) 912-6157
            </a>
          </div>

          {/* Main CTA */}
          <Link
            to="/get-quote"
            onClick={onClose}
            className="mt-4 bg-red-600 text-white py-5 px-8 rounded-2xl text-center text-lg font-bold shadow-xl shadow-red-200 hover:bg-red-700 transition-all active:scale-95"
          >
            Get A Free Quote
          </Link>
        </nav>

        {/* Footer info in menu */}
        <div className="absolute bottom-10 left-8 right-8 flex justify-between items-center text-gray-400">
          <span className="text-xs font-bold uppercase tracking-widest">Safe Side Transportation</span>
          <div className="flex gap-4">
            <i className="fa-brands fa-facebook-f text-lg"></i>
            <i className="fa-brands fa-instagram text-lg"></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu