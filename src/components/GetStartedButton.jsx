import React from 'react';

const GetStartedButton = () => {
  const handleGetStarted = () => {
    // Add your get started functionality here
    console.log('Get Started clicked');
  };

  return (
    <div className="mt-8 flex justify-center animate-fade-in-up animation-delay-1300">
      <button 
        className="bg-black text-white font-extrabold text-sm rounded-md px-8 py-3 hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 hover:-translate-y-2 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] animate-pulse-glow"
        onClick={handleGetStarted}
      >
        Get Started
      </button>
    </div>
  );
};

export default GetStartedButton;
