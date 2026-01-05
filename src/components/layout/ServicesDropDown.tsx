import { Link } from "react-router-dom"

type Props = {
  open: boolean
  close: () => void
}

export default function ServicesDropDown({ open, close }: Props) {
  if (!open) return null

  return (
    <div
      className="absolute left-0 top-full mt-2 w-64 bg-white shadow-lg border z-50"
      onMouseDown={(e) => e.stopPropagation()} // 🔑 prevents auto close
    >
      <nav className="flex flex-col text-sm">
        <Link
          to="/"
          onClick={close}
          className="px-5 py-3 hover:bg-gray-100 cursor-pointer"
        >
          Car Shipping
        </Link>

        <Link
          to="/services/motorcycle-shipping"
          onClick={close}
          className="px-5 py-3 hover:bg-gray-100 cursor-pointer"
        >
          Motorcycle Shipping
        </Link>

        <Link
          to="/services/rv-trailer-shipping"   // ✅ match App.tsx
          onClick={close}
          className="px-5 py-3 hover:bg-gray-100 cursor-pointer"
        >
          RV & Trailer Shipping
        </Link>

        <Link
          to="/services/boat-shipping"        // ✅ add route in App.tsx
          onClick={close}
          className="px-5 py-3 hover:bg-gray-100 cursor-pointer"
        >
          Boat Shipping
        </Link>

        <Link
          to="/services/heavy-equipment-shipping" // ✅ add route in App.tsx
          onClick={close}
          className="px-5 py-3 hover:bg-gray-100 cursor-pointer"
        >
          Heavy Equipment Shipping
        </Link>
      </nav>
    </div>
  )
}
