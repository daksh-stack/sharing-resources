import React from 'react';
import { HiSearch, HiHeart, HiTag } from 'react-icons/hi';

const FeaturesSection = () => {
  const handleSmartSearch = () => {
    console.log('Smart Search clicked');
    // Add navigation to search page or open search modal
  };

  const handleWishlist = () => {
    console.log('Wishlist clicked');
    // Add navigation to wishlist page
  };

  const handleExclusiveDeals = () => {
    console.log('Exclusive Deals clicked');
    // Add navigation to deals page
  };

  const featuresData = [
    {
      id: 1,
      icon: <HiSearch className="text-2xl" />,
      title: "Smart Search",
      description: "Find exactly what you're looking for with our advanced search filters.",
      action: handleSmartSearch
    },
    {
      id: 2,
      icon: <HiHeart className="text-2xl" />,
      title: "Wishlist",
      description: "Save your favorite items for later and get notified when they're on sale.",
      action: handleWishlist
    },
    {
      id: 3,
      icon: <HiTag className="text-2xl" />,
      title: "Exclusive Deals",
      description: "Access special discounts and promotions available only to our members.",
      action: handleExclusiveDeals
    }
  ];

  return (
    <section className="mt-10 max-w-6xl mx-auto animate-fade-in-up animation-delay-600">
      <h2 className="font-extrabold text-base mb-6 text-center animate-fade-in-up animation-delay-700 hover:scale-105 transition-transform duration-300">Explore Our Features</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {featuresData.map((feature, index) => (
          <button
            key={feature.id}
            className={`group border-2 border-[#e5e5e5] rounded-lg p-6 flex flex-col items-center space-y-4 hover:border-[#b28f7f] hover:shadow-2xl transition-all duration-500 bg-white hover:bg-[#fafafa] animate-fade-in-up animation-delay-${800 + (index * 100)} transform hover:scale-105 hover:-translate-y-2`}
            onClick={feature.action}
          >
            <div className="text-[#b28f7f] group-hover:text-[#9a7a6a] transition-all duration-300 group-hover:scale-110">
              {feature.icon}
            </div>
            <h3 className="font-semibold text-base text-[#1a1a1a] group-hover:text-[#b28f7f] transition-all duration-300">
              {feature.title}
            </h3>
            <p className="text-sm text-[#6b6b6b] text-center leading-relaxed group-hover:text-[#9a7a6a] transition-all duration-300">
              {feature.description}
            </p>
            <div className="text-[#b28f7f] font-medium text-sm group-hover:text-[#9a7a6a] transition-all duration-300 group-hover:translate-x-1 transform">
              Click to Explore →
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
