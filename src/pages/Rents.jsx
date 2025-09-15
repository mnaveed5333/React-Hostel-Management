// src/pages/Rents.jsx
import React from "react";
import { 
  FaUtensils, 
  FaTshirt, 
  FaBroom, 
  FaWifi, 
  FaBolt, 
  FaShower,
  FaHome,
  FaUsers,
  FaBed,
  FaChair,
  FaFan,
  FaLightbulb,
  FaKey,
  FaClock,
  FaMoneyBillWave,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp
} from "react-icons/fa";

const Rents = () => {
  const roomTypes = [
    { 
      type: "Full Room", 
      price: 20000, 
      deposit: 5000,
      icon: FaHome,
      description: "Private room with all amenities",
      features: ["Private bathroom", "Study table", "Cabinet", "Free WiFi"]
    },
    { 
      type: "2 Seater", 
      price: 12000, 
      deposit: 3000, 
      perSeat: true,
      icon: FaUsers,
      description: "Shared room for 2 students",
      features: ["Semi-attached bathroom", "Individual beds", "Study tables", "Free WiFi"]
    },
    { 
      type: "3 Seater", 
      price: 7000, 
      deposit: 3000, 
      perSeat: true,
      icon: FaUsers,
      description: "Shared room for 3 students",
      features: ["Attached bathroom", "Individual lockers", "Study area", "Free WiFi"]
    },
    { 
      type: "4 Seater", 
      price: 4000, 
      deposit: 2000, 
      perSeat: true,
      icon: FaUsers,
      description: "Shared room for 4 students",
      features: ["Common bathroom", "Spacious area", "Study tables", "Free WiFi"]
    },
  ];

  const facilities = [
    { name: "Comfortable Beds", icon: FaBed, description: "Single beds with quality mattresses" },
    { name: "Study Tables", icon: FaChair, description: "Individual study tables for each student" },
    { name: "Air Conditioning", icon: FaFan, description: "Air conditioned rooms and common areas" },
    { name: "LED Lighting", icon: FaLightbulb, description: "Energy-efficient LED lights in all areas" },
    { name: "Secure Lockers", icon: FaKey, description: "Personal lockers for valuable items" },
    { name: "24/7 Electricity", icon: FaBolt, description: "Uninterrupted power supply with backup" },
  ];

  const paymentOptions = [
    { method: "Cash", description: "Pay in person at the hostel office" },
    { method: "Bank Transfer", description: "Direct transfer to our bank account" },
    { method: "EasyPaisa", description: "Quick payment via EasyPaisa" },
    { method: "JazzCash", description: "Convenient JazzCash payment" },
  ];

  const bookingProcess = [
    { step: 1, title: "Visit & Inspection", description: "Schedule a visit to see available rooms", icon: FaClock },
    { step: 2, title: "Documentation", description: "Submit required documents and forms", icon: FaKey },
    { step: 3, title: "Security Deposit", description: "Pay the refundable security deposit", icon: FaMoneyBillWave },
    { step: 4, title: "Move In", description: "Complete payment and move into your new room", icon: FaHome },
  ];

  return (<div className="mt-5">
    <div className="bg-gray-900 min-h-screen text-gray-100">
      <div className="container mx-auto px-6 py-16 max-w-6xl">
        {/* Title */}
        

        {/* Room Rent Table */}
        {/* Room Rent Table */}
<section className="mb-20">
  <div className="text-center mb-12">
    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
      Room Rent Structure
    </h2>
    <p className="text-gray-300 max-w-2xl mx-auto capitalize">
      Choose the perfect accommodation that fits your budget and lifestyle. All prices include utilities and amenities.
    </p>
  </div>

  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-gray-700 shadow-2xl overflow-hidden">
    {/* Premium Header */}
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-6 px-8 text-center">
      <h3 className="text-2xl font-bold text-white">Student Accommodation Plans</h3>
      
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 p-8">
      {roomTypes.map((room, index) => {
        const IconComponent = room.icon;
        const isPopular = room.type === "2 Seater"; // Mark a room as popular
        
        return (
          <div 
            key={index} 
            className={`relative bg-gradient-to-b from-gray-800 to-gray-700 p-6 rounded-2xl border-2 transition-all duration-500 transform hover:scale-105 group ${
              isPopular 
                ? 'border-purple-500 shadow-lg shadow-purple-500/20 ring-2 ring-purple-500/30' 
                : 'border-gray-600 hover:border-blue-500'
            }`}
          >
            {/* Popular Badge */}
            {isPopular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  MOST POPULAR
                </span>
              </div>
            )}

            {/* Room Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-blue-700 to-blue-900 p-4 rounded-2xl shadow-lg">
                  <IconComponent className="text-blue-300 text-2xl" />
                </div>
              </div>
            </div>

            {/* Room Type */}
            <h3 className={`text-xl font-bold text-center mb-2 ${
              isPopular ? 'text-purple-300' : 'text-white'
            }`}>
              {room.type}
            </h3>

            {/* Description */}
            <p className="text-gray-300 text-sm text-center mb-6 leading-relaxed">
              {room.description}
            </p>

            {/* Price */}
            <div className="text-center mb-4 bg-gray-900/50 py-4 rounded-xl border border-gray-600">
              <div className="flex items-baseline justify-center">
                <span className="text-3xl font-bold text-white">Rs.{room.price.toLocaleString()}</span>
                {room.perSeat && <span className="text-gray-400 text-sm ml-2">/seat</span>}
              </div>
              <div className="text-gray-400 text-sm mt-1">per month</div>
            </div>

            {/* Deposit */}
            <div className="text-center mb-6">
              <span className="text-gray-300 text-sm">Security Deposit: </span>
              <span className="text-green-400 font-semibold">Rs.{room.deposit.toLocaleString()}</span>
            </div>

            {/* Features List */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-blue-400 mb-3 text-center flex items-center justify-center">
                <span className="w-4 h-0.5 bg-blue-500 mr-2"></span>
                INCLUDES
                <span className="w-4 h-0.5 bg-blue-500 ml-2"></span>
              </h4>
              <ul className="space-y-2">
                {room.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300 group-hover:text-gray-200 transition-colors">
                    <svg className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
              isPopular
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/25'
                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
            }`}>
              Select Plan
            </button>

            {/* Hover Effect Glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
          </div>
        );
      })}
    </div>

    {/* Footer Note */}
    <div className="bg-gray-700/30 px-8 py-6 border-t border-gray-600">
      <div className="text-center">
        <p className="text-gray-300 text-sm mb-2">
           Security deposits are fully refundable upon room handover in good condition
        </p>
        <div className="flex items-center justify-center space-x-6 text-xs text-gray-400">
          <span className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            No hidden charges
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            Utilities included
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
            Flexible payment options
          </span>
        </div>
      </div>
    </div>
  </div>

  {/* Comparison Tooltip */}
 
</section>

    
       

      
      </div>
    </div></div>
  );
};

export default Rents;