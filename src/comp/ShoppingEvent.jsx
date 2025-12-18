import React from 'react';

const ShoppingEvent = () => {
  return (
    <section className="relative w-full h-[calc(100vh-3rem)] bg-black text-white flex flex-col items-center pt-32 overflow-hidden">
      
      
      <div className="z-10 flex flex-col items-center text-center animate-fadeIn">
        <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter mb-2">
          iPhone 16 Pro
        </h2>
        <p className="text-2xl md:text-3xl text-gray-200 mb-8">
          Titanium. So strong. So light. So Pro.
        </p>
        

        <div className="flex space-x-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-lg font-medium transition-all">
            Learn more
          </button>
          <button className="border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-5 py-2 rounded-full text-lg font-medium transition-all">
            Buy
          </button>
        </div>
      </div>

      
      <div className="absolute top-0 w-full h-full bg-[url('https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ase-header-hero-offer-lastchance-202511_GEO_AMR?wid=1392&hei=640&fmt=png-alpha&.v=YnRtS1pvZW0xTkRGTDArTFMxM1dkMUxEM1F6TzRKUDBGZmkxZVZ0VGgrQUVWV1RLaDcwM0xEQkR1K2k1b2FDVWdmUTAwdkVTZ2lIV3gvZUtwRzlBSkV1RGVGY05iMGVCVXhlTE1BQUZjMDF2RnU0SUhoaEVITDlTZk9XOGU4eXQ')] bg-cover bg-center opacity-80 mt-20"></div>
    </section>
  );
};

export default ShoppingEvent;