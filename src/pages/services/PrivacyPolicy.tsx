
const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16 px-4 md:px-8">
      {/* Container */}
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        
        {/* Header Section */}
        <div className="bg-[#1a2b56] p-8 md:p-12 text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">Privacy Policy</h1>
          <div className="w-16 h-1 bg-red-600 mb-6"></div>
          <p className="text-blue-100 opacity-80">Last Updated: January 4, 2026</p>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-12 text-gray-700 leading-relaxed space-y-8 font-sans">
          
          <section>
            <p className="text-lg">
              Welcome! <strong>Safe Side Transportation Inc.</strong> knows that privacy is important. 
              In order to provide you (the individual inquiring about our services or accessing our site) 
              with the best service and most accurate pricing, Safe Side Transportation Inc. collects information about you, 
              and we may share that information with necessary parties.
            </p>
            <p className="mt-4">
              The following privacy policy explains exactly what information we collect, why we collect it, 
              and who we share it with, as well as how we keep it protected. While using our website and its content, 
              you are agreeing to and consenting to the most recent version of this Policy.
            </p>
          </section>

          <section className="bg-gray-50 p-6 rounded-xl border-l-4 border-red-600">
            <h2 className="text-xl font-bold text-[#1a2b56] mb-3">Minors</h2>
            <p>
              This website and its content is not intended for those under 18 years of age. 
              Children 13 and younger may <strong>NOT</strong> submit personal information or use our services for any reason.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">Types of Data We Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-gray-900">Your Personal Information</h3>
                <p>Your name, phone number, home or work addresses, etc. We ask for these things when quoting and/or booking your order.</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Your Use of Our Site</h3>
                <p>We track your demography, diversion, and behaviors to better recognize and provide potential clientele with knowledgeable information (IP address, browser type, etc).</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">Cookies & Analytics</h2>
            <p className="mb-4">
              Safe Side Transportation Inc. uses Cookies to help websites identify you and remember your preferences. 
              Cookies are stored on your device's hard drive, not our website.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 border border-gray-100 rounded-lg bg-gray-50">
                <span className="font-bold block mb-1">Security</span> Prevents security risks.
              </div>
              <div className="p-4 border border-gray-100 rounded-lg bg-gray-50">
                <span className="font-bold block mb-1">Performance</span> Tracks how you react with pages.
              </div>
              <div className="p-4 border border-gray-100 rounded-lg bg-gray-50">
                <span className="font-bold block mb-1">Analytics</span> Enhances our services.
              </div>
              <div className="p-4 border border-gray-100 rounded-lg bg-gray-50">
                <span className="font-bold block mb-1">Advertising</span> Relatable ads based on clicks.
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">What Do We Do with Your Information?</h2>
            <p className="mb-4 font-bold text-red-600 italic">None of your information is released to others or sold by Safe Side Transportation Inc. for any reason under any circumstance.</p>
            <p>
              We use your phone number and email to contact you regarding quote updates, promotions, and organizational changes. 
              <strong> You may opt out of text messages by replying STOP.</strong> Message and data rates may apply.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">Disclosure to Third Parties</h2>
            <p>
              At time of dispatch, we must reveal your personal information (phone number, addresses, names, etc.) 
              to third-party transport carriers to complete your service. We may also reveal information to 
              Law Enforcement if legally required for fraud or security matters.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">No Spam Policy</h2>
            <p>
              Safe Side Transportation Inc. does not approve of spam. If you do not want us to email, text, or call, 
              you have the right to opt-out. We will honor your wishes immediately upon request.
            </p>
          </section>

          <section className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h2 className="text-xl font-bold text-[#1a2b56] mb-3">Your Rights</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Access and correct your personal data.</li>
              <li>Request removal of your data.</li>
              <li>Object to automated decision-making.</li>
              <li>Withdraw consent at any time.</li>
            </ul>
          </section>

          <section className="border-t pt-8">
            <h2 className="text-2xl font-bold text-[#1a2b56] mb-4">Contacting Us</h2>
            <div className="space-y-1 text-gray-600">
              <p className="font-bold text-gray-900">Safe Side Transportation Inc.</p>
              <p>4122 Chesapeake Dr, Aurora, IL 60504, United States</p>
              <p>Email: <a href="mailto:info@safesidetransportation.us" className="text-red-600 hover:underline">info@safesidetransportation.us</a></p>
              <p>Website: <a href="https://safesidetransportation.us/" className="text-red-600 hover:underline">https://safesidetransportation.us/</a></p>
              <p>Phone: (630) 912-6157</p>
            </div>
          </section>

          <section className="text-center pt-8 text-sm text-gray-400">
            <p>Governing Law: This policy is governed by the laws of the State of Illinois.</p>
            <p className="mt-2">© 2026 Safe Side Transportation Inc. All Rights Reserved.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;