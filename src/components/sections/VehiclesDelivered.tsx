import { Link } from "react-router-dom"


export type Vehicle = {
  name: string
  image: string
  from: string
  to: string
  price: string
}

type VehiclesDeliveredProps = {
  title: string
  highlight?: string
  items: Vehicle[]
}

function VehiclesDelivered({ title, highlight, items }: VehiclesDeliveredProps) {
  // If highlight is provided, split the title around it
  let parts: string[] = []
  if (highlight && title.includes(highlight)) {
    parts = title.split(highlight)
  } else {
    parts = [title]
  }

  return (
    <section className="py-24 bg-[#f3f7ff]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-semibold text-center">
          {parts[0]}
          {highlight && <span className="text-blue-700">{highlight}</span>}
          {parts[1]}
        </h2>

        {/* Cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
  {items.map((vehicle, i) => (
    <div
      key={i}
      className="bg-white rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.08)] transition-all duration-300 cursor-pointer group"
    >
      {/* Image */}
      <div className="overflow-hidden rounded-t-2xl">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
        <div className="p-6">
          <Link to="/get-quote">
            <h3 className="font-bold text-xl text-[#1a2b56] group-hover:text-[#ff4d4d] transition-colors mb-4">
              {vehicle.name}
            </h3>
          </Link>

          {/* Modernized Route Display */}
          <div className="relative space-y-4 text-gray-600">
            {/* Vertical Connection Line */}
            <div className="absolute left-[9px] top-2 w-[1.5px] h-8 bg-gray-200" />
            
            <div className="flex items-center gap-3 text-base">
              <div className="w-5 h-5 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-4 ring-white z-10">
                <i className="fa-solid fa-circle-dot text-[10px]"></i>
              </div>
              <span className="font-medium">{vehicle.from}</span>
            </div>

            <div className="flex items-center gap-3 text-base">
              <div className="w-5 h-5 flex items-center justify-center rounded-full bg-red-50 text-[#ff4d4d] ring-4 ring-white z-10">
                <i className="fa-solid fa-location-dot text-[12px]"></i>
              </div>
              <span className="font-medium">{vehicle.to}</span>
            </div>
          </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[#1a2b56] font-bold text-xl">
                {vehicle.price}
              </span>
              <Link to="/get-quote" className="text-md font-bold uppercase tracking-wider text-[#ff4d4d] hover:underline">
                Book Now →
              </Link>
            </div>
          </div>
      </div>
      ))}
          </div>
        </div>
      </section>
    )
  }
  


export default VehiclesDelivered
