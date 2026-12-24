
const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        
        {/* Header Section */}
        <div className="bg-[#1a2b56] p-8 md:p-12 text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">Terms & Conditions</h1>
          <div className="w-16 h-1 bg-red-600 mb-6"></div>
          <p className="text-blue-100 opacity-80 uppercase tracking-widest text-sm font-bold">
            Service Agreement & User Terms
          </p>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-12 text-gray-700 leading-relaxed space-y-10 font-sans">
          
          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">1. Introduction</h2>
            <p>
              This document contains the full Auto Transport Order Terms and Conditions of Use and Service (“Agreement”) of 
              <strong> Safe Side Transportation Inc.</strong> Safe Side Transportation Inc. is licensed by the Department of Transportation (DOT) 
              as an auto transport broker. We function as an auto transportation broker (“Agent”) between the Customer and the Carrier.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-xl border border-gray-200">
            <div>
              <h3 className="font-bold text-[#1a2b56] uppercase text-xs mb-2 tracking-wider">The Company</h3>
              <p className="text-sm"><strong>Safe Side Transportation Inc.</strong> is an Illinois corporation with its principal place of business at 4122 Chesapeake Dr, Aurora, IL 60504.</p>
            </div>
            <div>
              <h3 className="font-bold text-[#1a2b56] uppercase text-xs mb-2 tracking-wider">The Carrier</h3>
              <p className="text-sm">Refers to contracted third-party trucking companies who own or operate trucks for the purpose of transporting the Customer’s vehicle.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">2. Services & Rates</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-gray-900">Economy Saver Rate (ESR)</h3>
                <p className="text-sm text-gray-600">
                  A savings shipping option where we make every effort to find a Carrier at the estimated rate. 
                  Timelines are estimates and subject to weather and carrier operations. If a carrier cannot be secured 
                  at the estimated price, Safe Side Transportation Inc. reserves the right to cancel without liability.
                </p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-bold text-gray-900">First Class Rate (FCR)</h3>
                <p className="text-sm text-gray-600">
                  A guaranteed rate that will not increase. Includes a guaranteed pickup window. 
                  Safe Side Transportation Inc. will compensate the carrier for any price increases to maintain your quoted rate.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">3. Customer Responsibilities</h2>
            <ul className="list-disc pl-5 space-y-4">
              <li><strong>Accuracy:</strong> Customer is responsible for ensuring the accuracy of the vehicle description (Year, Make, Model).</li>
              <li><strong>Personal Property:</strong> You may leave one bag (max 100 lbs) in the trunk. We are not liable for any personal items left in the vehicle.</li>
              <li><strong>Prohibited Items:</strong> Explosives, guns, ammunition, flammable products, and illegal contraband are strictly prohibited.</li>
              <li><strong>Inoperable Vehicles:</strong> If a vehicle is inoperable or modified (lifted, oversized tires), additional fees will apply.</li>
            </ul>
          </section>

          <section className="bg-red-50 p-6 rounded-xl border border-red-100">
            <h2 className="text-xl font-bold text-red-800 mb-3">4. Fees & Cancellation</h2>
            <p className="text-sm text-red-900 mb-4">
              Orders may be canceled at no cost <strong>BEFORE</strong> a carrier is accepted. 
              Once a carrier accepts the order, a cancellation fee of <strong>$200.00</strong> applies.
            </p>
            <p className="text-sm text-red-900">
              <strong>C.O.D. Payments:</strong> Balance due to the driver must be paid in <strong>CASH or Certified Funds</strong> at the time of delivery. 
              Personal checks and credit cards are not accepted by drivers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">5. Pickup & Delivery</h2>
            <p className="mb-4">
              Safe Side Transportation Inc. operates as a broker, not a motor carrier. We do not take custody of your vehicle. 
              <strong> Bill of Lading:</strong> You must inspect the vehicle at both pickup and delivery. Damage not noted on the 
              Bill of Lading at the time of delivery will not be honored for insurance claims.
            </p>
          </section>

          <section className="border-t pt-8">
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">Contact Information</h2>
            <div className="bg-gray-50 p-6 rounded-lg space-y-2 text-gray-700">
              <p className="font-bold text-[#1a2b56]">Safe Side Transportation Inc.</p>
              <p>4122 Chesapeake Dr, Aurora, IL 60504, United States</p>
              <p><strong>Phone:</strong> (630) 912-6157</p>
              <p><strong>Email:</strong> <a href="mailto:info@safesidetransportation.us" className="text-red-600 hover:underline">info@safesidetransportation.us</a></p>
              <p><strong>Website:</strong> www.safesidetransportation.us</p>
            </div>
          </section>

          <div className="text-center text-xs text-gray-400 pt-10">
            <p>Governing Law: State of Illinois | © 2026 Safe Side Transportation Inc.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
