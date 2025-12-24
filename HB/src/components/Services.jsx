import React from "react";
import { Sun, Droplet, Wind } from "lucide-react";

const features = [
  {
    icon: <Sun className="text-gray-900 w-8 h-8" />,
    title: "Solar Panel Cleaning",
    desc: "Professional solar panel cleaning to remove dust, bird droppings, and debris—maximizing your system’s energy output and improving efficiency.",
  },
  {
    icon: <Droplet className="text-gray-900 w-8 h-8" />,
    title: "Tanker Cleaning",
    desc: "High-pressure tanker cleaning services ensuring hygiene, safety, and compliance. Suitable for water tankers, chemical tankers, and industrial containers.",
  },
  {
    icon: <Wind className="text-gray-900 w-8 h-8" />,
    title: "AC Cleaning",
    desc: "Complete indoor & outdoor AC unit cleaning to improve cooling performance, reduce electricity consumption, and extend equipment lifespan.",
  },
];

const OurFeatures = () => {
  return (
    <section className="py-20 px-6 md:px-20 text-white bg-gray-700">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Our Services</h2>
      </div>

      {/* Responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-2xl shadow-md hover:shadow-lg p-8 border border-gray-700 transition-all duration-300 text-center"
          >
            {/* Centered Icon */}
            <div className="mx-auto bg-gray-200 w-16 h-16 flex items-center justify-center rounded-full mb-5">
              {feature.icon}
            </div>

            <h3 className="font-bold text-xl mb-3">{feature.title}</h3>

            <p className="text-gray-300 text-base leading-6">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurFeatures;
