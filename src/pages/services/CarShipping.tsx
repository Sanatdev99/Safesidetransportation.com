import Hero from "../../components/sections/Hero"
import HowItWorks from "../../components/sections/HowItWorks"
import AverageRates from "../../components/sections/AverageRates"
import FAQ from "../../components/sections/FAQ"
import VehiclesDelivered, { type Vehicle } from "../../components/sections/VehiclesDelivered"
import Testimonials from "../../components/sections/Testimonials"
import ServiceExplore from "../../components/sections/ServiceExplore"

function CarShipping() {
  const carServices = [
    { 
      title: "Open car shipping", 
      description: "Cost-effective, reliable auto transport on open trailers for all vehicle types", 
      image: "/images/exploreopen.jpg" 
    },
    { 
      title: "Classic car shipping", 
      description: "Dedicated transport for vintage cars, preserving their pristine condition", 
      image: "/images/exploreluxury.jpg" 
    },
    { 
      title: "Enclosed car shipping", 
      description: "Secure, fully insured transport in covered trailers, perfect for high-value vehicles", 
      image: "/images/explore.enclosed.jpg" 
    },
    { 
      title: "Luxury & Exotic car shipping", 
      description: "Custom shipping with extensive insurance for luxury and exotic vehicles", 
      image: "/images/exploreclassic.jpg" 
    },
    { 
      title: "Cross country car shipping", 
      description: "Premier nationwide vehicle transport offering door-to-door service", 
      image: "/images/explore.cross.jpg" 
    },
    { 
      title: "Inoperable car shipping", 
      description: "Expert transport for non-operational vehicles, ensuring safe handling", 
      image: "/images/explore.inoperable.jpg" 
    },
  ];

  const carExamples: Vehicle[] = [
    {
      name: "Plymouth Barracuda",
      image: "/images/Mustang.jpg",
      from: "Houston, TX",
      to: "Chicago, IL",
      price: "$750",
    },
    {
      name: "Cadillac Escalade-V ESV",
      image: "/images/Cadilac.jpg",
      from: "Los Angeles, CA",
      to: "Miami, FL",
      price: "$1750",
    },
    {
      name: "Tesla Model 3",
      image: "/images/Tesla.jpg",
      from: "San Francisco, CA",
      to: "Denver, CO",
      price: "$950",
    },
  ];

  const carFAQs = [
    {
      question: "What types of vehicles can you ship?",
      answer: "We can ship virtually any vehicle that rolls, rides, or can be towed. From everyday sedans and SUVs to heavy-duty trucks, luxury and exotic cars, and cherished classics — even motorcycles, RVs, boats, and non‑running vehicles. If it looks like a car or is towable, Safe Side Transportation has the equipment and expertise to move it safely nationwide.",
    },
    {
      question: "How is the cost of shipping a car determined?",
      answer: "Pricing depends on distance, vehicle size and weight, transport type, seasonality, and current demand.",
    },
    {
      question: "Can I put personal items inside my car?",
      answer: "Yes, personal items up to 100 lbs are allowed. They must be secured below window level and disclosed in advance.",
    },
    {
      question: "How should I prepare my car for shipping?",
      answer: "Clean the vehicle, document existing damage, disable alarms, remove personal items, and keep fuel under 1/4 tank.",
    },
    {
      question: "How long does car shipping take?",
      answer: "Carriers typically travel 400–500 miles per day. Cross-country shipments usually take 7–14 days.",
    },
  ];

  return (
    <>
      <Hero
        title="Top Rated Nationwide Car Shipping, To Anywhere"
        subtitle="Save up to 25% on your car shipping costs with Safe Side Transportation Inc"
        image="/images/trailers.jpg" />

      <Testimonials />

      <div id="services">
        <ServiceExplore 
          mainTitle="Car Shipping" 
          subTitle="We Can Offer You"
          centerImage="/images/explorecenterimg.jpg"
          services={carServices}
        />
      </div>

      <div id="how-it-works">
        <HowItWorks
          heading="How Does"
          highlight="Car Shipping"
          subheading="3 simple steps to ship your car to its destination"
          steps={[
            {
              number: "01",
              title: "Quote & Booking",
              description: "Begin with a simple quote. Submit your vehicle details and preferred pickup and delivery locations. We'll create a customized quote and guide you through the booking process. Once confirmed, we arrange everything for a smooth transit.",
              image: "/images/Quote-Booking.svg"
            },
            {
              number: "02",
              title: "Car Pick-up",
              description: "The assigned reliable carrier will arrive as scheduled to collect your vehicle. You'll receive regular updates and carrier details, ensuring peace of mind. We guarantee careful handling of your vehicle.",
              image: "/images/Car-Pick-up.svg",
              reverse: true
            },
            {
              number: "03",
              title: "Reunite With Your Ride",
              description: "As your car’s delivery nears, our dedicated dispatcher will arrange the drop-off. Inspect your vehicle upon arrival, complete any needed paperwork, and let us know how we did. If there are any new damages, contact your shipping agent and we will assist you in submitting a claim.",
              image: "/images/Reunite-With-Your-Ride.svg"
            }
          ]} />
      </div>

      <div id="rates">
        <AverageRates
          heading="How Much Does it Cost to"
          highlight="Ship a Car?"
          distanceRows={[
            { origin: "Los Angeles, CA", destination: "New York, NY", cost: "$1850", perMile: "$0.66" },
            { origin: "New York, NY", destination: "Chicago, IL", cost: "$400", perMile: "$0.51" },
            { origin: "Chicago, IL", destination: "Miami, FL", cost: "$650", perMile: "$0.53" },
            { origin: "Miami, FL", destination: "Dallas, TX", cost: "$450", perMile: "$0.52" },
            { origin: "Dallas, TX", destination: "Boston, MA", cost: "$875", perMile: "$0.49" },
            { origin: "Boston, MA", destination: "Seattle, WA", cost: "$2050", perMile: "$0.70" },
            { origin: "Seattle, WA", destination: "Los Angeles, CA", cost: "$725", perMile: "$0.58" },
          ]}
          timeRows={[
            { mileage: "0 - 799 Miles", days: "1 - 2 Days" },
            { mileage: "800 - 1499 Miles", days: "2 - 4 Days" },
            { mileage: "1500 - 2399 Miles", days: "4 - 6 Days" },
            { mileage: "2400 Miles and Up", days: "6 - 10 Days" },
          ]} />
      </div>

      <VehiclesDelivered title="Vehicles We Delivered" items={carExamples} />

      <div id="faq">
        {carFAQs.length > 0 && <FAQ title="FAQ" items={carFAQs} />}
      </div>
    </>
  );
}

export default CarShipping