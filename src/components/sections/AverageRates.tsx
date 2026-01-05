import { useState } from "react"

type DistanceRow = {
	origin: string
	destination: string
	cost: string
	perMile: string
}

type TimeRow = {
	mileage: string
	days: string
}

type AverageRatesProps = {
	heading: string
	highlight: string
	distanceRows: DistanceRow[]
	timeRows: TimeRow[]
}

function AverageRates({
	heading,
	highlight,
	distanceRows,
	timeRows,
}: AverageRatesProps) {
	const [tab, setTab] = useState<"distance" | "time">("distance")

	return (
		<section id="average-rates" className="py-24 bg-[#f3f7ff]">
			<div className="max-w-7xl mx-auto px-4">

				{/* Heading */}
				<h2 className="text-2xl md:text-4xl font-semibold text-center">
					{heading}{" "}
					<span className="text-blue-700">{highlight}</span>
				</h2>

				{/* Tabs */}
				<div className="mt-10 flex justify-center">
					<div className="flex gap-10 border-b border-blue-200 text-sm font-medium">
						<button
							onClick={() => setTab("distance")}
							className={`pb-3 cursor-pointer text-xl ${
								tab === "distance"
									? "text-blue-700 border-b-2 border-blue-700"
									: "text-blue-300"
							}`}
						>
							Shipping Distance
						</button>

						<button
							onClick={() => setTab("time")}
							className={`pb-3 cursor-pointer text-xl ${
								tab === "time"
									? "text-blue-700 border-b-2 border-blue-700"
									: "text-blue-300"
							}`}
						>
							Transit Time
						</button>
					</div>
				</div>

				{/* Table */}
				<div className="mt-10 overflow-x-auto">
					{tab === "distance" ? (
						<table className="w-full bg-white rounded-xl overflow-hidden">
							<thead>
								<tr className="text-xl font-semibold">
									<th className="p-4">Origin</th>
									<th className="p-4">Destination</th>
									<th className="p-4">Average Cost</th>
									<th className="p-4">Cost Per Mile</th>
								</tr>
							</thead>
							<tbody className="text-lg">
								{distanceRows.map((row, i) => (
									<tr
										key={i}
										className={i % 2 === 0 ? "bg-[#f3f7ff]" : "bg-white"}
									>
										<td className="p-4">{row.origin}</td>
										<td className="p-4">{row.destination}</td>
										<td className="p-4">{row.cost}</td>
										<td className="p-4">{row.perMile}</td>
									</tr>
								))}
							</tbody>
						</table>
					) : (
						<table className="w-3/4 bg-white rounded-xl overflow-hidden mx-auto text-center">
							<thead>
								<tr className="text-xl font-semibold">
									<th className="p-4">Mileage</th>
									<th className="p-4">*Average Transit Time</th>
								</tr>
							</thead>
							<tbody className="text-lg">
								{timeRows.map((row, i) => (
									<tr
										key={i}
										className={i % 2 === 0 ? "bg-[#f3f7ff]" : "bg-white"}
									>
										<td className="p-4">{row.mileage}</td>
										<td className="p-4">{row.days}</td>
									</tr>
								))}
							</tbody>
						</table>
					)}
				</div>

			</div>
		</section>
	)
}

export default AverageRates
