import { Link } from "react-router-dom"

type Step = {
  number: string
  title: string
  description: string
  image: string
  reverse?: boolean
}

type HowItWorksProps = {
  heading: string
  highlight: string
  subheading: string
  steps: Step[]
}

function HowItWorks({
  heading,
  highlight,
  subheading,
  steps,
}: HowItWorksProps) {
  return (
    <section
      className="py-24 bg-white"
      id="how-it-works"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-semibold">
            {heading}{" "}
            <span className="text-blue-600">{highlight}</span> Work
          </h2>

          <p className="mt-2 text-2xl text-gray-600">
            {subheading}
          </p>
        </div>

        {/* Steps */}
        <div className="mt-20 space-y-28">
          {steps.map((step, index) => (
            <div
              key={index}
              className="grid md:grid-cols-2 items-center gap-14"
            >
              {/* Text */}
              <div className={step.reverse ? "md:order-2" : ""}>
                <span className="text-6xl font-bold text-blue-100">
                  {step.number}
                </span>

                <h3 className="mt-4 text-lg font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-lg text-gray-600 leading-relaxed max-w-md">
                  {step.description}
                </p>
              </div>

              {/* Image */}
              <div
                className={
                  step.reverse
                    ? "md:order-1 flex justify-center"
                    : "flex justify-center"
                }
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full max-w-md"
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <Link to="/get-quote">
            <button className="bg-red-600 text-white px-8 py-4 text-lg font-medium cursor-pointer rounded-lg hover:bg-blue-500 hover:scale-110">
              Set Up My Shipment
            </button>
          </Link>
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
