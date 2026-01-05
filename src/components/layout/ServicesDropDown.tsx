import { Link } from "react-router-dom"
import { useEffect, useRef } from "react" // 1. Added hooks

type Props = {
  open: boolean
  close: () => void
}

export default function ServicesDropDown({ open, close }: Props) {
  const dropdownRef = useRef<HTMLDivElement>(null) // 2. Created ref

  useEffect(() => {
    // 3. Logic to detect if user clicked outside of this component
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        close()
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [open, close])

  if (!open) return null

  return (
    <div
      ref={dropdownRef} // 4. Attached ref
      className="absolute left-0 top-full mt-2 w-64 bg-white shadow-lg border z-50"
      onMouseDown={(e) => e.stopPropagation()} 
    >
      <nav className="flex flex-col text-sm">
        <Link
          to="/"
          onClick={close}
          className="px-5 py-3 hover:bg-gray-300 cursor-pointer"
        >
          Car Shipping
        </Link>

        <Link
          to="/services/motorcycle-shipping"
          onClick={close}
          className="px-5 py-3 hover:bg-gray-300 cursor-pointer"
        >
          Motorcycle Shipping
        </Link>

        <Link
          to="/services/rv-trailer-shipping"
          onClick={close}
          className="px-5 py-3 hover:bg-gray-300 cursor-pointer"
        >
          RV & Trailer Shipping
        </Link>

        <Link
          to="/services/boat-shipping"
          onClick={close}
          className="px-5 py-3 hover:bg-gray-300 cursor-pointer"
        >
          Boat Shipping
        </Link>

        <Link
          to="/services/heavy-equipment-shipping"
          onClick={close}
          className="px-5 py-3 hover:bg-gray-300 cursor-pointer"
        >
          Heavy Equipment Shipping
        </Link>
      </nav>
    </div>
  )
}