import Hero from "../../components/sections/Hero"
import HowItWorks from "../../components/sections/HowItWorks"

import AverageRates from "../../components/sections/AverageRates"
import VehiclesDelivered from "../../components/sections/VehiclesDelivered"
import FAQ from "../../components/sections/FAQ"
import Testimonials from "../../components/sections/Testimonials"
import ServiceExplore from "../../components/sections/ServiceExplore"


function MotorcycleShipping() {
  const carServices = [
  { 
	title: "Open Motorcycle Shipping", 
	description: "Affordable, secure motorcycle transport on open trailers, ideal for standard bikes", 
	image: "/images/exploreopen.jpg" 
  },
  { 
    title: "ATV Shipping", 
    description: "Best transport solutions for ATVs and off-road vehicles, ensuring secure delivery", 
    image: "/images/atv.jpg" 
  },
  { 
    title: "Tricycle Motorcycle Shipping", 
    description: "Careful handling and shipping service for three-wheeled motorcycles", 
    image: "/images/dirtbike.jpg" 
  },
  { 
    title: "Enclosed Motorcycle Shipping", 
    description: "Premium, secure shipping in enclosed trailers, perfect for high-value and luxury motorcycles", 
    image: "/images/explore.enclosed.jpg" 
  },
  { 
    title: "Dirt Bike Shipping", 
    description: "Specialized shipping for dirt bikes, ensuring protection and safety", 
    image: "/images/tricycle.jpg" 
  },
  { 
    title: "Motorcycle With a Sidecar Shipping", 
    description: "Expert shipping for motorcycles with sidecars, providing additional protection and suppor", 
    image: "/images/sidecar.jpg" 
  },
];
  const motorcycleExamples = [
  {
    name: "Honda CB125",
    image: "/images/honda-cb125.jpg",
    from: "Houston, TX",
    to: "Chicago, IL",
    price: "$600",
  },
  {
    name: "Triumph Thruxton 1200",
    image: "/images/Triumph-Thruxton.jpg",
    from: "San Francisco, CA",
    to: "Denver, CO",
    price: "$650",
  },
  {
    name: "Moto Guzzi V7 Special",
    image: "/images/Moto-Guzzi-V7.jpg",
    from: "Los Angeles, CA",
    to: "Miami, FL",
    price: "$1200",
  },
]
const motorcycleFAQ = [
  {
    question: "Can I ship multiple motorcycles at once?",
    answer:
      "Yes, you can ship multiple motorcycles simultaneously. We offer discounts for bulk shipments and can arrange for all your bikes to be transported together, ensuring a cost-effective solution.",
  },
  {
    question: "How is the cost of motorcycle shipping calculated?",
    answer:
      "The cost is based on transport distance, shipping type (open or enclosed), motorcycle size, and the time of year. We offer competitive pricing and can provide a detailed quote upon request.",
  },
  {
    question: "What motorcycle shipping options do you offer?",
    answer:
      "We offer both open and enclosed motorcycle shipping. Open transport is more economical, while enclosed shipping provides added protection from weather and road debris.",
  },
  {
    question: "How do I prepare my motorcycle for shipping?",
    answer:
      "Clean your motorcycle, check for fluid leaks, secure the battery, and keep the gas tank no more than one-quarter full. Remove personal items and any non-permanent accessories.",
  },
  {
    question: "How long does motorcycle shipping take?",
    answer:
      "Transit time depends on route and distance. Carriers typically travel 400–500 miles per day. Cross-country motorcycle shipping usually takes 1–2 weeks, while shorter routes may be quicker.",
  },
]

  return (
    <>
      <Hero
        title="Top Rated Nationwide
Motorcycle Transportation Services"
        subtitle="Save up to 25% on your motorcycle shipping with Safe Side Transportation Inc"
        image="/images/bike-bg.jpg"
      />
      <Testimonials />
      <ServiceExplore 
        mainTitle="Motorcycle shipping" 
        subTitle="We Can Offer You"
        centerImage="/images/bike55.jpg"
        services={carServices}
        />
      <HowItWorks
        heading="How Does"
        highlight="Motorcycle Shipping"
        subheading="Safe motorcycle transport in 3 simple steps"
        steps={[
          {
            number: "01",
            title: "Quote & Booking",
            description:
              "Begin with a simple quote. Provide your motorcycle details and the pickup and delivery locations. We’ll create a personalized quote and walk you through the booking process. Once confirmed, we’ll set up all necessary arrangements for a seamless transit.",
            image: "/images/Motorcycle-img.jpg"
          },
          {
            number: "02",
            title: "Motorcycle Pick-up",
            description:
              "The assigned professional driver will arrive to the negotiated location as scheduled to pick up your bike. You’ll receive regular updates, including the driver’s details, detailed info on motorcycle preparation to the shipping process for peace of mind, ensuring your iron baby is handled with the utmost care.",
            image: "/images/motorcycle-shipping.jpg",
            reverse: true
          },
          {
            number: "03",
            title: "Door-to-Door Delivery",
            description:
              "As delivery approaches, the carrier will contact you to coordinate the drop-off exact location and time. Inspect your motorcycle upon arrival, complete any necessary paperwork, and share your experience with us. Your feedback drives our commitment to serve you better. If there are any new damages, contact your shipping agent, and we will assist you in submitting a claim to the carrier's insurance company.",
            image: "/images/motorcycle-shipping2.jpg"
          }
        ]}
      />
      <AverageRates
        heading="How Much Does it Cost to"
        highlight="Ship a Motorcycle?"
        distanceRows={[
            {
            origin: "San Francisco, CA",
            destination: "Denver, CO",
            cost: "$650",
            perMile: "$0.43",
            },
            {
            origin: "Denver, CO",
            destination: "Austin, TX",
            cost: "$725",
            perMile: "$0.48",
            },
            {
            origin: "Austin, TX",
            destination: "Atlanta, GA",
            cost: "$600",
            perMile: "$0.40",
            },
            {
            origin: "Atlanta, GA",
            destination: "New York, NY",
            cost: "$800",
            perMile: "$0.53",
            },
            {
            origin: "New York, NY",
            destination: "Minneapolis, MN",
            cost: "$950",
            perMile: "$0.63",
            },
            {
            origin: "Minneapolis, MN",
            destination: "Seattle, WA",
            cost: "$1100",
            perMile: "$0.73",
            },
            {
            origin: "Seattle, WA",
            destination: "San Francisco, CA",
            cost: "$775",
            perMile: "$0.52",
            },
        ]}
        timeRows={[
            { mileage: "0 - 799 Miles", days: "1 - 2 Days" },
            { mileage: "800 - 1499 Miles", days: "2 - 4 Days" },
            { mileage: "1500 - 2399 Miles", days: "4 - 6 Days" },
            { mileage: "2400 Miles and Up", days: "6 - 10 Days" },
        ]}
        />
       <VehiclesDelivered
          title="Motorcycles We Delivered"
          items={motorcycleExamples}
        />
        <FAQ title="FAQ" items={motorcycleFAQ} />


      
      
    </>
  )
}

export default MotorcycleShipping
