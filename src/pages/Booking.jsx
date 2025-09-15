// pages/Booking.jsx
import React, { useState } from 'react';

const Booking = () => {
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    roomType: '',
    checkInDate: '',
    duration: '6',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const roomTypes = [
    { id: 'single', name: 'Single Room' },
    { id: 'double', name: 'Double Room' },
    { id: 'dorm4', name: '4-Bed Dormitory' },
    { id: 'dorm6', name: '6-Bed Dormitory' }
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!bookingData.name.trim()) newErrors.name = 'Name is required';
    if (!bookingData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(bookingData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!bookingData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!bookingData.roomType) newErrors.roomType = 'Room type is required';
    if (!bookingData.checkInDate) {
      newErrors.checkInDate = 'Check-in date is required';
    } else if (new Date(bookingData.checkInDate) < new Date().setHours(0,0,0,0)) {
      newErrors.checkInDate = 'Check-in date cannot be in the past';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Booking request submitted! We will contact you shortly.');
      setBookingData({
        name: '',
        email: '',
        phone: '',
        roomType: '',
        checkInDate: '',
        duration: '6',
        message: ''
      });
      setErrors({});
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date in YYYY-MM-DD format for min date attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center text-white mb-12">Book Your Stay</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">Booking Form</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={bookingData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white ${
                    errors.name ? 'border-red-500' : 'border-gray-700'
                  }`}
                  required
                  aria-required="true"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white ${
                      errors.email ? 'border-red-500' : 'border-gray-700'
                    }`}
                    required
                    aria-required="true"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-gray-300 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={bookingData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white ${
                      errors.phone ? 'border-red-500' : 'border-gray-700'
                    }`}
                    required
                    aria-required="true"
                    aria-invalid={errors.phone ? 'true' : 'false'}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1 text-sm text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="roomType" className="block text-gray-300 mb-2">
                    Room Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="roomType"
                    name="roomType"
                    value={bookingData.roomType}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white ${
                      errors.roomType ? 'border-red-500' : 'border-gray-700'
                    }`}
                    required
                    aria-required="true"
                    aria-invalid={errors.roomType ? 'true' : 'false'}
                    aria-describedby={errors.roomType ? 'roomType-error' : undefined}
                  >
                    <option value="" className="text-gray-500">Select Room Type</option>
                    {roomTypes.map(room => (
                      <option key={room.id} value={room.id} className="text-white">
                        {room.name}
                      </option>
                    ))}
                  </select>
                  {errors.roomType && (
                    <p id="roomType-error" className="mt-1 text-sm text-red-500">
                      {errors.roomType}
                    </p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="checkInDate" className="block text-gray-300 mb-2">
                    Expected Check-in Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="checkInDate"
                    name="checkInDate"
                    value={bookingData.checkInDate}
                    onChange={handleChange}
                    min={today}
                    className={`w-full px-4 py-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white ${
                      errors.checkInDate ? 'border-red-500' : 'border-gray-700'
                    }`}
                    required
                    aria-required="true"
                    aria-invalid={errors.checkInDate ? 'true' : 'false'}
                    aria-describedby={errors.checkInDate ? 'checkInDate-error' : undefined}
                  />
                  {errors.checkInDate && (
                    <p id="checkInDate-error" className="mt-1 text-sm text-red-500">
                      {errors.checkInDate}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <label htmlFor="duration" className="block text-gray-300 mb-2">
                  Duration of Stay
                </label>
                <select
                  id="duration"
                  name="duration"
                  value={bookingData.duration}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                >
                  <option value="6">6 months</option>
                  <option value="12">12 months</option>
                  <option value="24">24 months</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Additional Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={bookingData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
              </button>
            </form>
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">Booking Information</h2>
            
            <div className="bg-gray-800 rounded-xl p-6 mb-8 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Booking Process</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-300">
                <li>Fill out the booking form with your details</li>
                <li>Our team will contact you within 24 hours</li>
                <li>Visit the hostel for a tour (optional)</li>
                <li>Submit required documents and security deposit</li>
                <li>Complete the admission formalities</li>
                <li>Move in on your selected date</li>
              </ol>
            </div>
            
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Required Documents</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>ID proof (CNIC, Passport, or Driver's License)</li>
                <li>Passport size photographs (2 copies)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
 
  );
};

export default Booking;
