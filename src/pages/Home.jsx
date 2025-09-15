// src/pages/Home.jsx
import React from "react";
import Slider from "../components/Slider";
import Gallery from "./Gallery";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

const Home = () => {
  const reviews = [
    {
      text: "The hostel provides a perfect environment for studying. The facilities are excellent and the staff is very supportive.",
      name: "Ahmed Raza (Lahore)",
      role: "Engineering Student",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      stars: 4.5,
    },
    {
      text: "Best hostel experience! The staff is cooperative, and the study environment is peaceful.",
      name: "Muhammad Bilal (Karachi)",
      role: "Medical Student",
      img: "https://randomuser.me/api/portraits/men/36.jpg",
      stars: 5,
    },
    {
      text: "Safe and comfortable hostel for boys. Internet speed is also fast, which helps in studies.",
      name: "Hamza Khan (Islamabad)",
      role: "BBA Student",
      img: "https://randomuser.me/api/portraits/men/40.jpg",
      stars: 4,
    },
    {
      text: "The food here is hygienic and tastes like home. Plus, the security system makes me feel safe.",
      name: "Ali Hassan (Multan)",
      role: "Pharmacy Student",
      img: "https://randomuser.me/api/portraits/men/50.jpg",
      stars: 4.5,
    },
    {
      text: "The environment is very student-friendly. I made lifelong friends here while preparing for exams.",
      name: "Samiullah (Peshawar)",
      role: "Law Student",
      img: "https://randomuser.me/api/portraits/men/60.jpg",
      stars: 5,
    },
    {
      text: "Rooms are clean, spacious, and affordable. Management is always responsive to student needs.",
      name: "Faisal Iqbal (Faisalabad)",
      role: "Computer Science Student",
      img: "https://randomuser.me/api/portraits/men/70.jpg",
      stars: 4,
    },
  ];

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      {/* Hero Slider */}
      <section className="mb-7">
        <Slider />
      </section>

      <div className="container mx-auto px-4">
        {/* Welcome */}
        <section className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4">
            Welcome to <span className="text-blue-400">The Best Hostel</span>
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            We provide{" "}
            <span className="font-semibold text-white">
              comfortable, safe, and affordable
            </span>{" "}
            accommodation for students—a place to feel at home, focus on your
            studies, and build lifelong friendships.
          </p>
        </section>

        {/* Gallery */}
        <section className="mb-4">
          <Gallery />
        </section>

        {/* Testimonials */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            What Our Students Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transition border border-gray-700"
              >
                <p className="text-gray-300 mb-4 italic">"{review.text}"</p>

                {/* Star Rating */}
                <div className="flex justify-center mb-4">
                  {Array.from({ length: 5 }, (_, i) => {
                    if (i + 1 <= Math.floor(review.stars))
                      return <FaStar key={i} className="text-yellow-400" />;
                    if (i < review.stars)
                      return <FaStarHalfAlt key={i} className="text-yellow-400" />;
                    return <FaRegStar key={i} className="text-yellow-400" />;
                  })}
                </div>

                {/* Reviewer Info */}
                <div className="flex items-center justify-center">
                  <img
                    src={review.img}
                    alt={review.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover border-2 border-blue-400"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold text-white">
                      {review.name}
                    </h4>
                    <p className="text-gray-400 text-sm">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        
      </div>
    </div>
  );
};

export default Home;