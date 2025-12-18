import React from 'react';

const HeroAir = () => {
  return (
    
    <section className="relative w-full h-screen bg-black text-white flex flex-col items-center pt-32 overflow-hidden">
      <div className="w-full h-3 md:h-4 bg-white"></div>
      <div className="z-10 flex flex-col items-center text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-2">
          iPhone 17 Pro
        </h1>
        <p className="text-2xl md:text-3xl text-gray-200 font-medium mb-8">
          All out Pro.
        </p>
        
        <div className="flex items-center space-x-4">
          <button className="bg-[#0071E3] hover:bg-[#0077ED] text-white px-6 py-2 rounded-full text-lg font-medium transition-all duration-300">
            Learn more
          </button>
          <button className="bg-transparent border border-[#0071E3] text-[#2997FF] hover:bg-[#0071E3] hover:text-white px-6 py-2 rounded-full text-lg font-medium transition-all duration-300">
            Buy
          </button>
        </div>
      </div>

      

      <div className="absolute bottom-0 w-full flex justify-center translate-y-10 md:translate-y-0">
        <img 
          src="https://www.apple.com/v/iphone-16-pro/c/images/overview/welcome/hero_endframe__b3cjfkquc2s2_large.jpg" 
          alt="iPhone Camera Setup" 
          className="w-[90%] md:w-[600px] lg:w-[800px] object-cover mask-image-gradient"
        />
      </div>

      
      <div className="absolute bottom-[-100px] left-1/2 transform -translate-x-1/2 w-[600px] h-[400px] bg-orange-900/20 blur-[100px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default HeroAir;