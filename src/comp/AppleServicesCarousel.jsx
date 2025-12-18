import React, { useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import { Apple, Play, Pause } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/free-mode';


const cards = [
  {
    id: 1,
    layout: 'split', 
    bgColor: 'bg-[#dc4cc7]', 
    textColor: 'text-black',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Features116/v4/69/c3/29/69c3291a-99a6-c488-fd68-71a570fd45dc/3ab8d36c-b305-4b1f-a1c9-323c5be0a93d.png/1200x630SC.DN01-60.jpg?l=en-GB',
    title: "A-List Pop",
    service: "Music",
    
    audioSrc: "https://v.wejfknwejfkerf.org/dl.php?id=22739aaf5c631e1a9655a4a5d2978ee2" 
  },
  {
    id: 2,
    layout: 'full',
    
    videoSrc: "https://video-bos5-1.xx.fbcdn.net/o1/v/t2/f2/m266/AQMniGGp4olpTZ6lYeA78jnezepvzRkyCcprVWNcBNPWLwvK58fDiNP_7UeYW2ms7tn_MxKfz2kvmCDqknLirgUBdfu_UhujlQY.mp4?strext=1&_nc_cat=105&_nc_sid=8bf8fe&_nc_ht=video-bos5-1.xx.fbcdn.net&_nc_ohc=eWDw5NtkiUMQ7kNvwHBrMGZ&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5GQUNFQk9PSy4uQzMuMTcyOC5jb21wcmVzc2VkX3NvdXJjZSIsInhwdl9hc3NldF9pZCI6NTYyNDQzMjIzMzcwNTM1LCJhc3NldF9hZ2VfZGF5cyI6MzYyLCJ2aV91c2VjYXNlX2lkIjoxMDEyMywiZHVyYXRpb25fcyI6NTIsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&_nc_gid=mERnWIFuv5oKjnxQL6EIXg&_nc_zt=28&oh=00_AfhVX0nHBrnmL35LX8Gfw9SR5j2TotEjy2QcMN3KTIc94Q&oe=692F1FBD&bitrate=2413994&tag=compressed_source&dl=1", 
    image: 'https://www.gamereactor.eu/media/32/_4353263b.png', 
    title: "Balatro+",
    service: "Arcade"
  },
  {
    id: 3,
    layout: 'full',
    
    videoSrc: "https://video-hou1-1.xx.fbcdn.net/o1/v/t2/f2/m366/AQMy_kojF0PY1fHkNNVkBM5mABufbg2xHngE0MvXv9Wx2xLdE85_k1x2yF__io8J6_DA7gHGwuB9HTUj0wYlyGNh-k-wT00AsY6rOS93DQOttg.mp4?_nc_cat=104&_nc_sid=5e9851&_nc_ht=video-hou1-1.xx.fbcdn.net&_nc_ohc=NhTtXIaaUDsQ7kNvwFL93tM&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5GQUNFQk9PSy4uQzMuNzIwLmRhc2hfaDI2NC1iYXNpYy1nZW4yXzcyMHAiLCJ4cHZfYXNzZXRfaWQiOjg0NTAyODYzMTU5Njg4NywiYXNzZXRfYWdlX2RheXMiOjAsInZpX3VzZWNhc2VfaWQiOjEwMTIyLCJkdXJhdGlvbl9zIjoyMzgsInVybGdlbl9zb3VyY2UiOiJ3d3cifQ%3D%3D&ccb=17-1&vs=174b213a019fb1f&_nc_vs=HBksFQIYRWZiX2VwaGVtZXJhbC8zODQ4OTVGNUIzRUUzRUQ3OTA4RDE1ODE5NDYxNTNBOF9tdF8xX3ZpZGVvX2Rhc2hpbml0Lm1wNBUAAsgBEgAVAhhAZmJfcGVybWFuZW50LzM5NDhDQUZGQTQwRTg3N0MxRkI5NzZERDUzOUUxNzlFX2F1ZGlvX2Rhc2hpbml0Lm1wNBUCAsgBEgAoABgAGwKIB3VzZV9vaWwBMRJwcm9ncmVzc2l2ZV9yZWNpcGUBMRUAACauvcr2kaOAAxUCKAJDMywXQG3HdLxqfvoYGWRhc2hfaDI2NC1iYXNpYy1nZW4yXzcyMHARAHUCZZSeAQA&_nc_gid=4HbZSpSXvGe_cAkNCq0KWw&_nc_zt=28&oh=00_AfjiGbd3-HxhsXD_BZyE7ZgnzfAHKsn5IKouKT0qRf5Spg&oe=69333068&bitrate=1664551&tag=dash_h264-basic-gen2_720p&dl=1",
    image: 'https://tse2.mm.bing.net/th/id/OIP.3LUtykfF2-YGna0R_G3UiAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    title: "Strong and Calm Combos",
    service: "Fitness+"
  },
  {
    id: 4,
    layout: 'split',
    bgColor: 'bg-[#1c1c1e]', 
    textColor: 'text-white',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Features/v4/dc/cf/89/dccf8922-21e7-765c-edea-bca02bbb1300/a4ca9f85-f07a-458e-a753-ae8e1b875466.png/592x592sr.webp',
    title: "Seth Rogen: The Interview",
    service: "Music",
    
    audioSrc: "https://i.wejfknwejfkerf.org/dl.php?id=76c7d7c591d5dd69bf88600dc3c435e0"
  }
];

const AppleServicesCarousel = () => {
  
  const [playingId, setPlayingId] = useState(null);

  const toggleAudio = (id, audioRef) => {
    if (playingId === id) {
      audioRef.current.pause();
      setPlayingId(null);
    } else {
      
      setPlayingId(id);
    }
  };

  return (
    <div className="w-full bg-[#111] py-12 pl-4 md:pl-10 font-sans">
      <Swiper
        slidesPerView={'auto'}
        spaceBetween={16}
        freeMode={true}
        modules={[FreeMode]}
        className="w-full"
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id} className="w-[320px] md:w-[380px]">
            <CardItem 
              card={card} 
              isPlaying={playingId === card.id} 
              onToggleAudio={toggleAudio}
              stopAudio={() => setPlayingId(null)} 
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

const CardItem = ({ card, isPlaying, onToggleAudio, stopAudio }) => {
  const audioRef = useRef(null);


  useEffect(() => {
    if (!card.audioSrc) return;

    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, card.audioSrc]);

  return (
    <div className={`
        relative h-[220px] w-full rounded-xl overflow-hidden cursor-pointer group shadow-lg transition-transform duration-300 hover:scale-[1.02]
        ${card.layout === 'split' ? card.bgColor : 'bg-black'}
    `}>
      
      
      {card.videoSrc ? (
        <>
           
           <video 
             src={card.videoSrc} 
             autoPlay 
             loop 
             muted 
             playsInline 
             className="absolute inset-0 w-full h-full object-cover opacity-80"
           />
    
           <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
           
           
           <div className="absolute bottom-0 left-0 w-full p-4 flex justify-between items-end z-10">
             <h3 className="text-white font-bold text-lg leading-tight max-w-[75%]">
               {card.title}
             </h3>
             <div className="flex items-center text-white text-xs font-semibold">
               <Apple size={12} fill="currentColor" className="mr-[2px]" /> {card.service}
             </div>
           </div>
        </>
      ) : card.layout === 'split' ? (

        <div className="flex h-full items-center p-5">
          
          <div className="relative h-40 w-40 flex-shrink-0 group/img">
            <img 
              src={card.image} 
              alt={card.title} 
              className="h-full w-full rounded-lg shadow-md object-cover"
            />
            
            
            {card.audioSrc && (
              <button 
                onClick={(e) => {
                  e.stopPropagation(); 
                  onToggleAudio(card.id, audioRef);
                }}
                className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 rounded-lg backdrop-blur-[2px]"
              >
                <div className="bg-white/20 backdrop-blur-md rounded-full p-3 border border-white/50 text-white hover:scale-110 transition-transform">
                  {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                </div>
              </button>
            )}

            
            {card.audioSrc && (
              <audio 
                ref={audioRef} 
                src={card.audioSrc} 
                onEnded={stopAudio} 
              />
            )}
          </div>
          
        
          <div className={`flex flex-col justify-center ml-4 h-full relative flex-1 ${card.textColor}`}>
            <h3 className="font-bold text-lg leading-snug line-clamp-3">
                {card.title}
            </h3>
            <div className="absolute bottom-1 right-0 flex items-center text-xs font-semibold opacity-90">
              <Apple size={12} fill="currentColor" className="mr-[2px]" /> {card.service}
            </div>
          </div>
        </div>
      ) : (
        
        <img src={card.image} className="w-full h-full object-cover" alt="" />
      )}
    </div>
  );
};

export default AppleServicesCarousel;
git remote set-url origin https://github.com/YOUR-USERNAME/your-new-repo-name.git
git push -u origin main