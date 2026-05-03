// "use client"
// import React, { useState } from 'react'
// import { motion } from "motion/react"
// import Image from 'next/image'

// function Hero() {
//   const [pos, setPos] = useState({ x: 0, y: 0 })

//   return (
//     <motion.div
//       onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
//       className='h-screen pt-24 text-white flex items-center bg-black justify-between overflow-hidden relative'
//     >
//       <Image
//         src='/assets/hero_bg.png'
//         alt='hero_background'
//         fill
//         priority
//         className="blur-xs object-cover"
//       />

//       {/* CURSOR LIGHT */}
//       <motion.div
//         animate={{ x: pos.x - 150, y: pos.y - 150 }}
//         transition={{ type: "spring", stiffness: 120, damping: 25 }}
//         className="pointer-events-none fixed w-[300px] h-[300px] rounded-full bg-blue-400/20 blur-[120px] z-0"
//       />

//       {/* TEXT */}
//       <motion.div className='flex h-full gap-4 py-12 flex-col text-[#F1F5F9] justify-center flex-1 px-8'>
//         <motion.h1
//           initial={{ x: -150, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
//           className="text-7xl font-bold z-10"
//         >
//           Professional CCTV Installation Services
//         </motion.h1>
//         <motion.p
//           initial={{ x: -150, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
//           className="text-3xl font-bold z-10"
//         >
//           Secure Your Home & Business 24/7.
//         </motion.p>
//         <motion.p
//           initial={{ x: -150, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
//           className="text-2xl font-bold z-10"
//         >
//           Reliable surveillance systems for homes, offices, and shops.
//         </motion.p>
//       </motion.div>

//       {/* RIGHT IMAGE */}
//       <motion.div
//         initial={{ x: 200, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className="relative w-[600px] h-full z-10 flex-shrink-0"
//       >
//         <Image
//           src="/assets/hero_img.png"
//           alt="Hero Image"
//           fill
//           className="object-contain object-center"  // ✅ changed from object-cover
//         />
//       </motion.div>

//     </motion.div>
//   )
// }

// export default Hero
"use client"
import React, { useState } from 'react'
import { motion } from "motion/react"
import Image from 'next/image'

function Hero() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  return (
    <motion.div
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      className='min-h-screen pt-14 text-white bg-black relative overflow-hidden
                 flex flex-col lg:flex-row items-center justify-between'
    >
      {/* Background */}
      <Image
        src='/assets/hero_bg.png'
        alt='hero_background'
        fill
        priority
        className="blur-sm object-cover opacity-60"
      />

      {/* Cursor light - desktop only */}
      <motion.div
        animate={{ x: pos.x - 150, y: pos.y - 150 }}
        transition={{ type: "spring", stiffness: 120, damping: 25 }}
        className="pointer-events-none fixed w-[300px] h-[300px] rounded-full bg-blue-400/20 blur-[120px] z-0 hidden lg:block"
      />

      {/* TEXT SECTION */}
      <motion.div
        className='flex flex-col gap-4 text-[#F1F5F9] z-10
                   flex-1 px-6 py-8 items-center text-center
                   lg:items-start lg:text-left lg:px-12 lg:py-0 lg:max-w-[55%]'
      >
        <motion.h1
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold leading-tight"
        >
          Professional CCTV Installation Services
        </motion.h1>

        <motion.p
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
          className="text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-bold"
        >
          Secure Your Home & Business 24/7.
        </motion.p>

        <motion.p
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
          className="text-base sm:text-lg lg:text-lg xl:text-2xl font-semibold text-slate-300"
        >
          Reliable surveillance systems for homes, offices, and shops.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
          className="mt-2 px-8 py-3 bg-blue-600 hover:bg-blue-500 transition-colors
                     rounded-full text-white font-bold text-base sm:text-lg shadow-lg shadow-blue-900/40"
        >
          Get a Free Quote
        </motion.button>
      </motion.div>

      {/* CAMERA IMAGE */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="relative z-10 flex-shrink-0
                   w-[280px] h-[280px]
                   sm:w-[380px] sm:h-[380px]
                   md:w-[460px] md:h-[460px]
                   lg:w-[45%] lg:h-screen"
      >
        <Image
          src="/assets/hero_img.png"
          alt="CCTV installation service in Kottayam, Kerala"
          fill
          loading='eager'
          className="object-contain object-center"
        />
      </motion.div>

    </motion.div>
  )
}

export default Hero