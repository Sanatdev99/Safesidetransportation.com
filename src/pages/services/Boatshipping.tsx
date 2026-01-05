import Hero from "../../components/sections/Hero"
import HowItWorks from "../../components/sections/HowItWorks"
import ServiceExplore from "../../components/sections/ServiceExplore"
import AverageRates from "../../components/sections/AverageRates"
import VehiclesDelivered, { type Vehicle } from "../../components/sections/VehiclesDelivered"
import FAQ from "../../components/sections/FAQ"
import Testimonials from "../../components/sections/Testimonials"

interface FAQType {
  question: string;
  answer: string;
}


function BoatShipping() {
const boatServices = [
  { 
	title: "Yacht Hauling", 
	description: "Tailored handling for yachts, ensuring secure and pristine delivery", 
	image: "/images/Yacht-Hauling.svg" 
  },
  { 
    title: "Sailboat Transport", 
    description: "Custom transport solutions for sailboats, equipped with secure fastenings", 
    image: "/images/Sailboat.svg" 
  },
  { 
    title: "PWC, Ski & Jet Boat Hauling", 
    description: "Quick and safe delivery for small crafts, including jet skis", 
    image: "/images/PWC.svg" 
  },
  { 
    title: "Walkaround Boat Transport", 
    description: "Though is rarely shipped, but we have expert carriers that can transport it", 
    image: "/images/Walkaround.svg" 
  },
  { 
    title: "Bowrider & Deck Boats Hauling", 
    description: "Whether the boat is in marine or on stands we can easily transport it", 
    image: "/images/Bowrider.svg" 
  },
  { 
    title: "Pontoon Boats Transport", 
    description: "Specialized care for pontoons, ensuring safe and effective transportation", 
    image: "/images/Pontoon.svg" 
  },
];

  const boatExamples: Vehicle[] = [
  {
    name: "Chris-Craft Corsair 34", 
    image: "/images/boat5.jpg",
    from: "Newport, RI",
    to: "Boston, MA",
    price: "$575",
  },
  {
    name: "Grady-White Canyon 456", 
    image: "/images/boat6.jpg",
    from: "Tampa, FL",
    to: "Charleston, SC",
    price: "$1,950",
  },
  {
    name: "Sea Ray Sundancer 320", 
    image: "/images/boat7.jpg",
    from: "Miami, FL",
    to: "Tampa, FL",
    price: "$1075",
  },
]
  const boatFAQs: FAQType[] = [
  {
    question: "What types of boats can you transport?",
    answer:
      "We handle a wide variety of vessels including yachts, sailboats, fishing boats, jet skis, and pontoon boats across all 48 states.",
  },
  {
    question: "How do I prepare my boat for transport?",
    answer:
      "Ensure your boat is clean, all personal items are removed, and any loose items are secured. Also, make sure that electronics are disconnected, and the fuel tank is no more than a quarter full.",
  },
  {
    question: "Can I ship my sailboat if it's in the marina?",
    answer:
      "Absolutely, we can deliver your boat directly to or from marinas or other specific water access areas as requested.",
  },
  {
    question: "Is my boat insured during transport?",
    answer:
      "Yes, comprehensive insurance coverage is included for each transport, protecting your vessel from pick-up to delivery against any unforeseen incidents.",
  },
  {
    question: "Can I ship personal items inside my boat?",
    answer:
      "For safety and insurance reasons, we recommend not shipping personal items inside your boat. If necessary, all items must be properly secured and will be transported at your own risk.",
  },
  {
    question: "How long will it take to ship my boat?",
    answer:
      "The transit time depends on the distance and your specific requirements. Typically, coast-to-coast transport can take from 7 to 14 days. We'll provide a more accurate timeline when you book your shipment.",
  },
];
  return (
	<>
	  <Hero
		title="Top Rated Nationwide Boat Shipping, To Anywhere"
		subtitle="Save up to 25% on your Boat shipping costs with Safe Side Transportation"
		image="/images/boat2.jpg" />

	  <Testimonials />
	  <ServiceExplore 
		mainTitle="Boat Shipping" 
		subTitle="We Can Offer You"
		centerImage="/images/boat9.jpg"
		services={boatServices}
	   />
	  <HowItWorks
		heading="How Does"
		highlight="Boat Hauling "
		subheading="3 simple steps to ship your boat to its destination"
		steps={[
		  {
			number: "01",
			title: "Quote & Booking",
			description: "Initiate your shipment with a personalized quote. Given the complexities of heavy equipment transport, we recommend booking well in advance.Provide us with details about the equipment, including size, weight, and specific transportation needs, along with the pick-up and drop-off locations. Our team will meticulously plan every detail to ensure a smooth operation.",
			image: "/images/boat11.jpg"
		  },
		  {
			number: "02",
			title: "Boat Pick-up",
			description: "Once your transport date is scheduled, our logistics team will coordinate with you to finalize preparations. We’ll inform you of the carrier’s details, ensuring you have everything you need before the pick-up occurs. Your point of contact will guide you through any necessary preparations to secure your equipment for transit.",
			image: "/images/boat3.jpg",
			reverse: true
		  },
		  {
			number: "03",
			title: "Delivery & Reunion",
			description: "Expect a call from our team as your equipment nears its destination to arrange the final details of the drop-off. While the delivery date is planned, flexibility may be necessary due to the nature of long-haul transport. Upon arrival, conduct a thorough inspection of the equipment, finalize any documentation and contribute feedback that could assist others in their hauling decisions.",
			image: "/images/boat4.jpg"
		  }
		]} />
	  <AverageRates
		heading="How Much Does it Cost to"
		highlight="Ship a Boat?"
		distanceRows={[
			{
			origin: "Fort Lauderdale, FL",
			destination: "Miami, FL",
			cost: "$350",
			perMile: "$10.62",
			},
			{
			origin: "Miami, FL",
			destination: "Tampa, FL",
			cost: "$875",
			perMile: "$3.15",
			},
			{
			origin: "Tampa, FL",
			destination: "Charleston, SC",
			cost: "$1250",
			perMile: "$2.75",
			},
			{
			origin: "Charleston, SC",
			destination: "Annapolis, MD",
			cost: "$1430",
			perMile: "$2.52",
			},
			{
			origin: "Annapolis, MD",
			destination: "Newport, RI",
			cost: "$1160",
			perMile: "$2.96",
			},
			{
			origin: "Newport, RI",
			destination: "Boston, MA",
			cost: "$575",
			perMile: "$7.75",
			},
			{
			origin: "Boston, MA",
			destination: "Portland, ME",
			cost: "$700",
			perMile: "$6.23",
			},
		]}
		timeRows={[
			{ mileage: "0 - 799 Miles", days: "1 - 3 Days" },
			{ mileage: "800 - 1499 Miles", days: "2 - 5 Days" },
			{ mileage: "1500 - 2399 Miles", days: "5 - 8 Days" },
			{ mileage: "2400 Miles and Up", days: "8 - 14 Days" },
		]}
		/>
	  {/* Other sections */}
	  <VehiclesDelivered title="Boats We Delivered" items={boatExamples} />
	  {/* Conditionally render FAQ only if data exists */}
	  {boatFAQs.length > 0 && <FAQ title="FAQ" items={boatFAQs} />}
	</>
		
	);
}

export default BoatShipping