
type ServiceCircleProps = {
  image: string
  title: string
  description: string
}

export default function ServiceCircle({ image, title, description }: ServiceCircleProps) {
  return (
    <div className="flex flex-col items-center text-center max-w-xs mx-auto">
      {/* Circle Icon */}
      <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-4">
        <img
          src={image}
          alt={title}
          className="w-10 h-10 object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold mb-2">{title}</h3>

      {/* Description */}
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  )
}
