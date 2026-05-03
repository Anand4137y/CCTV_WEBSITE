"use client"
import React, { useRef } from 'react'
import Header from './Header/Header'
import Hero from './Hero/Hero'
import Services from './Services'
import Whatsapp from './Float/Whatsapp'
import Footer from './Footer'

function HomePage() {
    const serviceRef = useRef<HTMLDivElement>(null!);
    const homeRef = useRef<HTMLDivElement>(null!);
    const footerRef = useRef<HTMLDivElement>(null!);
    return (
        <>
            <Header serviceRef={serviceRef} homeRef={homeRef} footerRef={footerRef} />
            <div ref={homeRef}>
                <Hero />
            </div>
            <div ref={serviceRef}>
                <Services />
            </div>
            <Whatsapp />
            <div ref={footerRef}>
                <Footer />
            </div>
        </>
    )
}

export default HomePage
