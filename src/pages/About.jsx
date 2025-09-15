// pages/About.jsx
import React from "react";

const About = () => {
  const team = [
    {
      name: "Ahmed Khan",
      role: "Hostel Manager",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Ayesha Malik",
      role: "Head Warden",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Imran Ali",
      role: "Head Chef",
      img: "https://images.pexels.com/photos/8566066/pexels-photo-8566066.jpeg"
    },
    {
      name: "Bilal Ahmed",
      role: "Security Head",
      img: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (<div className="mt-5">
    <div className="bg-gray-900 min-h-screen ">
      <div className="container mx-auto px-6 py-16">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          About Our Hostel
        </h1>

        {/* Intro / Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-gradient-to-r after:from-blue-400 after:to-purple-500">
              Our Story
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Established in 2005, <span className="font-semibold text-white">The Best Hostel </span>
              has been dedicated to providing students with safe, affordable, and
              comfortable living accommodations for more than 15 years.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Ideally situated just <span className="font-semibold text-white">10 minutes </span>
              from the university, our hostel offers convenient access to public
              transportation, shopping centers, and recreational facilities.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We take pride in fostering a welcoming and inclusive community where
              students from across Pakistan can live, learn, and build lasting
              friendships in a supportive environment.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl opacity-20 blur-lg"></div>
            <img
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=800&q=80"
              alt="Hostel Common Area"
              className="rounded-xl shadow-lg relative z-10"
            />
          </div>
        </div>

        {/* Mission */}
        <div className="bg-gray-800 rounded-xl p-10 mb-20 border border-gray-700 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500 rounded-full filter blur-3xl opacity-10"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500 rounded-full filter blur-3xl opacity-10"></div>
          
          <h2 className="text-3xl font-bold text-white mb-6 relative z-10">Our Mission</h2>
          <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed relative z-10">
            To provide students with a secure and supportive living environment
            that feels like home, enabling them to focus on their academic goals
            and personal growth.
          </p>
        </div>

        {/* Team */}
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Management Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {team.map((member, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2">
              <div className="relative mx-auto mb-4 w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-white">{member.name}</h3>
              <p className="text-gray-400">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Additional Features Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-900 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">24/7 Security</h3>
              <p className="text-gray-300">Round-the-clock security personnel and CCTV surveillance for your safety.</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-900 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Modern Facilities</h3>
              <p className="text-gray-300">Well-furnished rooms, high-speed internet, and modern common areas.</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-900 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Vibrant Community</h3>
              <p className="text-gray-300">Regular events and activities to help you connect with fellow students.</p>
            </div>
          </div>
        </div>
      </div>
    </div></div>
  );
};

export default About;