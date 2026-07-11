 "use client"; 


 import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
 export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
 
 <header className="w-full h-[83px] bg-white text-black border-b border-gray-100 flex items-center justify-between px-6 md:px-16 sticky top-0 z-50 shadow-sm">
        
        <div className="w-[114px] h-[83px] flex items-center relative">
          <div className="absolute w-[40px] h-[40px] md:w-[45px] md:h-[45px] border-2 border-[#00FFF0] rotate-45 rounded-sm left-2"></div>
          <span className="relative text-xl md:text-2xl font-black tracking-wider text-[#494949] z-10 left-3.5">
            TOTC
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 lg:gap-12 ml-auto mr-12">
          <a href="#" className="text-[#5B5B5B] hover:text-black font-medium transition-colors">Home</a>
          <a href="#" className="text-[#5B5B5B] hover:text-black font-medium transition-colors">Courses</a>
          <a href="#" className="text-[#5B5B5B] hover:text-black font-medium transition-colors">Careers</a>
          <a href="#" className="text-[#5B5B5B] hover:text-black font-medium transition-colors">Blog</a>
          <a href="#" className="text-[#5B5B5B] hover:text-black font-medium transition-colors">About</a>
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="bg-gray-200 border border-gray-300 flex items-center justify-center overflow-hidden cursor-pointer shadow-sm w-[45px] h-[45px] md:w-[63px] md:h-[63px] rounded-full">
            <img 
              src="public/images/2f32d3a9082c2e2832481561feec93a5e5c5e8d6.png"
              alt="User Profile" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-[1px] h-[30px] md:h-[40px] bg-gray-300 mx-1"></div>

          <ChevronDown className="hidden md:block w-6 h-6 text-[#5B5B5B] cursor-pointer" />

          <button 
            className="md:hidden p-2 text-[#5B5B5B] hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden fixed top-[83px] left-0 w-full bg-white border-b border-gray-200 shadow-lg z-40">
            <nav className="flex flex-col p-6 gap-2">
              <a href="#" className="text-[#5B5B5B]" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#" className="text-[#5B5B5B]" onClick={() => setIsMenuOpen(false)}>Courses</a>
              <a href="#" className="text-[#5B5B5B]" onClick={() => setIsMenuOpen(false)}>Careers</a>
              <a href="#" className="text-[#5B5B5B]" onClick={() => setIsMenuOpen(false)}>Blog</a>
              <a href="#" className="text-[#5B5B5B]" onClick={() => setIsMenuOpen(false)}>About</a>
            </nav>
          </div>
        )}
      </header>
  );

 }
