"use client";
import { useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"; // ใช้ Icon ที่ชัดเจน

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const HeroSlider = () => {
    const swiperRef = useRef(null);

    const heroSlides = [
        {
            id: 1,
            image: "https://res.cloudinary.com/dwzjghsr7/image/upload/v1773674395/myestate_residence/hhksz3omll54gsxxogwv.jpg",
            title: "Professional",
            accent: "Real Estate",
            suffix: "Service",
            description: "Find your dream home in Chiang Mai with NP68 Property."
        },
        {
            id: 2,
            image: "https://res.cloudinary.com/dwzjghsr7/image/upload/v1773712567/myestate_residence/f6s5v6b1jopwxibjuzha.jpg",
            title: "Premium",
            accent: "Luxury Living",
            suffix: "Experience",
            description: "Exclusive properties in prime locations."
        },
        {
            id: 3,
            image: "https://res.cloudinary.com/dwzjghsr7/image/upload/v1773714214/myestate_residence/bjqytjyjyhejwgo6w5go.jpg",
            title: "Modern Luxury",
            accent: "Luxury Living",
            suffix: "Experience",
            description: "Exclusive properties in prime locations."
        },
    ];

    return (
        <section className="relative w-full overflow-hidden bg-primary group">
            <Swiper
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}
                modules={[Autoplay, EffectFade, Navigation, Pagination]}
                effect="fade"
                speed={500} // เลื่อนไวทันใจ
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                pagination={{ clickable: true }}
                className="w-full aspect-video min-[1201px]:aspect-auto min-[1201px]:h-[85vh] hero-swiper"
            >
                {heroSlides.map((slide) => (
                    <SwiperSlide key={slide.id} className="relative w-full h-full">
                        <div className="relative w-full h-full">
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                priority
                                className="object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-black/20"></div>
                        </div>

                        {/* Content */}
                        <div className="absolute inset-0 z-10 flex items-center justify-center">
                            <div className="mx-auto max-w-7xl w-full px-6 lg:px-8">
                                <div className="max-w-3xl text-center lg:text-left">
                                    {/* บน iPad (ต่ำกว่า 1201px) จะเห็นตัวหนังสือ text-base ตามที่คุณตั้งไว้ */}
                                    <h1 className="text-white text-base sm:text-5xl min-[1201px]:text-7xl font-bold uppercase leading-tight drop-shadow-lg">
                                        {slide.title} <br className="hidden min-[1201px]:block" />
                                        <span className="text-action">{slide.accent}</span> {slide.suffix}
                                    </h1>
                                    <p className="hidden min-[1201px]:block text-white/90 text-xl mt-6 font-light drop-shadow-md">
                                        {slide.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* --- Custom Navigation Buttons --- */}
            {/* ปุ่มซ้าย */}
            <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="absolute left-0.25 top-1/2 -translate-y-1/2 z-30 p-1 text-white/50 hover:text-white transition-all duration-300 hover:scale-125 focus:outline-none"
                aria-label="Previous slide"
            >
                <IoIosArrowBack size={32} className="lg:size-24 sm:size-12 size-8" />
            </button>

            {/* ปุ่มขวา */}
            <button
                onClick={() => swiperRef.current?.slideNext()}
                className="absolute right-0.25 top-1/2 -translate-y-1/2 z-30 p-1 text-white/50 hover:text-white transition-all duration-300 hover:scale-125 focus:outline-none"
                aria-label="Next slide"
            >
                <IoIosArrowForward size={32} className="lg:size-24 sm:size-12 size-8" />
            </button>

        </section>
    );
};

export default HeroSlider;