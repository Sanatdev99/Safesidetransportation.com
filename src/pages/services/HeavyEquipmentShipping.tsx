import Hero from "../../components/sections/Hero"
import HowItWorks from "../../components/sections/HowItWorks"
import AverageRates from "../../components/sections/AverageRates"
import VehiclesDelivered, { type Vehicle } from "../../components/sections/VehiclesDelivered"
import FAQ from "../../components/sections/FAQ"
import Testimonials from "../../components/sections/Testimonials"
import ServiceExplore from "../../components/sections/ServiceExplore"

function HeavyEquipmentShipping() {
  const carServices = [
  { 
	title: "Construction Equipment Shipping", 
	description: "Tailored handling for yachts, ensuring secure and pristine delivery", 
	image: "/images/construction.jpg" 
  },
  { 
    title: "Mining Equipment Hauling", 
    description: "Precision hauling for mining equipment like shovels, dozers, and graders", 
    image: "/images/mining.jpg" 
  },
  { 
    title: "Paving Equipment Hauling", 
    description: "Efficient transport of paving machinery including reclaimers and spreaders", 
    image: "/images/paving.jpg" 
  },
  { 
    title: "Agricultural Equipment Transport", 
    description: "Reliable movement of agricultural tools like mowers, combines, and moret", 
    image: "/images/agricultural.jpg" 
  },
  { 
    title: "Farm Equipment Transport", 
    description: "Dedicated delivery for farm essentials such as tractors and balers", 
    image: "/images/farming.jpg" 
  },
  { 
    title: "Oversize Equipment Shipping", 
    description: "Expert handling of oversized loads, including aircraft and helicopters", 
    image: "/images/oversize.jpg" 
  },
];

const heavyEquipmentExamples: Vehicle[] = [
  {
    name: "Berger Kraus BK800B", 
    image: "/images/equipment.jpg",
    from: "Chicago, IL",
    to: "Detroit, MI",
    price: "$1,200",
  },
  {
    name: "Warren Cat", 
    image: "/images/equipment2.jpg",
    from: "Chicago, IL",
    to: "St. Louis, MO",
    price: "$1,650", 
  },
  {
    name: "Challenger MT845E",
    image: "/images/equipment3.jpg",
    from: "Chicago, IL",
    to: "Miami, FL",
    price: "$4,650", 
  },
]
const heavyEquipmentFAQ = [
  {
    id: "faq-1",
    question: "How far in advance is it better to book the shipment?",
    answer: "Recommended to book the transportation is a month ahead of the available shipping dates. But you can request and start planning the shipment as soon as you know the addresses for pick up and drop off and the vehicle you will ship."
  },
  {
    id: "faq-2",
    question: "How much does it cost to haul heavy equipment?",
    answer: "The cost depends on the size and weight of the equipment, the distance of the haul, and the type of transport required. We provide customized quotes to ensure accurate pricing based on your specific needs."
  },
  {
    id: "faq-3",
    question: "What should I do to prepare my equipment for transport?",
    answer: "Ensure your equipment is clean and secure all loose parts. Check fluid levels, disconnect batteries, and ensure the equipment is operable if necessary for loading and unloading."
  },
  {
    id: "faq-4",
    question: "Do you offer expedited shipping for urgent heavy equipment deliveries?",
    answer: "Yes, we offer expedited shipping options for when time is critical. Contact us to discuss your specific timeline requirements, and we'll accommodate your needs."
  },
  {
    id: "faq-5",
    question: "Are there any restrictions on the type of equipment you cannot transport?",
    answer: "Generally, we can transport almost any type of heavy equipment. However, extremely large or unusual items may require special arrangements. Please contact us with the details to discuss feasibility."
  },
  {
    id: "faq-6",
    question: "How long does it take to transport heavy equipment across the country?",
    answer: "Transit times vary based on the route and distance. Typically, coast-to-coast transport can take from 7 to 14 days. We'll provide a more accurate timeline when you book your shipment."
  }
];
  return (
    <>
      <Hero
        title="Top Rated Nationwide
Heavy Equipment Hauling Services"
        subtitle="Save up to 25% on your transportation with Safe Side Transportation Inc"
        image="/images/heavyequipment.jpg"
      />
       <Testimonials />
        <ServiceExplore 
        mainTitle="Heavy Equipment " 
        subTitle="We Can Offer You"
        centerImage="/images/equipment4.jpg"
        services={carServices}
        />
      <HowItWorks
        heading="How Does"
        highlight="Heavy Equipment Hauling "
        subheading="3 simple steps to ship your machinery to its destination"
        steps={[
          {
            number: "01",
            title: "Quote & Booking",
            description:
              "Initiate your shipment with a personalized quote. Given the complexities of heavy equipment transport, we recommend booking well in advance.Provide us with details about the equipment, including size, weight, and specific transportation needs, along with the pick-up and drop-off locations. Our team will meticulously plan every detail to ensure a smooth operation.",
            image: "/images/equipment4.jpg"
          },
          {
            number: "02",
            title: "Equipment Pick-up",
            description:
              "Once your transport date is scheduled, our logistics team will coordinate with you to finalize preparations. We’ll inform you of the carrier’s details, ensuring you have everything you need before the pick-up occurs. Your point of contact will guide you through any necessary preparations to secure your equipment for transit.",
            image: "/images/equipment5.jpg",
            reverse: true
          },
          {
            number: "03",
            title: "Door-to-Door Delivery",
            description:
              "Expect a call from our team as your equipment nears its destination to arrange the final details of the drop-off. While the delivery date is planned, flexibility may be necessary due to the nature of long-haul transport. Upon arrival, conduct a thorough inspection of the equipment, finalize any documentation and contribute feedback that could assist others in their hauling decisions.",
            image: "/images/equipment6.jpg"
          }
        ]}
      />
        <AverageRates
            heading="How Much Does it Cost to"
            highlight="Haul Heavy Equipment?"
            distanceRows={[
                {
                origin: "Houston, TX",
                destination: "Midland, TX",
                cost: "$2250",
                perMile: "$4.65",
                },
                {
                origin: "Midland, TX",
                destination: "Oklahoma City, OK",
                cost: "$1550",
                perMile: "$3.85",
                },
                {
                origin: "Oklahoma City, OK",
                destination: "Kansas City, MO",
                cost: "$1625",
                perMile: "$4.80",
                },
                {
                origin: "Kansas City, MO",
                destination: "St. Louis, MO",
                cost: "$1150",
                perMile: "$4.25",
                },
                {
                origin: "St. Louis, MO",
                destination: "Chicago, IL",
                cost: "$1250",
                perMile: "$3.95",
                },
                {
                origin: "Chicago, IL",
                destination: "Detroit, MI",
                cost: "$1200",
                perMile: "$4.20",
                },
                {
                origin: "Detroit, MI",
                destination: "Miami, FL",
                cost: "$4600",
                perMile: "$3.35",
                },
            ]}
            timeRows={[
                { mileage: "0 - 799 Miles", days: "1 - 4 Days" },
                { mileage: "800 - 1499 Miles", days: "4 - 7 Days" },
                { mileage: "1500 - 2399 Miles", days: "6 - 10 Days" },
                { mileage: "2400 Miles and Up", days: "10 - 15 Days" },
            ]}
            />

        <VehiclesDelivered
        title=" Heavy Equipments We Delivered"
        highlight="Heavy Equipments"
        items={heavyEquipmentExamples}
        />


        <FAQ
        title="FAQ"
        items={heavyEquipmentFAQ}
/>



      
      
    </>
  )
}

  

export default HeavyEquipmentShipping
