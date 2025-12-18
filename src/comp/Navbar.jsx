// src/components/Navbar.jsx
import React from 'react';
import { IoBag } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";





const Navbar = () => {
  const navItems = ["Store", "Mac", "iPad", "iPhone", "Watch", "Vision", "AirPods", "TV & Home", "Entertainment", "Support"];

  return (
    <nav className=" w-full z-50 bg-black/90 backdrop-blur-md transition-all duration-300">
      <div className="max-w-[1024px] mx-auto px-4 h-11 flex justify-between items-center text-[12px] text-gray-300 font-light">
      
        <a href="#" className="hover:text-white transition-colors">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
             <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.8-1.31.05-2.3-1.3-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.5 1.3 0 2.53.88 3.31.88.78 0 2.26-1.09 3.81-.92 1.25.1 2.83.91 3.56 1.98-.03.02-2.13 1.23-2.11 3.66.02 2.93 2.59 3.96 2.63 3.98-.02.1-4.08 13.91-1.31 3.03zm-4.9-15.7c.68-.83 1.14-1.99.98-3.14-1.16.14-2.6.93-3.3 1.77-.6.73-1.07 1.9-.91 3.04 1.28.1 2.56-.84 3.23-1.67z" />
          </svg>
        </a>

      
        <ul className="hidden md:flex flex-1 justify-center space-x-9">
          {navItems.map((item) => (
            <li key={item}>
              <a href="#" className="hover:text-white transition-colors duration-300">
                {item}
              </a>
            </li>
          ))}
        </ul>

        
        <div className="flex space-x-5">
            <span className="hover:text-white cursor-pointer"><FaSearch />
</span>
            <span className="hover:text-white cursor-pointer"><IoBag />
</span>
        </div>
        
      </div>
    </nav>
    
  );
};

export default Navbar;