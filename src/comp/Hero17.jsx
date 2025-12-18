import React from 'react';

// Reusable Card Component
const GridItem = ({ title, subtitle, logo, lightText, links, image, bgColor, imageClass }) => {
  return (
    <div className={`relative group overflow-hidden ${bgColor || 'bg-white'} h-[500px] md:h-[580px] w-full flex flex-col items-center pt-12 md:pt-16 text-center transition-transform duration-500 hover:shadow-xl`}>
      
    
      <div className="z-10 px-4 mb-8 animate-fadeIn">
        
        
        {logo ? (
          <div className="mb-2 flex justify-center text-3xl md:text-4xl text-black">
            {logo}
          </div>
        ) : (
          <h3 className={`text-3xl md:text-4xl font-semibold mb-2 ${lightText ? 'text-white' : 'text-black'}`}>
            {title}
          </h3>
        )}

        
        <p className={`text-lg md:text-xl mb-4 max-w-md mx-auto ${lightText ? 'text-gray-100' : 'text-gray-900'}`}>
          {subtitle}
        </p>

        
        <div className="flex justify-center gap-4 mt-4">
          {links.map((link, index) => (
            <button 
              key={index}
              className={`px-5 py-2 rounded-full text-[15px] font-medium transition-all duration-300 ${
                index === 0 
                  ? 'bg-[#0071E3] text-white hover:bg-[#0077ED]' 
                  : 'text-[#0071E3] hover:bg-[#0071E3] hover:text-white border border-[#0071E3]' 
              }`}
            >
              {link}
            </button>
          ))}
        </div>
      </div>

      
      <div className="flex-grow w-full flex items-end justify-center overflow-hidden">
        <img 
          src={image} 
          alt={title || "Product"} 
          className={`object-contain transition-transform duration-700 group-hover:scale-105 ${imageClass}`} 
        />
      </div>
    </div>
  );
};


const Hero17 = () => {
  const products = [
    {
      id: 1,
      logo: <span className="text-5xl"></span>, 
      title: "Holiday",
      subtitle: "Give something special.",
      sub2: "Find what they've been waiting for all year.",
      links: ["Shop gifts"],
      image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?q=80&w=1000&auto=format&fit=crop", 
      imageClass: "h-[300px] mb-10 mix-blend-multiply opacity-80", 
      bgColor: "bg-white",
    },
    {
      id: 2,
      title: "AirPods Pro 3",
      subtitle: "The world's best In-ear Active Noise Cancellation.",
      links: ["Learn more", "Buy"],
      image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MME73?wid=1000&hei=1000&fmt=jpeg&qlt=95&.v=1632861342000",
      imageClass: "w-[300px] mb-20",
      bgColor: "bg-white",
    },
    {
      id: 3,
      title: "iPad Air",
      subtitle: "Now supercharged by the M3 chip.",
      links: ["Learn more", "Buy"],
      image: "https://www.apple.com/newsroom/images/2024/05/apple-unveils-the-redesigned-11-inch-and-all-new-13-inch-ipad-air-with-m2/article/Apple-iPad-Air-hero-240507_big.jpg.large_2x.jpg",
      imageClass: "h-[400px]",
      bgColor: "bg-[#EAF5FF]", 
    },
    {
      id: 4,
      logo: <div className="font-semibold text-3xl">WATCH <span className="font-light">SERIES 11</span></div>,
      subtitle: "The ultimate way to watch your health.",
      links: ["Learn more", "Buy"],
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1000&auto=format&fit=crop", 
      imageClass: "h-[350px] object-cover w-full",
      bgColor: "bg-[#F5F5F7]", 
    },
    {
      id: 5,
      logo: <div className="font-semibold text-3xl">Trade In</div>,
      subtitle: "Get up to $180-$670 in credit when you trade in iPhone 13 or higher.",
      links: ["Get your estimate"],
      image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1000&auto=format&fit=crop", 
      imageClass: "h-[350px] object-cover w-full",
      bgColor: "bg-white",
    },
    {
      id: 6,
      logo: <div className="font-semibold text-3xl">Card</div>,
      subtitle: "Get up to 3% Daily Cash back with every purchase.",
      links: ["Learn more", "Apply now"],
      image: "https://www.macrumors.com/images-new/applecard.jpg", 
      imageClass: "w-[400px] mb-24 rotate-[-5deg]",
      bgColor: "bg-white",
    },
  ];

  return (
    <section className="bg-[#F5F5F7] p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1600px] mx-auto">
        {products.map((product) => (
          <GridItem 
            key={product.id}
            {...product}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero17;