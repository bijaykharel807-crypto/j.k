import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Search, ShoppingBag, Apple } from "lucide-react"; 

import "swiper/css";
import "swiper/css/pagination";


const slides = [
  {
    id: 1,
    title: "The Last Frontier", 
    image: "https://cultbox.co.uk/wp-content/uploads/2025/09/The-Last-Frontier-trailer.jpg",
  },
  {
    id: 2,
    title: "Slow Horses",
    image: "https://tse1.mm.bing.net/th/id/OIP.o8UmBSQs_OBSFkY1NFn6zAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 3,
    title: "Snoopy Presents",
    image: "https://www.comingsoon.net/wp-content/uploads/sites/3/2023/12/The-Snoopy-Show-Happiness-Is-Holiday-Traditions.jpeg",
  },
  {
    id: 4,
    title: "Monarch",
    image: "https://tse1.mm.bing.net/th/id/OIP.J2rdMqNKiA8kK6QW4Y4kSAHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 5,
    title: "Foundation",
    image: "https://ntvb.tmsimg.com/assets/p20232643_b_h8_ac.jpg?w=960&h=540",
  },
];

const AppleCarousel= () => {
  return (
    <div className="bg-white min-h-screen">
      
    
      


      <div className="pt-4 pb-10">
        <Swiper
          modules={[Pagination, Autoplay]}
          
          slidesPerView={'auto'}  
          centeredSlides={true}   
          spaceBetween={16}      
          loop={true}              
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="apple-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id} className="w-[85%] md:w-[60%] lg:w-[980px]">
    
              <div className="relative group overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-[1.01]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-auto object-cover shadow-lg"
                />
                
                
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white text-black font-semibold text-sm px-5 py-2 rounded-full shadow-md">
                        Stream Now
                    </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      
      <style jsx>{`
        /* Override Swiper's blue dots to match Apple's grey style */
        .apple-swiper .swiper-pagination-bullet {
          background-color: #888;
          opacity: 0.6;
          width: 8px;
          height: 8px;
          margin: 0 6px !important;
          transition: all 0.3s ease;
        }
        .apple-swiper .swiper-pagination-bullet-active {
          background-color: #333;
          opacity: 1;
        }
        .apple-swiper .swiper-wrapper {
            padding-bottom: 40px; /* Make room for the dots */
        }
      `}</style>

    </div>
  );
};

export default AppleCarousel;