// pages/Services.jsx
import React from "react";

const Services = () => {
  const services = [
    {
      title: "Room Cleaning",
      description: "Daily room cleaning to maintain hygiene and comfort.",
      icon: "🧹"
    },
    {
      title: "Security",
      description: "24/7 CCTV surveillance and on-site guards for safety.",
      icon: "📹"
    },
    {
      title: "Quality Food",
      description: "Nutritious and delicious meals prepared fresh every day.",
      icon: "🍲"
    },
    {
      title: "High Speed WiFi",
      description: "Unlimited high-speed internet for seamless connectivity.",
      icon: "📶"
    },
    {
      title: "Food / Mess",
      description: "Well-organized mess with healthy dining facilities.",
      icon: "🍽️"
    },
    {
      title: "Laundry",
      description: "Weekly laundry service for all residents.",
      icon: "👕"
    },
    {
      title: "Maintenance",
      description: "Quick maintenance support for rooms and facilities.",
      icon: "🔧"
    },
    {
      title: "LED Screen",
      description: "Entertainment facilities with shared LED screens.",
      icon: "📺"
    },
    {
      title: "Beds & Mattress",
      description: "Comfortable beds and quality mattresses for sound sleep.",
      icon: "🛏️"
    }
  ];

  return (<div className="mt-8">
    <div className="bg-gray-900 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl text-center font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
          Our Services
        </h1>

        <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-16">
          We provide a complete range of essential services to ensure a
          comfortable and worry-free stay.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl p-6 text-center hover:shadow-2xl transition-all duration-300 border border-gray-700 hover:border-blue-400 hover:transform hover:-translate-y-1"
            >
              
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        
      </div>
    </div></div>
  );
};

export default Services;