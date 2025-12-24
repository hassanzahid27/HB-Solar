import React from "react";

export default function SolarHero() {
  return (
    <section className="w-full bg-gray-900 text-white py-16 px-0 sm:px-4 md:px-12 lg:px-20">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* LEFT TEXT */}
        <div className="text-center md:text-left px-4 sm:px-0">
          <h1 className="text-3xl sm:text-xl md:text-5xl font-bold leading-tight mb-6">
            Professional Solar Panel Services
          </h1>

          <p className="text-gray-300 mb-8 text-sm sm:text-base md:text-lg">
            Maximize your solar energy production with our expert cleaning,
            design, and installation services. We help you maintain peak
            performance for your solar investment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold">
              Our Services
            </button>
            <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition">
              Contact Us
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-64 sm:h-72 md:h-80 lg:h-96 bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
          <img
            src="Hero.jpg"
            alt="Solar Panels"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
