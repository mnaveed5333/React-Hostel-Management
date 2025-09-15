// pages/Gallery.jsx
import React, { useState } from "react";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  
  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      caption: "Single Room",
      category: "rooms"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      caption: "Double Room",
      category: "rooms"
    },
    {
      id: 3,
      src: "https://plus.unsplash.com/premium_photo-1684263443066-64aecfd26911?w=500&auto=format&fit=crop&q=60",
      caption: "4-Bed Dormitory",
      category: "dormitories"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      caption: "6-Bed Dormitory",
      category: "dormitories"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1654943975174-602791f69c09?w=500&auto=format&fit=crop&q=60",
      caption: "Common Lounge",
      category: "common-areas"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1740759546556-ff8aaf35ecf9?w=500&auto=format&fit=crop&q=60",
      caption: "Dining Area",
      category: "common-areas"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1462536943532-57a629f6cc60?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
      caption: "Study Room",
      category: "common-areas"
    },
    {
      id: 12,
      src: "https://plus.unsplash.com/premium_photo-1727183904698-7a7963066170?w=500&auto=format&fit=crop&q=60",
      caption: "Kitchen",
      category: "common-areas"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=500&auto=format&fit=crop&q=60",
      caption: "Recreation Area",
      category: "common-areas"
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&auto=format&fit=crop&q=60",
      caption: "Bathroom",
      category: "facilities"
    },
    {
      id: 11,
      src: "data:image/webp;base64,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",
      caption: "Laundry Room",
      category: "facilities"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500&auto=format&fit=crop&q=60",
      caption: "Outdoor Space",
      category: "exterior"
    }
  ];

  const filters = [
    { id: "all", label: "All" },
    { id: "rooms", label: "Private Rooms" },
    { id: "dormitories", label: "Dormitories" },
    { id: "common-areas", label: "Common Areas" },
    { id: "facilities", label: "Facilities" },
    { id: "exterior", label: "Exterior" }
  ];

  const filteredImages = activeFilter === "all" 
    ? images 
    : images.filter(image => image.category === activeFilter);

  return (
    <div className="bg-gray-900 min-h-screen py-16">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Our Gallery</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our modern hostel facilities and comfortable living spaces designed for students
          </p>
        </div>

        {/* Filter Buttons */}
        

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-800 bg-gray-800"
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src}
                  alt={image.caption}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-4">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition duration-500">
                    <p className="text-white text-lg font-semibold mb-1">
                      {image.caption}
                    </p>
                    <div className="flex items-center">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      <span className="text-blue-300 text-sm capitalize">
                        {image.category.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-500 text-6xl mb-4">📷</div>
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No images found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;