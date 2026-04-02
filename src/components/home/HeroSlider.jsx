"use client";
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const HeroSlider = () => {
    const swiperRef = useRef(null);
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHeroSlides = async () => {
            try {
                const res = await fetch('/api/admin/hero');
                const data = await res.json();
                if (Array.isArray(data) && data.length > 0) {
                    setSlides(data);
                } else {
                    setSlides([
                        {
                            _id: 'default',
                            image: "https://res.cloudinary.com/dwzjghsr7/image/upload/v1773674395/myestate_residence/hhksz3omll54gsxxogwv.jpg",
                            title: "Professional",
                            accent: "Real Estate",
                            suffix: "Service",
                            description: "Find your dream home in Chiang Mai with NP68 Property."
                        }
                    ]);
                }
            } catch (error) {
                console.error("Failed to fetch hero slides:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHeroSlides();
    }, []);

    if (loading) return (
        <div className="w-full aspect-video min-[1201px]:h-[85vh] bg-primary flex items-center justify-center">
            <div className="animate-pulse flex flex-col items-center">
                <div className="w-20 h-20 border-4 border-white/20 border-t-action rounded-full animate-spin mb-4"></div>
                <p className="text-white/50 uppercase tracking-[0.3em] text-xs font-bold">Loading Experience...</p>
            </div>
        </div>
    );

    return (
        <section className="relative w-full overflow-hidden bg-primary group hero-swiper-section">
            <Swiper
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}
                modules={[Autoplay, EffectFade, Navigation, Pagination]}
                effect="fade"
                speed={800}
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                loop={slides.length > 1}
                pagination={{
                    clickable: true,
                    dynamicBullets: false,
                }}
                className="w-full aspect-video min-[1201px]:aspect-auto min-[1201px]:h-[85vh] hero-swiper"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide._id} className="relative w-full h-full">
                        <div className="relative w-full h-full flex items-center justify-center bg-primary">
                            <div className="relative w-full h-full flex items-center justify-center px-0 min-[1201px]:px-10 min-[1201px]:py-10">
                                <Image
                                    src={slide.image}
                                    alt={slide.title || "Hero Slide"}
                                    fill
                                    priority
                                    className="object-contain"
                                />
                            </div>
                            <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>
                        </div>

                        <div className="absolute inset-0 z-10 flex items-end justify-center pb-8 min-[1201px]:pb-24 text-center lg:text-left">
                            <div className="mx-auto max-w-7xl w-full px-6 lg:px-8">
                                <div className="max-w-3xl drop-shadow-2xl">
                                    <h1 className="text-white text-base sm:text-5xl min-[1201px]:text-7xl font-bold uppercase leading-tight">
                                        {slide.title} <br className="hidden min-[1201px]:block" />
                                        <span className="text-action">{slide.accent}</span> {slide.suffix}
                                    </h1>
                                    <p className="hidden min-[1201px]:block text-white/90 text-xl mt-6 font-light max-w-2xl">
                                        {slide.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* --- Navigation Buttons (ขยับเฉพาะ Mobile) --- */}
            {slides.length > 1 && (
                <>
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="absolute left-1 min-[1201px]:left-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-all duration-300 hover:scale-125 focus:outline-none"
                    >
                        <IoIosArrowBack size={32} className="lg:size-24 sm:size-12 size-8" />
                    </button>

                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="absolute right-1 min-[1201px]:right-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-all duration-300 hover:scale-125 focus:outline-none"
                    >
                        <IoIosArrowForward size={32} className="lg:size-24 sm:size-12 size-8" />
                    </button>
                </>
            )}

            <style jsx global>{`
                .hero-swiper .swiper-pagination {
                    bottom: 8px !important;
                    z-index: 40 !important;
                }
                @media (min-width: 1201px) {
                    .hero-swiper .swiper-pagination {
                        bottom: 40px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default HeroSlider;