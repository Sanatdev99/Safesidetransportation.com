import React from "react";
import { Link } from "react-router-dom";

interface ServiceItem {
  title: string;
  description: string;
  image: string; 
}

interface ServiceExploreProps {
  mainTitle: string;
  subTitle: string;
  centerImage: string;
  services: ServiceItem[];
}

const ServiceExplore: React.FC<ServiceExploreProps> = ({
  mainTitle,
  subTitle,
  centerImage,
  services,
}) => {
  // Split services for a balanced 3-left, 3-right layout
  const leftServices = services.slice(0, 3);
  const rightServices = services.slice(3, 6);

  return (
	<section className="py-24 px-4 bg-[#f8fbff] overflow-hidden">
	  <div className="max-w-7xl mx-auto text-center">
		{/* Header */}
		<h2 className="text-4xl md:text-5xl font-bold text-[#0a1d4a]">
		  Explore <span className="text-[#2563eb]">{mainTitle}</span>
		</h2>
		<p className="text-4xl md:text-5xl font-bold mt-4 text-black mb-20">
		  {subTitle}
		</p>

		{/* --- MOBILE VIEW (Vertical List) --- */}
		<div className="flex flex-col gap-10 md:hidden text-left max-w-md mx-auto">
		  {services.map((service, index) => (
			<div key={index} className="flex items-center gap-5">
			  <div className="flex-shrink-0 w-20 h-20 rounded-full border-2 border-[#0a1d4a] bg-white flex items-center justify-center p-3 shadow-sm">
				<img src={service.image} alt="" className="w-full h-full object-contain" />
			  </div>
			  <div>
				<h4 className="font-bold text-xl text-[#0a1d4a]">{service.title}</h4>
				<p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
			  </div>
			</div>
		  ))}
		</div>

		{/* --- DESKTOP VIEW (Balanced Split Layout) --- */}
		<div className="hidden md:flex items-center justify-center gap-12 min-h-[600px] relative">
		  
		  {/* Left Column (3 Items) */}
		  <div className="flex flex-col gap-16 w-2/3 text-right">
			{leftServices.map((service, index) => (
			  <div key={index} className="flex items-center justify-end gap-6 group">
				<div className="order-2 flex-shrink-0 w-24 h-24 rounded-full border-2 border-[#0a1d4a] bg-white flex items-center justify-center p-4 shadow-lg transition-transform group-hover:scale-120">
				  <img src={service.image} alt="" className="w-full h-full object-contain" />
				</div>
				<div className="order-1 max-w-[400px]">
				  <h4 className="font-bold text-2xl text-[#0a1d4a] mb-1">{service.title}</h4>
				  <p className="text-[20px] text-gray-400 font-medium leading-relaxed">{service.description}</p>
				</div>
			  </div>
			))}
		  </div>

		  {/* Center Image with Circle Border */}
		  <div className="relative z-10 w-[480px] h-[480px] flex-shrink-0">
			 {/* The thin gray circle background */}
			 <div className="absolute inset-[-40px] border border-gray-600 rounded-full -z-10" />
			 
			 <div className="w-full h-full rounded-full border-[10px] border-white shadow-2xl overflow-hidden">
				<img
				  src={centerImage}
				  alt={mainTitle}
				  className="w-full h-full object-cover"
				/>
			 </div>
		  </div>

		  {/* Right Column (3 Items) */}
		  <div className="flex flex-col gap-16 w-2/3 text-left">
			{rightServices.map((service, index) => (
			  <div key={index} className="flex items-center justify-start gap-6 group">
				<div className="flex-shrink-0 w-24 h-24 rounded-full border-2 border-[#0a1d4a] bg-white flex items-center justify-center p-4 shadow-lg transition-transform group-hover:scale-120">
				  <img src={service.image} alt="" className="w-full h-full object-cover" />
				</div>
				<div className="max-w-[600px]">
				  <h4 className="font-bold text-2xl text-[#0a1d4a] mb-1">{service.title}</h4>
				  <p className="text-[20px] text-gray-400 font-medium leading-relaxed">{service.description}</p>
				</div>
			  </div>
			))}
		  </div>

		</div>

		{/* Bottom CTA Button */}
		<div className="hidden lg:block">
			<Link to="/get-quote">
				<button className="bg-[#ff4d4d] hover:bg-[#ff3333] text-white font-bold py-4 px-14 rounded-md transition-all shadow-lg text-lg transform cursor-pointer hover:scale-105">
				Get Free Quotes
				</button>
			</Link>
		</div>
	  </div>
	</section>
  );
};

export default ServiceExplore;