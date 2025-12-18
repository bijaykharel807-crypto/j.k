
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#F5F5F7] text-xs text-gray-500 font-sans">
      <div className="max-w-5xl mx-auto px-4 py-8">
        
        
        <div className="border-b border-gray-300 pb-6 mb-6 space-y-3">
          <p>
            1. Offer valid on qualifying purchases of Eligible Products (excludes carrier-connected iPhone purchases) from November 28, 2025...
          </p>
          <p>
            To access and use all Apple Card features and products available only to Apple Card users, you must add Apple Card to Wallet...
          </p>
        </div>

      
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-8 mb-8 text-[12px]">
          
          
          <div className="flex flex-col gap-6">
            <FooterColumn 
              title="Shop and Learn" 
              links={['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'Vision', 'AirPods', 'TV & Home', 'AirTag', 'Accessories', 'Gift Cards']} 
            />
            <FooterColumn 
              title="Apple Wallet" 
              links={['Wallet', 'Apple Card', 'Apple Pay', 'Apple Cash']} 
            />
          </div>

       
          <div className="flex flex-col gap-6">
            <FooterColumn 
              title="Account" 
              links={['Manage Your Apple Account', 'Apple Store Account', 'iCloud.com']} 
            />
            <FooterColumn 
              title="Entertainment" 
              links={['Apple One', 'Apple TV', 'Apple Music', 'Apple Arcade', 'Apple Fitness+', 'Apple News+', 'Apple Podcasts', 'Apple Books', 'App Store']} 
            />
          </div>

      
          <div className="flex flex-col gap-6">
             <FooterColumn 
              title="Apple Store" 
              links={['Find a Store', 'Genius Bar', 'Today at Apple', 'Group Reservations', 'Apple Camp', 'Apple Store App', 'Certified Refurbished', 'Apple Trade In', 'Financing', 'Carrier Deals at Apple', 'Order Status', 'Shopping Help']} 
            />
          </div>

        
          <div className="flex flex-col gap-6">
            <FooterColumn 
              title="For Business" 
              links={['Apple and Business', 'Shop for Business']} 
            />
            <FooterColumn 
              title="For Education" 
              links={['Apple and Education', 'Shop for K-12', 'Shop for College']} 
            />
            <FooterColumn 
              title="For Healthcare" 
              links={['Apple and Healthcare']} 
            />
            <FooterColumn 
              title="For Government" 
              links={['Apple and Government', 'Shop for Veterans and Military', 'Shop for State and Local Employees', 'Shop for Federal Employees']} 
            />
          </div>

      
          <div className="flex flex-col gap-6">
             <FooterColumn 
              title="Apple Values" 
              links={['Accessibility', 'Education', 'Environment', 'Inclusion and Diversity', 'Privacy', 'Racial Equity and Justice', 'Supply Chain Innovation']} 
            />
            <FooterColumn 
              title="About Apple" 
              links={['Newsroom', 'Apple Leadership', 'Career Opportunities', 'Investors', 'Ethics & Compliance', 'Events', 'Contact Apple']} 
            />
          </div>
        </div>

 
        <div className="pt-8 border-t border-gray-300">
          
          <div className="mb-4 text-gray-500">
            More ways to shop: <a href="#" className="text-[#0066CC] hover:underline">Find an Apple Store</a> or <a href="#" className="text-[#0066CC] hover:underline">other retailer</a> near you. Or call 1-800-MY-APPLE.
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-2">
            
     
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
              <div className="whitespace-nowrap">
                Copyright © 2025 Apple Inc. All rights reserved.
              </div>
              
              <div className="flex flex-wrap gap-x-2">
                <a href="#" className="hover:underline hover:text-gray-800 border-r border-gray-400 pr-3 leading-none">Privacy Policy</a>
                <a href="#" className="hover:underline hover:text-gray-800 border-r border-gray-400 pr-3 leading-none">Terms of Use</a>
                <a href="#" className="hover:underline hover:text-gray-800 border-r border-gray-400 pr-3 leading-none">Sales and Refunds</a>
                <a href="#" className="hover:underline hover:text-gray-800 border-r border-gray-400 pr-3 leading-none">Legal</a>
                <a href="#" className="hover:underline hover:text-gray-800 leading-none">Site Map</a>
              </div>
            </div>


            <div className="mt-4 md:mt-0 font-medium text-gray-600 whitespace-nowrap cursor-pointer hover:underline">
              United States
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
};


const FooterColumn = ({ title, links }) => (
  <div>
    <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
    <ul className="space-y-2">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="text-gray-600 hover:text-gray-900 hover:underline transition-colors block">
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);
     export default Footer;