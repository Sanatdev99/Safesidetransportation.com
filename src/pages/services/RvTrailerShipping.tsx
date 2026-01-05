import Hero from "../../components/sections/Hero"
import HowItWorks from "../../components/sections/HowItWorks"
// import Testimonials from "../../components/sections/Testimonials"
import AverageRates from "../../components/sections/AverageRates"
import VehiclesDelivered from "../../components/sections/VehiclesDelivered"
import FAQ from "../../components/sections/FAQ"
import Testimonials from "../../components/sections/Testimonials"
import ServiceExplore from "../../components/sections/ServiceExplore"

function RvTrailerShipping() {
  const carServices = [
  { 
	title: "Class A, B, С Motorhome Transport", 
	description: "Secure transport for all classes of motorhomes, ensuring your RV arrives safely", 
	image: "/images/abc.jpg" 
  },
  { 
    title: "Toy-Hauler Trailer Shipping", 
    description: "Special care for toy haulers, ensuring that both your vehicle and the equipment are protecte", 
    image: "/images/toy.jpg" 
  },
  { 
    title: "Travel Trailer Shipping", 
    description: "From teardrops to full-size travel trailers, we offer tailored solutions that meet your needs", 
    image: "/images/travel.jpg" 
  },
  { 
    title: "5th Wheel Trailer Transport", 
    description: "Specialized handling for fifth wheel trailers to maintain stability and security during transit", 
    image: "/images/5thwheel.jpg" 
  },
  { 
    title: "Cargo Trailer Transport", 
    description: "Efficient and secure transport of cargo trailers, perfect for businesses and personal moves", 
    image: "/images/cargo.jpg" 
  },
  { 
    title: "Lightweight Trailer Transport", 
    description: "Ideal for smaller trailers, our lightweight transport options provide a cost-effective solution", 
    image: "/images/lightweight.jpg" 
  },
];

const rvExamples = [
  {
    name: "Class A Motorhome",
    image: "/images/rvtrailer.jpg",
    from: "Houston, TX",
    to: "Chicago, IL",
    price: "$2500",
  },
  {
    name: "Travel Trailer",
    image: "/images/rvtrailer3.jpg",
    from: "San Francisco, CA",
    to: "Denver, CO",
    price: "$1800",
  },
  {
    name: "Fifth Wheel",
    image: "/images/rvtrailer4.jpg",
    from: "Los Angeles, CA",
    to: "Miami, FL",
    price: "$3200",
  },
]
const rvTrailerFAQ = [
  {
    question: "Is my RV or trailer insured during transport?",
    answer:
      "Absolutely. Every RV and trailer we ship is covered by comprehensive insurance from the moment of pickup to delivery. This insurance covers all types of damage that might occur during transit.",
  },
  {
    question: "What types of RVs and trailers do you transport?",
    answer:
      "We transport all types of recreational vehicles and trailers, including motorhomes, fifth-wheel trailers, travel trailers, toy haulers, and horse trailers across all 50 states.",
  },
  {
    question: "How do I prepare my RV or trailer for shipping?",
    answer:
      "Secure or remove any loose items inside, ensure all doors, windows, and cabinets are locked or securely fastened, disconnect all electronics, and make sure to have less than a quarter tank of gas. It's also a good practice to document the condition of your RV or trailer before shipping.",
  },
  {
    question: "How long does it take to ship an RV or trailer?",
    answer:
      "The transit time depends on the distance and your specific requirements. Typically you can consider that the carriers are making 400-500 miles per day, so cross-country transportation might take from 1 to 2 weeks, while shorter routes could be quicker. We strive to optimize routes to offer the fastest delivery times.",
  },
  {
    question: "Can I pack personal items in my RV or trailer during transport?",
    answer:
      "While it's possible to pack items inside your RV or trailer, we recommend keeping personal belongings to a minimum and securely fastening any items you do include. Note that insurance does not cover personal items inside the RV or trailer during transport.",
  },
  {
    question: "What should I do if there is damage to my RV or trailer after delivery?",
    answer:
      "In the unlikely event of damage, report it immediately to the driver and us. Document the damage with photos and a written description to support the insurance claim. We will assist you through the claims process to ensure a fair resolution.",
  },
  {
    question: "Do you offer expedited shipping for RVs and trailers?",
    answer:
      "Yes, we provide expedited shipping options for those needing faster delivery. Please mention this requirement when requesting your quote so we can accommodate your schedule.",
  },
];
  return (
    <>
      <Hero
        title="Top Rated Nationwide
RV & Trailer Transportation"
        subtitle="Save up to 25% on your RV shipping costs with Safe Side Transportation Inc"
        image="/images/rvtrailerhero.jpg"
      />
      <Testimonials />
      <ServiceExplore 
        mainTitle="RV & Trailer" 
        subTitle="We Can Offer You"
        centerImage="/images/rvtrailer6.jpg"
        services={carServices}
        />
      <HowItWorks
        heading="How Does"
        highlight="VR & Trailer Shipping "
        subheading="3 simple steps to ship your RV or trailer to its destination"
        steps={[
          {
            number: "01",
            title: "Quote & Booking",
            description:
              "Start with a straightforward quote. Just input your RV or travel trailer details along with your desired pickup and delivery spots. We’ll tailor a personalized quote for you and guide you through the booking process. Once everything's confirmed, we’ll coordinate all the details to ensure a seamless journey for your vehicle.",
            image: "/images/rvtrailer.jpg"
          },
          {
            number: "02",
            title: "RV / Trailer Pick-up",
            description:
              "On the appointed day, a professional carrier will arrive to collect your motorhome or trailer, exactly as scheduled. You'll be kept in the loop with consistent updates including the carrier’s details, detailed info on RV or trailer shipping preparation, providing peace of mind knowing that your prized possession is in the safest hands.",
            image: "/images/rvtrailer5.jpg",
            reverse: true
          },
          {
            number: "03",
            title: "Door-to-Door Delivery",
            description:
              "As your home-on-wheels or trailer nears its destination, our dedicated team will be in touch to finalize the delivery arrangements. Upon arrival, take the opportunity to thoroughly inspect your vehicle, finalize all necessary documentation, and share your feedback with us. Your insights are invaluable and help us enhance our service excellence.If there are any new damages, contact your shipping agent, and we will assist you in submitting a claim to the carrier's insurance company.",
            image: "/images/rvtrailer3.jpg"
          }
        ]}
      />
        <AverageRates
            heading="How Much Does it Cost to"
            highlight="Ship a RV / Trailer?"
            distanceRows={[
                {
                origin: "Tampa, FL",
                destination: "Phoenix, AZ",
                cost: "$3750",
                perMile: "$1.75",
                },
                {
                origin: "Phoenix, AZ",
                destination: "Salt Lake City, UT",
                cost: "$1500",
                perMile: "$2.25",
                },
                {
                origin: "Salt Lake City, UT",
                destination: "Denver, CO",
                cost: "$1250",
                perMile: "$2.47",
                },
                {
                origin: "Denver, CO",
                destination: "Dallas, TX",
                cost: "$1750",
                perMile: "$2.10",
                },
                {
                origin: "Dallas, TX",
                destination: "Nashville, TN",
                cost: "$1550",
                perMile: "$2.26",
                },
                {
                origin: "Nashville, TN",
                destination: "Washington, D.C.",
                cost: "$1600",
                perMile: "$2.35",
                },
                {
                origin: "Washington, D.C.",
                destination: "Tampa, FL",
                cost: "$1850",
                perMile: "$1.92",
                },
            ]}
            timeRows={[
                { mileage: "0 - 799 Miles", days: "1 - 3 Days" },
                { mileage: "800 - 1499 Miles", days: "3 - 5 Days" },
                { mileage: "1500 - 2399 Miles", days: "5 - 7 Days" },
                { mileage: "2400 Miles and Up", days: "7 - 10 Days" },
            ]}
    />

        <VehiclesDelivered
        title="RV & Trailers We Delivered"
        highlight="RV & Trailers"
        items={rvExamples}
        />


        <FAQ
        title="FAQ"
        items={rvTrailerFAQ}
/>
      
    </>
  )
}

  

export default RvTrailerShipping
