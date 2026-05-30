"use client"
import React, { useEffect, useState } from "react"
import { motion } from "motion/react"
import { FaWhatsapp } from "react-icons/fa"

function Whatsapp() {
    const [show, setShow] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setShow(true)
        }, 2000) // 2 seconds delay

        return () => clearTimeout(timer)
    }, [])

    if (!show) return null
    return (
        <div className="fixed bottom-6 right-6 z-50">

            <motion.a
                href="https://wa.me/919846222512"
                target="_blank"
                rel="noopener noreferrer"
                animate={{ y: [0, -12, 0], opacity: 1 }}
                transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 1.5,
                    ease: "easeInOut"
                }}

                className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center"
            >
                <FaWhatsapp size={26} />
            </motion.a>

        </div>
    )
}

export default Whatsapp