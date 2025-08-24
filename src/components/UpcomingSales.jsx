import React from 'react';

const UpcomingSales = () => {
  const salesData = [
    {
      id: 1,
      image: "https://storage.googleapis.com/a1aa/image/b1d0b87d-cd7a-405c-b84c-f8344a4080ea.jpg",
      alt: "Woman with long brown hair wearing a black coat on a light gray background",
      title: "Summer Collection Sale",
      description: "Up to 50% off on selected items"
    },
    {
      id: 2,
      image: "https://storage.googleapis.com/a1aa/image/a83d3111-75ae-4400-1b77-cbd2f176a1de.jpg",
      alt: "Woman wearing a green overshirt on a brown background",
      title: "Back to School Deals",
      description: "Get ready for the new school year with great discounts"
    },
    {
      id: 3,
      image: "https://storage.googleapis.com/a1aa/image/b620863d-bdfa-4da2-bca6-97abc111c40d.jpg",
      alt: "Illustration of a woman with long dark brown hair on a black background",
      title: "Clearance Event",
      description: "Last chance to grab your favorites at reduced prices"
    }
  ];

  return (
    <section className="mt-10 max-w-6xl mx-auto animate-fade-in-up animation-delay-400">
      <h2 className="font-extrabold text-base mb-4 text-center animate-fade-in-up animation-delay-500 hover:scale-105 transition-transform duration-300">Upcoming Sales</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {salesData.map((sale, index) => (
          <article 
            key={sale.id} 
            className={`animate-fade-in-up animation-delay-${600 + (index * 100)} group cursor-pointer`}
          >
            <div className="relative overflow-hidden rounded-lg transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl">
              <img 
                alt={sale.alt}
                className="w-full object-cover group-hover:scale-110 transition-transform duration-700" 
                height="200" 
                src={sale.image} 
                width="400"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-semibold text-sm">{sale.title}</h3>
                <p className="text-xs opacity-90">{sale.description}</p>
              </div>
            </div>
            <h3 className="font-semibold text-sm mt-2 group-hover:text-[#b28f7f] transition-colors duration-300">{sale.title}</h3>
            <p className="text-xs text-[#6b6b6b] mt-1 group-hover:text-[#9a7a6a] transition-colors duration-300">{sale.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default UpcomingSales;
