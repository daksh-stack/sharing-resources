import React from 'react';

const ActionButtons = () => {
  const handlePrimaryAction = () => {
    console.log('Primary action clicked');
    // Add your primary action here
  };

  const handleSecondaryAction = () => {
    console.log('Secondary action clicked');
    // Add your secondary action here
  };

  const handleTertiaryAction = () => {
    console.log('Tertiary action clicked');
    // Add your tertiary action here
  };

  const handleNewsletterSignup = () => {
    console.log('Newsletter signup clicked');
    // Add newsletter signup functionality
  };

  const handleContactUs = () => {
    console.log('Contact us clicked');
    // Add contact form or navigation
  };

  const handleFollowUs = () => {
    console.log('Follow us clicked');
    // Add social media links
  };

  return (
    <section className="mt-12 max-w-6xl mx-auto px-6 animate-fade-in-up animation-delay-800">
      <h2 className="font-extrabold text-xl mb-6 text-center animate-fade-in-up animation-delay-900 hover:scale-105 transition-transform duration-300">Take Action</h2>
      
      {/* Primary Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center mb-8 animate-fade-in-up animation-delay-1000">
        <button 
          className="bg-black text-white font-bold px-8 py-3 text-sm rounded-md hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)]"
          onClick={handlePrimaryAction}
        >
          Start Shopping
        </button>
        <button 
          className="bg-[#b28f7f] text-white font-bold px-8 py-3 text-sm rounded-md hover:bg-[#9a7a6a] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 hover:shadow-[0_20px_25px_-5px_rgba(178,143,127,0.3)]"
          onClick={handleSecondaryAction}
        >
          Browse Collections
        </button>
        <button 
          className="bg-white text-black font-bold px-8 py-3 text-sm rounded-md border-2 border-black hover:bg-black hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1"
          onClick={handleTertiaryAction}
        >
          View All Deals
        </button>
      </div>

      {/* Secondary Action Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-8 animate-fade-in-up animation-delay-1100">
        <button 
          className="bg-gray-100 text-gray-800 font-medium px-6 py-2 text-sm rounded-md hover:bg-gray-200 hover:scale-105 hover:-translate-y-1 transition-all duration-300 hover:shadow-md"
          onClick={handleNewsletterSignup}
        >
          📧 Newsletter Signup
        </button>
        <button 
          className="bg-gray-100 text-gray-800 font-medium px-6 py-2 text-sm rounded-md hover:bg-gray-200 hover:scale-105 hover:-translate-y-1 transition-all duration-300 hover:shadow-md"
          onClick={handleContactUs}
        >
          📞 Contact Us
        </button>
        <button 
          className="bg-gray-100 text-gray-800 font-medium px-6 py-2 text-sm rounded-md hover:bg-gray-200 hover:scale-105 hover:-translate-y-1 transition-all duration-300 hover:shadow-md"
          onClick={handleFollowUs}
        >
          📱 Follow Us
        </button>
      </div>

      {/* Social Media Buttons */}
      <div className="flex flex-wrap gap-3 justify-center animate-fade-in-up animation-delay-1200">
        <button className="bg-blue-600 text-white font-medium px-4 py-2 text-sm rounded-md hover:bg-blue-700 hover:scale-105 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg transform">
          Facebook
        </button>
        <button className="bg-pink-500 text-white font-medium px-4 py-2 text-sm rounded-md hover:bg-pink-600 hover:scale-105 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg transform">
          Instagram
        </button>
        <button className="bg-blue-400 text-white font-medium px-4 py-2 text-sm rounded-md hover:bg-blue-500 hover:scale-105 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg transform">
          Twitter
        </button>
        <button className="bg-red-600 text-white font-medium px-4 py-2 text-sm rounded-md hover:bg-red-700 hover:scale-105 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg transform">
          Pinterest
        </button>
      </div>
    </section>
  );
};

export default ActionButtons;
