import React from 'react'
import Swiper from 'swiper';
import SecuritySlider from './SecuritySlider';

function Services() {
  return (
    <div className="bg-black px-4 py-10 flex gap-2 flex-col items-center">
      <div className="text-[#1041A1] text-lg font-semibold">Our Services</div>
      <h1 className="font-semibold text-white text-lg md:text-3xl">Complete Security Solutions</h1>

      <div className="relative flex items-center justify-center w-full max-w-md">
        {/* Left Tapered Line */}
        <div className="flex-1 h-[2px] bg-gradient-to-l from-[#116BEF] to-transparent"></div>
        
        {/* Glowing Center Dot */}
        <div className="mx-4 relative flex items-center justify-center">
          {/* Inner Dot */}
          <div className="w-3 h-3 bg-[#116BEF] rounded-full z-10"></div>
          {/* Outer Glow */}
          <div className="absolute w-5 h-5 bg-[#116BEF]/40 rounded-full blur-sm"></div>
        </div>

        {/* Right Tapered Line */}
        <div className="flex-1 h-[2px] bg-gradient-to-r from-[#116BEF] to-transparent"></div>
      </div>

      <SecuritySlider/>
    </div>
  )
}

export default Services