import { Star, ShieldCheck, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";

type HeroProps = {
	title: string;
	subtitle: string;
	image: string;
};

function Hero({ title, subtitle, image }: HeroProps) {
	return (
		<section className="relative w-full h-screen overflow-hidden">
			{/* Background image */}
			<img
				src={image}
				alt={title}
				className="absolute inset-0 w-full h-full object-cover object-center scale-105"
			/>

			{/* Dark Overlay - Using a gradient for better text readability */}
			<div className="absolute inset-0 bg-black/40 lg:bg-gradient-to-r lg:from-black/70 lg:to-transparent" />

			{/* Content Container */}
			<div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12">
				{/* Flex Col with pt-20 to push content slightly above center as seen in image */}
				<div className="h-full flex flex-col justify-center pt-20 max-w-4xl">
					
					<h1 className="text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight">
						{title}
					</h1>

					<p className="mt-3 text-lg md:text-xl text-white/90 font-medium">
						{subtitle}
					</p>

					<div className="mt-10">
						<Link to="/get-quote">
							<button className="bg-[#ff4d4d] hover:bg-red-600 text-white px-8 py-4 rounded-md text-base font-bold transition-all shadow-lg uppercase tracking-wide cursor-pointer">
								Calculate Shipping Cost
							</button>
						</Link>
					</div>

					{/* Features Row */}
					<div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white font-semibold">
						<div className="flex items-center gap-2">
							<Star className="w-5 h-5 fill-white text-white" />
							<span className="text-sm md:text-base">5-Star Support</span>
						</div>
						<div className="flex items-center gap-2">
							<div className="bg-white rounded-full p-0.5">
								<ShieldCheck className="w-4 h-4 text-black" />
							</div>
							<span className="text-sm md:text-base">Insured Drivers</span>
						</div>
						<div className="flex items-center gap-2">
							<div className="bg-white rounded-full p-0.5">
								<DollarSign className="w-4 h-4 text-black" />
							</div>
							<span className="text-sm md:text-base">Great Prices</span>
						</div>
					</div>
					
				</div>
			</div>
		</section>
	);
}

export default Hero;