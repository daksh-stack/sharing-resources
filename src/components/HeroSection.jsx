import React, { useState } from "react";

const HeroSection = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    // Add your search functionality here
    console.log("Searching for:", searchTerm);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleShopNow = () => {
    console.log('Shop Now clicked');
    // Add navigation to shop page
  };

  const handleViewDeals = () => {
    console.log('View Deals clicked');
    // Add navigation to deals page
  };

  const handleLearnMore = () => {
    console.log('Learn More clicked');
    // Add navigation to about page
  };

  return (
    <section
      className="relative rounded-xl overflow-hidden mt-6 max-w-7xl mx-auto h-[400px] lg:h-[500px] animate-fade-in-up animation-delay-300"
      style={{ backgroundColor: "#b28f7f" }}
    >
      <img
        alt="Illustration of a woman with long light brown hair wearing a black coat on a warm brown background"
        className="w-full h-full rounded-xl object-cover hover:scale-105 transition-transform duration-700"
        height="500"
        src="https://storage.googleapis.com/a1aa/image/0ff873f5-f37d-4dbf-6a61-2309f9ccf5d0.jpg"
        width="1400"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20 flex flex-col items-center justify-center px-8 lg:px-12 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Main Headline with Elegant Fade In */}
          <h1 className="text-white font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 animate-fade-in-up animation-delay-500">
            Discover Your Style
          </h1>
          
          {/* Subtitle with Subtle Fade In */}
          <p className="text-white text-lg sm:text-xl lg:text-2xl mt-4 mb-8 max-w-4xl mx-auto leading-relaxed animate-fade-in-up animation-delay-1000">
            Explore the latest trends and exclusive offers from top brands. Find
            your perfect look today.
          </p>
          
          {/* Search Bar with Smooth Slide Up */}
          <div
            aria-label="Search for items"
            className="mt-8 flex max-w-3xl w-full mx-auto rounded-xl overflow-hidden border-2 border-white bg-white shadow-2xl animate-fade-in-up animation-delay-1500 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] transition-all duration-500"
            role="search"
          >
            <input
              aria-label="Search for items"
              className="flex-grow px-6 py-4 text-lg text-[#4a4a4a] focus:outline-none focus:ring-2 focus:ring-[#b28f7f] focus:ring-opacity-50 transition-all duration-300"
              placeholder="Search for items, brands, or styles..."
              type="search"
              value={searchTerm}
              onChange={handleInputChange}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSearch(e);
                }
              }}
            />
            <button
              className="bg-black text-white font-bold px-8 py-4 text-lg hover:bg-gray-900 transition-all duration-300 min-w-[120px] hover:scale-105 hover:shadow-lg"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
          
          {/* Action Buttons with Staggered Entrance */}
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            {/* Shop Now Button */}
            <button 
              className="bg-white text-black font-bold px-8 py-3 text-base rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animation-delay-2000"
              onClick={handleShopNow}
            >
              Shop Now
            </button>
            
            {/* View Deals Button */}
            <button 
              className="bg-transparent text-white font-bold px-8 py-3 text-base rounded-lg border-2 border-white hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animation-delay-2200"
              onClick={handleViewDeals}
            >
              View Deals
            </button>
            
            {/* Learn More Button */}
            <button 
              className="bg-transparent text-white font-bold px-8 py-3 text-base rounded-lg border-2 border-white hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animation-delay-2400"
              onClick={handleLearnMore}
            >
              Learn More
            </button>
          </div>

          {/* Subtle Floating Decorative Elements */}
          <div className="absolute top-10 left-10 text-white/10 text-4xl animate-float animation-delay-3000">
            ✨
          </div>
          <div className="absolute top-20 right-20 text-white/10 text-3xl animate-float animation-delay-3200">
            🎯
          </div>
          <div className="absolute bottom-20 left-20 text-white/10 text-4xl animate-float animation-delay-3400">
            💎
          </div>
          <div className="absolute bottom-10 right-10 text-white/10 text-2xl animate-float animation-delay-3600">
            🌟
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
