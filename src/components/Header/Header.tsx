'use client'
import React, { RefObject } from 'react'
import { motion } from 'motion/react'

const container = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.5, staggerChildren: 0.15, delayChildren: 1 } }
}

const item = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
}

interface HeaderRef {
    serviceRef: RefObject<HTMLDivElement>
    homeRef: RefObject<HTMLDivElement>
    footerRef: RefObject<HTMLDivElement>
}

function Header({ serviceRef, homeRef, footerRef }: HeaderRef) {

    const scrollToRef = (ref: RefObject<HTMLDivElement>) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' })
    }
    return (
        <header className='fixed w-full top-0 z-60'>
            <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
                className="w-[95%] lg:w-[99%] lg:min-h-16 mt-2 lg:mt-3 mx-auto bg-white/8 backdrop-blur-xs shadow-md rounded-2xl">
                <div className="flex items-center justify-center p-4">
                    <ul className='flex text-white gap-4 text-sm lg:text-base lg:gap-10'>
                        <motion.li variants={item} onClick={() => scrollToRef(homeRef)} className='relative cursor-pointer after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full'>Home</motion.li>
                        <motion.li variants={item} onClick={() => scrollToRef(serviceRef)} className='relative cursor-pointer after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full'>Services</motion.li>
                        {/* <motion.li variants={item} className='relative cursor-pointer after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full'>About</motion.li> */}
                        <motion.li variants={item} onClick={() => scrollToRef(footerRef)} className='relative cursor-pointer after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full'>Contact</motion.li>
                    </ul>
                </div>
            </motion.div>
        </header>
    )
}

export default Header