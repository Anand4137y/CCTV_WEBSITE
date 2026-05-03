"use client";
import { Swiper, SwiperSlide } from "swiper/react";
// 1. Removed Virtual, added EffectCoverflow for a smoother visual transition
import { Navigation, Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import { FaShieldAlt, FaMobileAlt, FaTools } from "react-icons/fa";
import { MdCorporateFare } from "react-icons/md";
import { BiSolidCctv } from "react-icons/bi";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const sliderData = [
    {
        title: "Remote Monitoring",
        icon: <FaMobileAlt />,
        desc: "Monitor your property anytime, anywhere with our mobile app and remote access solutions.",
        img: "/assets/img1.png",
    },
    {
        title: "Office Surveillance",
        icon: <MdCorporateFare />,
        desc: "Advanced surveillance systems to ensure a secure and productive work environment for your business.",
        img: "/assets/img2.png",
    },
    {
        title: "Home Security",
        icon: <FaShieldAlt />,
        desc: "Smart security solutions to protect what matters most - your home and your loved ones.",
        img: "/assets/img3.png",
    },
    {
        title: "Maintenance & Support",
        icon: <FaTools />,
        desc: "Reliable maintenance and 24/7 support to keep your security systems running smoothly.",
        img: "/assets/img4.png",
    },
    {
        title: "CCTV Installation",
        icon: <BiSolidCctv />,
        desc: "Professional installation of high-quality CCTV systems for complete safety and peace of mind.",
        img: "/assets/img5.png",
    },
];

export default function SecuritySlider() {
    return (
        <div className="w-full py-8 px-4 overflow-hidden bg-black">
            <div className="mx-auto w-full max-w-[1400px]">
                <Swiper
                    // 2. Updated modules
                    modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
                    effect={"coverflow"}
                    grabCursor={true}
                    centeredSlides={true}
                    loop={true}
                    // 3. Set loopedSlides to match your data length to prevent empty gaps
                    // 4. Fixed slidesPerView is more stable than "auto" for loops
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: false,
                    }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    navigation={true}
                    pagination={{ clickable: true }}
                    className="security-swiper !pb-14 !pt-10"
                >
                    {sliderData.map((item, index) => (
                        <SwiperSlide key={index} className="flex justify-center">
                            <div className="card-container min-w-[300px] max-w-[380px] w-full transition-all duration-500 bg-[#0d1117] rounded-3xl overflow-hidden border border-gray-800 flex flex-col h-full">
                                {/* Image Section */}
                                <div className="relative h-64 w-full">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl border-[6px] border-[#0d1117] shadow-lg">
                                        {item.icon}
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="p-8 pt-12 text-center flex flex-col items-center">
                                    <h3 className="text-white text-xl font-bold mb-3">{item.title}</h3>
                                    <div className="w-8 h-[2px] bg-blue-500 mb-4 shadow-[0_0_8px_#3b82f6]"></div>
                                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <style jsx global>{`
                .swiper {
                    overflow: visible !important;
                }

                /* 5. Target BOTH active and duplicate-active slides to prevent blur during loop transition */
                .swiper-slide {
                    transition: all 0.5s ease;
                    opacity: 0.4;
                    transform: scale(0.85);
                    filter: blur(4px);
                }

                .swiper-slide-active,
                .swiper-slide-duplicate-active {
                    opacity: 1 !important;
                    transform: scale(1) !important;
                    filter: blur(0px) !important;
                    z-index: 10;
                }

                .swiper-button-next, .swiper-button-prev {
                    background-color: rgba(255, 255, 255, 0.1);
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    color: white;
                }

                .swiper-button-next:after, .swiper-button-prev:after {
                    font-size: 18px;
                }

                .swiper-pagination-bullet {
                    background: #333;
                    opacity: 1;
                }
                .swiper-pagination-bullet-active {
                    background: #2563eb;
                    width: 20px;
                    border-radius: 4px;
                }
            `}</style>
        </div>
    );
}