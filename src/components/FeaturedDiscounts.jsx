import React from 'react';

const FeaturedDiscounts = () => {
  const discountsData = [
    {
      id: 1,
      image: "https://storage.googleapis.com/a1aa/image/89e7d4f7-d8d6-4e9e-17e0-13701066d2b9.jpg",
      alt: "Woman wearing brown pants and white shirt on a muted brown background",
      title: "20% Off on All Dresses"
    },
    {
      id: 2,
      image: "https://storage.googleapis.com/a1aa/image/72572b88-82f9-47b0-f7d7-402c93307f6a.jpg",
      alt: "Woman wearing a black blazer on a white background",
      title: "Buy One Get One Free on Shoes"
    },
    {
      id: 3,
      image: "https://storage.googleapis.com/a1aa/image/35e095fb-484c-4c51-6a50-028fca25ef40.jpg",
      alt: "Woman wearing a black cardigan on a light gray background",
      title: "Special Offer on Accessories"
    }
  ];

  return (
    <section className="mt-10 max-w-6xl mx-auto">
      <h2 className="font-extrabold text-base mb-4">Featured Discounts</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {discountsData.map((discount) => (
          <article key={discount.id}>
            <img 
              alt={discount.alt}
              className="rounded-lg w-full object-cover" 
              height="200" 
              src={discount.image} 
              width="400"
            />
            <h3 className="font-semibold text-sm mt-2">{discount.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeaturedDiscounts;
