import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export type TestimonialData = {
  name: string;
  date: string;
  avatar: string;
  rating: number;
  text: string;
  link: string;
  fullReviewImage?: string;
};

// --- DATA SECTION (Fixed once for all pages) ---
const boatReviews: TestimonialData[] = [
  {
    name: "Damion Gastelum",
    date: "2 years ago on ",
    avatar: "/images/Damion1.jpg",
    rating: 5,
    text: "Enzo was great in handling my request. He was very honest about rates and quick to respond with updates. Enzo saw the transaction the whole way through.Anthony did a fantastic job of transporting...",
    link: "https://g.page/r/CXl9MbYD-figEBM/review",
    fullReviewImage: "/images/Damion.jpg" // Add your screenshot path here
  },
  {
    name: "Temur Javashvili",
    date: "19 days ago on ",
    avatar: "/images/temur.jpg",
    rating: 5,
    text: "Good Jobs guys. A+ service!!! This is the second time I have used Safe Side Transportation INC to ship a car. My rep, Tom Harris, was amazing and in constant communication with me The final price was a little higher than the initial quote, but having done this before,...",
    link: "https://www.google.com/search?q=safe+side+transportation+inc",
    fullReviewImage: "/images/temurfull.png"
  },
  {
    name: "Rasha Alaghafit",
    date: "2 years ago on ",
    avatar: "/images/rasha.jpg",
    rating: 5,
    text: "I had the best experience with Adam. he is on time and very professional. I really advise you to do business with him 🌹 my car Mercedes coup black ...",
    link: "https://g.page/r/CXl9MbYD-figEBM/review",
    fullReviewImage: "/images/rashafull.jpg" // Add your screenshot path here
  },
  {
    name: "Sean Knapp Fitness",
    date: "2 years ago on ",
    avatar: "/images/sean.jpg",
    rating: 5,
    text: "Alan West was 100% the reason I felt that shipping my cars was the best option. He went out of his way over and beyond to work with me and make sure I was handled and had a great transporter. Thank you sincerely.,...",
    link: "https://www.google.com/search?q=safe+side+transportation+inc",
    fullReviewImage: "/images/seanfull.jpg"
  },
  {
    name: "Madeline pagan carr",
    date: "2 years ago on ",
    avatar: "/images/madeline.jpg",
    rating: 5,
    text: "I was so impressed with Adam. His professionalism and patience. He did great. He keep communicating with me.",
    link: "https://g.page/r/CXl9MbYD-figEBM/review",
    fullReviewImage: "/images/madelinefull,jpg" // Add your screenshot path here
  },
  {
    name: "Robert J",
    date: "19 days ago on ",
    avatar: "/images/robert.jpg",
    rating: 5,
    text: "I was pleased with the car shipping service provided by this company. The team was professional and efficient, and my car arrived in good condition and on time. Their pricing was also reasonable, and I would recommend their services to others.,...",
    link: "https://www.google.com/search?q=safe+side+transportation+inc",
    fullReviewImage: "/images/robertfull.jpg"
  },
  {
    name: "Andrew",
    date: "2 years ago on ",
    avatar: "/images/andrewfull.jpg",
    rating: 5,
    text: "Safe Side brought my camper 600 miles on the exact pick up and drop off day I requested. Even dropped it right on the new permanent spot. Great work..",
    link: "https://g.page/r/CXl9MbYD-figEBM/review",
    fullReviewImage: "/images/andrew.jpg" // Add your screenshot path here
  },
  {
    name: "Lucasse PAMBOU",
    date: "19 days ago on ",
    avatar: "/images/lucasse.kpg",
    rating: 5,
    text: "Enzo Kane, was very professional and communicative throughout the whole process in getting my 2017 Infinity QX80 to its destination. I won’t hesitate to use Safe Side Transportation Inc in the future.,...",
    link: "https://www.google.com/search?q=safe+side+transportation+inc",
    fullReviewImage: "/images/lucassefull.jpg"
  },
  {
    name: "Jill Jensen",
    date: "2 years ago on ",
    avatar: "/images/jill.jpg",
    rating: 5,
    text: "Absolutely recommend. I shipped from Chicago to Savannah. The communication with Thomas was excellent. My Z3 arrived safely and on time. You hear all kinds of stories online. I would definitely use this company again...",
    link: "https://g.page/r/CXl9MbYD-figEBM/review",
    fullReviewImage: "/images/jillfull.jpg" // Add your screenshot path here
  },
  {
    name: "John Trinh",
    date: "19 days ago on ",
    avatar: "/images/john.jpg",
    rating: 5,
    text: "Overall experience wasn’t bad, but it wasn’t great. First time using a car transport company and my first lesson is that everyone you work with is a BROKER. The price they give you is NOT going to be the price you pay. It is a bidding industry meaning the brokers will turn around and get bids for the job of transportin your car. They willthe price without your knowledge until someone accepts it. So it doesn’t matter if you are proactive and plan weeks or months in advance. They will HAVE TO WAIT until the last minute to get a bid.Here’s my experience, you be the judge.Nov 13: gets $250 offer for job Nov 13: accepts Nov 14: sends contract, and fills out contract same day Nov 20: follows up on request and Daniel ask me for the same questions, forgetting who i was and i had to send pictures of the contract. He remembers and ask yes it’s still processing and confirms nov 27th pickup. I said no, the 28th.Nov 26: follow up again and he responds with HelloThank you We don't know the exact time yet, it's usually known in the morning on the day of pick up, because drivers can't plan the exact time 2-3 days in advance, I'll let you know as soon as I get this information, don't worry Nov 27: at 5pm he says I just found a driver for tomorrow pick up and delivery next day for $525. Do you think we can book it and send you the driver info so you can talk to them? I asked why it was so expensive and learned that they are brokers and this is how much people charged for my job. Nov 28: there was a lot of back and forth and silence. Then he said at the lat minute. They are offeering now to drivers $600 and drivers don't accepting my price $300. I didn’t trust him because he wasn’t getting back to me and then said:Please never sign any other contract with 2 or 3 companies at the same time. We all companies work under one Global system. That means if I have a driver, the other company will have the same driver, too. The only problem with that is if I am posting it for $900, the other company will post it for $1000, and the other will post it for $1100. In this way, prices will go up. So, only stick with one company that you have signed with. Never sign with more than 1 company to avoid the price increase.Then finally he said I just found for today pick up and delivery by tomorrow for $625. And we booked it because i had no choice and i was flying out that evening.,...",
    link: "https://www.google.com/search?q=safe+side+transportation+inc",
    fullReviewImage: "/images/johnfull.jpg"
  },
  {
    name: "Yaneisy Benítez",
    date: "2 years ago on ",
    avatar: "/images/yaneisy.jpg",
    rating: 5,
    text: "Great job! The broker Andrew Jones was very professional and attentive, we had excellent communication.Thanks for the experience, we look forward to work with this company again!!..",
    link: "https://g.page/r/CXl9MbYD-figEBM/review",
    fullReviewImage: "/images/Damion.jpg" // Add your screenshot path here
  },
  {
    name: "Lacey Sablan",
    date: "19 days ago on ",
    avatar: "/images/lacey.jpg",
    rating: 5,
    text: "We had Safe Side transport our Buick from Kansas to North Carolina this past weekend. The reps at Safe Side were very helpful and the transport team was excellent. I would highly recommend them to anyone needing a vehicle transported. Thanks so much!!!!,...",
    link: "https://www.google.com/search?q=safe+side+transportation+inc",
    fullReviewImage: "/images/laceyfull.jpg"
  },
  {
    name: "Lu Gg",
    date: "2 years ago on ",
    avatar: "/images/lufull.jpg",
    rating: 5,
    text: "I needed to ship my moped because im moving to Florida. I did a lot of research and came across Safe Side Auto Transportation, now I will say there was a mix of reviews most negative. I had some trepidation to use the company. After some thought I decided to use the company for shipping. I will admit there were so hiccups with the pick and drop off time, but that was due to circumstances the driver encountered with traffic and his truck. The broker did get me a great quote $400. My moped was picked up and delivered on the days specified. * Disclaimer: the name on my account is an abbreviation of my name .* just wanted to be clear because I did also read the thread on Reddit about the company and spoke with the broker about them. No pictures because my brother received the delivery....",
    link: "https://g.page/r/CXl9MbYD-figEBM/review",
    fullReviewImage: "/images/lu.jpg" // Add your screenshot path here
  },
  {
    name: "jovany almodovar",
    date: "19 days ago on ",
    avatar: "/images/jovany.jpg",
    rating: 5,
    text: "Great patient service,...",
    link: "https://www.google.com/search?q=safe+side+transportation+inc",
    fullReviewImage: "/images/jovanyfull.jpg"
  },
  // ... add your other reviews here
];

