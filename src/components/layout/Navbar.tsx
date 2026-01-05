import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import ServicesDropDown from "./ServicesDropDown"
import MobileMenu from "./MobileMenu"

export default function Navbar() {
	const [servicesOpen, setServicesOpen] = useState(false)
	const [menuOpen, setMenuOpen] = useState(false)
	const location = useLocation()

	// Custom function to handle navigation from any page
	const handleNav = (id: string) => {
		if (location.pathname === "/") {
			// If on home page, scroll smoothly
			document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
		} else {
			// If on another page, go to home page with the hash
			window.location.href = `/#${id}`
		}
	}

	return (
		<>
			<header className="fixed top-0 w-full bg-white z-50 shadow-sm">
				<div className="max-w-7xl mx-auto px-4  flex items-center justify-between">

					{/* Logo */}
					<Link to="/" className="flex flex-col items-center group no-underline">
					<img 
						src="/images/logo4.jpg" 
						alt="Safe Side Transportation" 
						className="h-16 w-auto block transition-transform duration-300" 
					/>
					
					{/* The Subtext - "Safe Side Transportation Inc" */}
					<span className="text-[10px] sm:text-[12px] uppercase tracking-[0.15em] text-[#1a2b56] font-bold mt-0 leading-none text-center mb-5">
						Safe Side Transportation Inc
					</span>
					</Link>



					{/* Desktop Nav */}
					<nav className="hidden lg:flex items-center gap-8 text-sm font-medium relative">

						{/* Services */}
						<div
							className="relative cursor-pointer"
							onClick={() => setServicesOpen(!servicesOpen)}
						>
							<span className="flex items-center gap-2 text-sm uppercase hover:text-red-700">
								Services
								<i className="fa-solid fa-chevron-down text-xs" />
							</span>

							<ServicesDropDown
								open={servicesOpen}
								close={() => setServicesOpen(false)}
							/>
						</div>

						<button
							onClick={() => handleNav("how-it-works")}
							className="uppercase cursor-pointer hover:text-red-700"
						>
							How It Works
						</button>

						<button
							onClick={() => handleNav("rates")}
							className="uppercase cursor-pointer hover:text-red-700"
						>
							Average Rates
						</button>

						<button
							onClick={() => handleNav("faq")}
							className="uppercase cursor-pointer hover:text-red-700"
						>
							FAQ
						</button>

						{/* Clickable Phone Number */}
						<a 
							href="tel:1234567890" 
							className="flex items-center gap-2 text-[#1a2b56] hover:text-red-700 transition-colors font-bold"
						>
							<i className="fa-solid fa-phone text-xs"></i>
							(630) 912-6157
						</a>
					</nav>

					{/* Desktop CTA */}
					<div className="hidden lg:block">
						<Link
							to="/get-quote"
							className="bg-red-600 text-white px-6 py-3 text-sm font-medium rounded-lg hover:bg-blue-600"
						>
							Get A Free Quote
						</Link>
					</div>

					{/* Mobile Menu Icon */}
					<button
						onClick={() => setMenuOpen(true)}
						className="lg:hidden text-2xl cursor-pointer"
						aria-label="Open menu"
					>
						<i className="fa-solid fa-bars"></i>
					</button>

				</div>
			</header>

			{/* Mobile Menu */}
			<MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
		</>
	)
}