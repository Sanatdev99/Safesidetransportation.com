import { Routes, Route } from "react-router-dom"

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<div>Home</div>} />
      <Route path="/services/*" element={<div>Services</div>} />
      <Route path="/how-it-works" element={<div>How It Works</div>} />
      <Route path="/average-rates" element={<div>Average Rates</div>} />
      <Route path="/faq" element={<div>FAQ</div>} />
    </Routes>
  )
}

export default AppRoutes