// --- COMPONENT SECTION ---
const Testimonials = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Configuration settings
  const mainTitle = "See what our customers say about";
  const highlightText = "Safe Side Transportation Inc";

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2b56] mb-12">
          {mainTitle} <span className="text-blue-600">{highlightText}</span>
        </h2>

        <div className="relative group px-10 md:px-0">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{ clickable: true, el: ".swiper-pagination-custom" }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-12"
          >
            {boatReviews.map((review, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white border border-gray-300 rounded-3xl p-6 shadow-sm h-full flex flex-col min-h-[320px]">
                  {/* User Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1">
                        <h4 className="font-bold text-[#1a2b56]">{review.name}</h4>
                        <div className="bg-blue-500 rounded-full p-0.5">
                          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <p className="text-xs text-gray-400">{review.date}</p>
                        <a 
                          href="https://www.google.com/search?q=safe+side+transportation+inc" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <img 
                            src="/images/Google1.jpg" 
                            alt="Google" 
                            className="h-8 w-auto object-contain hover:scale-110 transition-transform" 
                          />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-0.5 mb-3 text-orange-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-4 italic">
                    "{review.text}"
                  </p>

                  <div className="mt-auto">
                    <button
                      onClick={() => setSelectedImage(review.fullReviewImage || review.avatar)}
                      className="text-blue-500 text-sm font-semibold hover:underline"
                    >
                      Read more
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Arrows - Now always visible on mobile */}
          <button className="swiper-button-prev-custom absolute left-0 md:left-[-30px] top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white shadow-md border border-gray-100 text-gray-600 rounded-full flex items-center justify-center hover:bg-blue-300 transition-all">
            <ChevronLeft size={24} />
          </button>
          <button className="swiper-button-next-custom absolute right-0 md:right-[-30px] top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white shadow-md border border-gray-100 text-gray-600 rounded-full flex items-center justify-center hover:bg-blue-300 transition-all">
            <ChevronRight size={24} />
          </button>

          <div className="swiper-pagination-custom flex justify-center gap-2 mt-8" />
        </div>
      </div>

      {/* Full Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-2xl w-full bg-white rounded-xl overflow-hidden shadow-2xl animate-in zoom-in duration-200">
            <button 
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black text-white rounded-full z-20"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <img 
              src={selectedImage} 
              alt="Full Review Detail" 
              className="w-full h-auto max-h-[85vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;