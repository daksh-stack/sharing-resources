import React, { useState, useEffect } from 'react';

const AdSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const ads = [
    {
      id: 1,
      title: "New Collection Launch",
      subtitle: "Up to 60% Off",
      description: "Discover the latest trends in fashion",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=200&fit=crop",
      cta: "Shop Now",
      bgColor: "from-[#b28f7f] to-[#9a7a6a]"
    },
    {
      id: 2,
      title: "Flash Sale",
      subtitle: "Limited Time Only",
      description: "Get your favorite items at unbeatable prices",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=200&fit=crop",
      cta: "View Deals",
      bgColor: "from-[#8a6a5a] to-[#7a5a4a]"
    },
    {
      id: 3,
      title: "Free Shipping",
      subtitle: "On Orders Over $50",
      description: "No hidden fees, just pure savings",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=200&fit=crop",
      cta: "Learn More",
      bgColor: "from-[#b28f7f] to-[#8a6a5a]"
    },
    {
      id: 4,
      title: "Member Exclusive",
      subtitle: "VIP Access",
      description: "Join our loyalty program for special perks",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=200&fit=crop",
      cta: "Join Now",
      bgColor: "from-[#9a7a6a] to-[#b28f7f]"
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ads.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(timer);
  }, [ads.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev === 0 ? ads.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % ads.length);
  };

  return (
    <section className="relative w-full h-48 bg-gray-50 overflow-hidden animate-fade-in-up animation-delay-100">
      {/* Main Slider */}
      <div className="relative w-full h-full">
        {ads.map((ad, index) => (
          <div
            key={ad.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
            }`}
          >
            <div className={`w-full h-full bg-gradient-to-r ${ad.bgColor} flex items-center shadow-lg`}>
              <div className="flex-1 px-8 lg:px-12">
                <div className="text-white">
                  <h3 className="text-2xl lg:text-3xl font-bold mb-2 font-['Poppins']">{ad.title}</h3>
                  <p className="text-lg lg:text-xl font-semibold mb-2 text-yellow-200 opacity-90">{ad.subtitle}</p>
                  <p className="text-sm lg:text-base opacity-80 mb-4 font-light">{ad.description}</p>
                  <button className="bg-white text-[#b28f7f] px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-lg border border-transparent hover:border-[#b28f7f]/20">
                    {ad.cta}
                  </button>
                </div>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <div className="relative">
                  <img
                    src={ad.image}
                    alt={ad.title}
                    className="w-64 h-32 object-cover rounded-lg shadow-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {ads.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125 shadow-lg' : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/10">
        <div
          className="h-full bg-white/60 transition-all duration-300 ease-linear rounded-r-full"
          style={{ width: `${((currentSlide + 1) / ads.length) * 100}%` }}
        />
      </div>

      {/* Subtle overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/5 pointer-events-none"></div>
    </section>
  );
};

export default AdSlider;
