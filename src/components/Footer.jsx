"use client";
import React, { useEffect, useRef, useState } from 'react'
import { FaAward } from "react-icons/fa";
import Image from 'next/image';
import { FaClockRotateLeft } from "react-icons/fa6";
import { BiSolidCctv } from "react-icons/bi";
import { FaUsers } from "react-icons/fa6";
import { FaPhone, FaEnvelope, FaRegClock } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

// Reusable variants
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
            ease: "easeOut",
        },
    }),
};

const fadeIn = {
    hidden: { opacity: 0 },
    visible: (i = 0) => ({
        opacity: 1,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
            ease: "easeOut",
        },
    }),
};

const statsData = [
    { icon: <FaAward className="text-3xl" />, target: 10, suffix: "+ Years", label: "Industry Experience" },
    { icon: <FaClockRotateLeft className="text-3xl" />, value: "24/7", label: "Active Support" },
    { icon: <BiSolidCctv className="text-3xl" />, target: 500, suffix: "+", label: "Success Installations" },
    { icon: <FaUsers className="text-3xl" />, target: 500, suffix: "+", label: "Happy Clients" },
];

const contactItems = [
    { icon: <FaLocationDot className="text-white text-lg shrink-0" />, text: "Kottayam, Kerala" },
    { icon: <FaPhone className="text-white text-lg shrink-0" />, text: "+91 95795 45770" },
    { icon: <FaEnvelope className="text-white text-lg shrink-0" />, text: "solutionsply2025@gmail.com" },
    { icon: <FaRegClock className="text-white text-lg shrink-0" />, text: "Mon–Sat: 9:00 AM – 05:00 PM" },
];

const CountUp = ({ target, suffix = "", duration = 2 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: duration * 1000, stiffness: 80, damping: 20 });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (inView) {
            motionValue.set(target);
        }
    }, [inView, motionValue, target]);

    useEffect(() => {
        const unsubscribe = springValue.on("change", (latest) => {
            setCount(Math.round(latest));
        });
        return () => unsubscribe();
    }, [springValue]);

    return (
        <span ref={ref} className="font-medium text-lg">
            {count}
            {suffix}
        </span>
    );
};

function Footer() {
    return (
        <div className="relative py-6 lg:py-0 h-auto md:min-h-96 lg:h-96 flex items-center justify-center text-white overflow-hidden">
            <Image
                src="/assets/footer_bg_img.png"
                fill
                alt="footer background"
                priority
                className="object-cover object-top"
            />

            <div className="relative bg-black/35 flex flex-col gap-3 w-full h-[80%] items-center justify-center px-4 lg:px-0">

                {/* Stats Row */}
                <div className="w-full lg:w-[80%] flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-center lg:justify-between h-auto lg:h-14 py-2 lg:py-0">

                    {/* Logo */}
                    <motion.div
                        className="flex flex-col lg:flex-row items-center lg:items-center h-full w-auto p-1 text-center lg:text-left"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        custom={0}
                    >
                        <Image src="/assets/logo.png" alt="logo" width={60} height={60} />
                        <div className="mt-2 lg:mt-0 lg:ml-2">
                            <div className="flex justify-center lg:justify-start gap-2">
                                <span className="font-bold text-2xl">Secure</span>
                                <span className="font-bold text-2xl text-red-500">Vision</span>
                            </div>
                            <p className="text-sm text-center font-bold">with</p>
                            <p className="text-sm font-bold">Solution Security Systems</p>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    {statsData.map((stat, i) => (
                        <React.Fragment key={stat.label}>
                            <hr className="hidden lg:block w-[1px] mx-1 h-[80%] self-center bg-white" />
                            <motion.div
                                className="flex items-center justify-center lg:justify-start h-full gap-2 w-auto p-1 text-center lg:text-left"
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={i + 1}
                            >
                                {stat.icon}
                                <div>
                                    <div>
                                        {stat.target ? (
                                            <CountUp target={stat.target} suffix={stat.suffix} />
                                        ) : (
                                            <span className="font-medium text-lg">{stat.value}</span>
                                        )}
                                    </div>
                                    <p className="text-sm">{stat.label}</p>
                                </div>
                            </motion.div>
                        </React.Fragment>
                    ))}
                </div>

                {/* Bottom Row */}
                <div className="w-full lg:w-[80%] h-auto p-2 gap-8 grid grid-cols-1 lg:grid-cols-3 items-center lg:items-start text-center lg:text-left">

                    {/* Description */}
                    <motion.div
                        className="text-sm px-4 lg:px-0 font-medium leading-relaxed max-w-[360px] mx-auto lg:mx-0"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        custom={5}
                    >
                        We provide advanced CCTV surveillance
                        solutions for homes, businesses and
                        industries with 24/7 protection and
                        reliable support.
                    </motion.div>

                    {/* Contact Info */}
                    <div className="flex items-start justify-center flex-col gap-1 border-white/10 max-w-[360px] mx-auto lg:mx-0">
                        {contactItems.map((item, i) => (
                            <motion.div
                                key={item.text}
                                className="flex items-center gap-3 text-white"
                                variants={fadeIn}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                custom={6 + i}
                            >
                                {item.icon}
                                <span className="text-sm font-medium tracking-wide">{item.text}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Call Now Button */}
                    <motion.div
                        className="flex h-full items-center justify-center w-full"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        custom={10}
                    >
                        <motion.a
                        href="tel:+919846222512"
                            className="w-full max-w-[260px] flex cursor-pointer items-center justify-center gap-2 text-white font-bold text-base tracking-widest uppercase py-3 rounded-lg border-2 border-red-500 shadow-lg px-6"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <FaPhone className="text-lg" />
                            Call Now
                        </motion.a>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}

export default Footer;